import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { fetchOwnedTemplates, resolveAssetIds } from '@/chain/atomic'
import { landId } from '@/chain/landId'
import { unrevealedTavernHere } from '@/tavern/rules'
import { isLegend } from '@/shop/rules'
import { byQuality } from '@/dungeon/nftFighter'
import { useGame } from '@/state/useGame'
import { showToast } from '@/components/toasts'
import {
  HIRE_BASE_AP,
  MAX_HIRE_CARDS,
  calculateHire,
  objectiveLabel,
  suggestCards,
} from '@/tavern/hireCost'
import { SCHEMA_TABS, type OwnedTemplate, type TavernTemplate } from '@/tavern/types'
import {
  elementBackground,
  fighterArt,
  fighterArtFallback,
} from '@/tavern/fighterStats'
import { fetchRoster } from '@/dungeon/queries'
import { useChainQuery } from '@/chain/useChainQuery'
import { useConfig, useLazyConfig } from '@/state/useConfig'
import { MARKERS, markerIcon } from '@/dungeon/filters'
import { DIRTIES, hireFighter, revealFighter, setFighterMarker, travelAndReveal, hireAndTravel } from '@/wharf/actions'
import { settle } from '@/wharf/settle'
import { readableError } from '@/wharf/errors'
import { asset, artSet } from '@/assets'
import { GameImg } from '@/components/GameImg'
import { CodexReadout, type PanelFighter } from '@/components/FighterPanel'
import { usePhone } from '@/components/usePhone'
import { BottomSheet } from '@/components/BottomSheet'
import { formatNumber } from '@/format'
import { RecruitReveal } from '@/tavern/RecruitReveal'
import { TIERS, TIER_ORDER, recruitKey, type Tier } from '@/tavern/recruitTier'
import { useTier } from '@/tier/useTier'
import { nextTavern } from '@/tavern/nextTavern'
import { fetchPlanetLands } from '@/chain/queries'
import type { Land } from '@/chain/types'
import type { TierStats } from '@/tier/measure'

/** The last recruit the reveal was played for, so it plays once each. */
const RECRUIT_SEEN = 'ale.recruitSeen'
/* Whether Hire walks on to the next tavern too. */
const HIRE_ONWARD = 'ale.hireOnward'

/**
 * Card art, keyed by template id.
 *
 * These are local thumbnails built by scripts/make-card-thumbs.mjs from the
 * original artwork — the source images average 587KB, which is absurd for a
 * 96px tile. A handful of whitelisted templates (mostly land) have no
 * artwork, so the tile falls back to the generic card.
 */
function cardArt(t: TavernTemplate): string {
  return asset('/assets/cards/') + t.templateid + '.webp'
}

/** What a card tile shows when its art is missing. */
const CARD_FALLBACK = asset('/assets/default-card.png')

/**
 * A marker to put on the recruit, chosen before the hire.
 *
 * Thirty-one of them, so a button that opens the grid rather than the grid
 * itself: the header already carries the cost, Hire and Leave, and a row of
 * swatches six hundred pixels wide would push all three off a laptop.
 */
function MarkerPick({
  value,
  onChange,
  disabled,
}: {
  value: string
  onChange: (marker: string) => void
  disabled: boolean
}) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  /*
     Nudged back inside the viewport after opening.

     Anchoring to the button's right edge is correct while the header is one
     line and the button sits near the right of the screen. On a phone the
     header wraps and the hire row starts at the left margin, which put a
     232px panel 110px off the left edge. Rather than pick a breakpoint and
     hope, this measures where it actually landed and shifts it back.
  */
  const [shift, setShift] = useState(0)

  useLayoutEffect(() => {
    if (!open) {
      setShift(0)
      return
    }
    const el = pop.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const pad = 8
    if (r.left < pad) setShift(pad - r.left)
    else if (r.right > window.innerWidth - pad) {
      setShift(window.innerWidth - pad - r.right)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div className="markpick" ref={box}>
      <button
        type="button"
        className="markbtn markpick__toggle"
        aria-pressed={!!value}
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((v) => !v)}
        title={value ? `Marker: ${value}` : 'Give this recruit a marker'}
      >
        <img src={markerIcon(value)} alt={value || 'no marker'} />
      </button>

      {open && (
        <div
          className="markpick__pop panel"
          ref={pop}
          style={shift ? { transform: `translateX(${shift}px)` } : undefined}
        >
          <p className="hint" style={{ marginTop: 0 }}>
            {/*
              The second signature is stated up front rather than sprung on
              the player afterwards. `users::hire` takes the cards and the
              cost and nothing else, and the fighter's id is handed out by
              `crtfighter` while the hire is running — so there is nothing to
              mark until it has finished.
            */}
            A label for the roster. The fighter does not exist until the hire goes through, so this
            is set straight after it — one more signature.
          </p>
          <div className="markpick__grid">
            {MARKERS.map((m) => (
              <button
                type="button"
                key={m || 'none'}
                className="markbtn"
                aria-pressed={value === m}
                onClick={() => {
                  onChange(m)
                  setOpen(false)
                }}
                title={m || 'No marker'}
              >
                <img src={markerIcon(m)} alt={m || 'none'} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * One discount, which turns over when a card claims or releases it.
 *
 * Picking an NFT can change several of these at once — "Best pick" routinely
 * does — and the discount they buy is the whole reason the inventory below is
 * on the screen. Without something to mark it, a row two panels away changed
 * colour and the player found out by looking at the total.
 *
 * The flip goes out to edge-on and back rather than a full turn: the content
 * is the same on both sides, so what a half turn buys is a moment where the
 * row cannot be seen, which is when the new colours arrive. A full 360 would
 * show the text mirrored on the way round to say the same thing.
 *
 * It fires on change only, never on mount — a screen that flipped every
 * satisfied objective on arrival would be noise, not feedback. `flip` counts
 * changes rather than naming a direction so that it can key the element:
 * re-adding the same class does not restart a CSS animation, and a row with
 * no state of its own is free to remount.
 */
function Objective({
  label,
  mod,
  done,
  index,
}: {
  label: string
  mod: number
  done: boolean
  /** Its place in the list, for the cascade when several change together. */
  index: number
}) {
  /*
     The last value seen, not a "have I mounted yet" flag.

     StrictMode runs a mount effect, tears it down and runs it again, so a
     flag set on the first pass is already true on the second and every
     objective the tavern had satisfied flipped the moment the screen opened.
     Comparing the value cannot be fooled by being run twice.
  */
  const seen = useRef(done)
  /** The turn in progress, if any: which way it went and how many have run. */
  const [turn, setTurn] = useState<{ n: number; dir: 'claimed' | 'dropped' } | null>(null)

  useEffect(() => {
    if (seen.current === done) return
    seen.current = done
    setTurn((t) => ({ n: (t?.n ?? 0) + 1, dir: done ? 'claimed' : 'dropped' }))
  }, [done])

  return (
    <div
      /*
         Counting turns rather than naming one, because re-adding a class does
         not restart a CSS animation — a player toggling the same card twice
         inside half a second would see the second flip skipped. A changed key
         remounts the row, and a row with no state of its own can afford that.
      */
      key={turn?.n ?? 0}
      className={['objective', done ? 'objective--done' : '', turn ? `objective--${turn.dir}` : '']
        .filter(Boolean)
        .join(' ')}
      style={{ ['--i' as string]: index }}
      onAnimationEnd={(e) => {
        /*
           Dropped off once it has played, so the class is a thing happening
           rather than a mark left behind. The halo outlasts the turn, so a
           claim waits for that one; the child's pop bubbles up here and is
           not ours to act on.
        */
        if (e.target !== e.currentTarget) return
        const last = turn?.dir === 'claimed' ? 'objective-halo' : 'objective-turn'
        if (e.animationName === last) setTurn(null)
      }}
    >
      <span className="objective__label">{label}</span>
      <span className="objective__mod">−{mod}</span>
    </div>
  )
}

export default function Tavern() {
  const player = useGame((s) => s.player)!
  const session = useGame((s) => s.session)
  const refreshPlayer = useGame((s) => s.refreshPlayer)

  /*
     The tavern's prices and the card catalogue are the same for everybody
     and come from the store; what this wallet owns of them does not.
  */
  const config = useLazyConfig('tavern') ?? null
  const templates = useLazyConfig('tavernTemplates') ?? null
  const [tab, setTab] = useState(SCHEMA_TABS[0].key)
  const [picked, setPicked] = useState<number[]>([])
  const [busy, setBusy] = useState<'reveal' | 'hire' | 'marker' | 'travel' | null>(null)
  /*
     A marker to put on the recruit, chosen before the hire runs.

     Held here rather than sent with the hire because it cannot be sent with
     it: `users::hire` takes the cards and the cost, and the fighter's id is
     handed out by `crtfighter` while the hire is executing. So the choice is
     remembered and applied to whatever the roster gained.
  */
  const [marker, setMarker] = useState('')
  /* A phone shows the recruit's readouts one at a time, and the discounts in a sheet. */
  const [recruitTab, setRecruitTab] = useState<'stats' | 'res' | 'abilities'>('stats')
  const [discountsOpen, setDiscountsOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { classes, fighters: fightersConfig } = useConfig()
  const classTemplate = classes.get(player.last_tavern_fighter?.classname ?? '')
  /*
     The ascension level that clears a locked ability.

     The recruit on offer arrives with its last ability already flagged
     `locked` — `.p.um.wam`'s Onoros buff, `5thba.wam`'s neutral group buff,
     every revealed recruit on chain — and this screen was the one place
     showing it exactly like the ones that work. The level itself lives on
     `fighters.ale` config, the same read My Fighters and the market make.
  */
  const unlockLevel = fightersConfig?.asc_ability_unlock_lvl

  /*
     The tavern as it was when the hire started, held for as long as the hire
     is still going on.

     `users::hire` empties `last_tavern` and `last_tavern_fighter` on the
     player's row, and the poll that confirms the hire reads that row back —
     so the recruit, the discounts and the land the screen stands on all
     vanished the moment the first transaction landed. With a marker chosen
     that is the middle of the errand, and the player spent the wait between
     two signatures looking at "nobody has stepped forward yet" and a Reveal
     button.

     Not the same thing as not clearing it: the row really has emptied, and
     everything else reading it should see that. This is only what this screen
     draws until it is finished with it.
  */
  const [frozen, setFrozen] = useState<{
    tavern: typeof player.last_tavern
    fighter: typeof player.last_tavern_fighter
  } | null>(null)

  /* A tavern a player without legend access has walked onto but not yet
     revealed. It has no recruit of its own yet; `last_tavern_fighter`
     belongs to whichever tavern was revealed before. */
  const pendingTavern = unrevealedTavernHere(player)
  const tavern = frozen?.tavern ?? pendingTavern ?? player.last_tavern
  const fighter = frozen?.fighter ?? (pendingTavern ? undefined : player.last_tavern_fighter)
  // The contract requires the player to still be standing on the tavern's
  // land, so the screen is only valid while that holds.
  const onTavernLand = !!tavern?.land_id && tavern.land_id === landId(player.x, player.y)
  const revealed = !!fighter && fighter.level > 0

  /* Which of those cards this wallet holds, and how many of each. */
  const ownedQuery = useChainQuery(player.wallet && `tavern-owned:${player.wallet}`, () =>
    fetchOwnedTemplates(player.wallet),
  )
  const owned = ownedQuery.data ?? null

  /** Whitelisted templates the player actually holds. */
  const inventory: OwnedTemplate[] = useMemo(() => {
    if (!templates || !owned) return []
    return (
      templates
        .filter((t) => owned.has(t.templateid))
        .map((t) => ({ ...t, count: owned.get(t.templateid) ?? 0 }))
        /* Best first, the same order the fight pickers use. */
        .sort(byQuality)
    )
  }, [templates, owned])

  const byId = useMemo(() => new Map(inventory.map((t) => [t.templateid, t])), [inventory])

  const objectives = useMemo(() => tavern?.objectives ?? [], [tavern])

  const pickedCards = useMemo(
    () => picked.map((id) => byId.get(id)).filter((t): t is OwnedTemplate => !!t),
    [picked, byId],
  )

  const breakdown = useMemo(() => calculateHire(objectives, pickedCards), [objectives, pickedCards])

  const maxSaving = useMemo(() => objectives.reduce((sum, o) => sum + o.mod_value, 0), [objectives])

  const canAfford = player.activestats.action_points >= breakdown.cost
  const phone = usePhone()
  const revealCost = config?.cost_reveal_ap ?? 0
  const canAffordReveal = player.activestats.action_points >= revealCost

  const tabbed = useMemo(() => {
    const known = new Set(SCHEMA_TABS.map((s) => s.key))
    return inventory.filter((t) => (tab === 'other' ? !known.has(t.schema) : t.schema === tab))
  }, [inventory, tab])

  /*
     What each card would take off on its own, for the desktop's binder.

     The same `calculateHire` the contract's arithmetic is mirrored in, run on
     one card at a time — so a badge never promises a discount the hire would
     not give. Three cards together can take less than their badges add up
     to, because an objective is met once; the slots show what they actually take.
  */
  const ownGain = useMemo(
    () => new Map(inventory.map((t) => [t.templateid, calculateHire(objectives, [t]).saved])),
    [inventory, objectives],
  )
  /* The desktop opens its binder on the cards worth showing, best first. */
  const [deskTab, setDeskTab] = useState<string>('best')
  const deskCards = useMemo(() => {
    if (deskTab !== 'best') return inventory.filter((t) => t.schema === deskTab)
    return inventory
      .filter((t) => (ownGain.get(t.templateid) ?? 0) > 0)
      .sort((a, b) => (ownGain.get(b.templateid) ?? 0) - (ownGain.get(a.templateid) ?? 0))
  }, [inventory, deskTab, ownGain])

  const toggle = useCallback((templateId: number) => {
    setPicked((prev) => {
      if (prev.includes(templateId)) return prev.filter((id) => id !== templateId)
      // A hire takes at most three cards. Rather than refusing the click,
      // drop the oldest pick so the tile the player just tapped always
      // ends up selected.
      const next = [...prev, templateId]
      return next.slice(-MAX_HIRE_CARDS)
    })
  }, [])

  const autoPick = useCallback(() => {
    setPicked(suggestCards(objectives, inventory).map((t) => t.templateid))
  }, [objectives, inventory])

  /*
     Held open while a transaction is still running.

     `hire` empties the tavern on the player's row, so the moment it confirms
     this screen has no tavern to be standing on and sends the player back to
     the map. With a marker chosen that happens between the two transactions
     — the wallet's second prompt would arrive over the map, for a screen the
     player had already been thrown out of. The redirect waits for the whole
     errand instead.
  */
  /*
     The reveal, played once per recruit the first time this screen shows it.

     After a Reveal it opens as soon as the transaction is sent - the cut
     covers the page and the card waits while the chain answers - so the
     tavern never shows the recruit before the strikes do. On walking in to
     a recruit Legend revealed already, it opens covering the screen, before
     the page is ever painted. Either way the card waits behind the cut until
     the recruit's tier has been measured: it fights the tier bench first,
     ahead of anything else being measured.
  */
  /*
     The trip to the next tavern: the cheapest one still on the player's list,
     priced like the map prices it, made from here. The reveal's cut covers
     the screen while the chain answers and the new recruit's strikes play in
     the same scene - the map never shows. A Legend's recruit is revealed by
     the walk itself; anyone else pays for the reveal in the same signature.
  */
  const gameConfig = useGame((s) => s.config)
  const [homeLands, setHomeLands] = useState<Land[] | undefined>(undefined)
  useEffect(() => {
    let live = true
    fetchPlanetLands(player.planet)
      .then((lands) => live && setHomeLands(lands))
      .catch(() => undefined)
    return () => {
      live = false
    }
  }, [player.planet])
  const next = useMemo(() => nextTavern(player, homeLands, gameConfig), [player, homeLands, gameConfig])
  const energy = Number(player.activestats.action_points ?? 0)
  const legend = isLegend(player)
  /* The walk, and the reveal when the walk does not include one. */
  const nextCost = next ? next.cost + (legend ? 0 : (config?.cost_reveal_ap ?? 0)) : 0
  const nextButton = next && (
    <button
      type="button"
      className="btn btn--ghost tavnext"
      disabled={busy !== null || energy < nextCost}
      title={
        energy < nextCost
          ? `The trip costs ${nextCost} energy and you have ${energy}`
          : `Travel to ${next.name} on ${next.planet[0].toUpperCase()}${next.planet.slice(1)} and reveal its recruit${legend ? '' : ` (${next.cost} for the trip, ${nextCost - next.cost} for the reveal)`}`
      }
      onClick={() => void doNextTavern()}
    >
      {busy === 'travel' && <span className="spinner" />}
      {busy === 'travel' ? 'Travelling' : 'Next tavern'}
      <span className="tavnext__cost">
        {nextCost}
        <img src={asset('/assets/icons/energy.svg')} alt="energy" />
      </span>
    </button>
  )

  /*
     Hire, or hire and walk on: a switch beside Hire, kept between visits.
     On, the hire and the trip (and the reveal, without a Legend Pass) are one
     signature, and the next recruit's reveal plays as the hire lands.
  */
  const [onward, setOnwardState] = useState(() => localStorage.getItem(HIRE_ONWARD) === '1')
  const setOnward = (on: boolean) => {
    setOnwardState(on)
    localStorage.setItem(HIRE_ONWARD, on ? '1' : '0')
  }
  const goOn = onward && !!next
  /* What Hire spends: the hire, and the trip when it walks on. */
  const hireTotal = breakdown.cost + (goOn ? nextCost : 0)
  const canAffordHire = energy >= hireTotal
  const onwardSwitch = next && (
    <button
      type="button"
      className={`hireway${onward ? ' is-on' : ''}`}
      role="switch"
      aria-checked={onward}
      disabled={busy !== null}
      onClick={() => setOnward(!onward)}
      title={onward ? `Hire, then travel to ${next.name} (${nextCost} energy more)` : 'Hire and stay here'}
    >
      <span className="hireway__track"><span className="hireway__knob" /></span>
      <span className="hireway__label">Then next tavern</span>
    </button>
  )

  const { known: recruitTier } = useTier(revealed ? (fighter as unknown as TierStats) : null, undefined, { reveal: true })
  const tier = revealed ? (recruitTier?.tier ?? null) : null
  const seenKey = revealed ? recruitKey(tavern?.land_id, fighter) : null
  /* tier null: the chain has not answered yet, or the tier is still being measured. */
  const [reveal, setReveal] = useState<{ tier: Tier | null; covered: boolean; landing?: boolean } | null>(null)
  /* The badge pops in only when a reveal has just put the recruit here. */
  const [landed, setLanded] = useState(false)
  useLayoutEffect(() => {
    if (!seenKey) return
    if (busy === 'hire' || busy === 'marker') return
    if (localStorage.getItem(RECRUIT_SEEN) === seenKey) return
    localStorage.setItem(RECRUIT_SEEN, seenKey)
    setReveal((r) => ({ tier, covered: r === null }))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- opens once per recruit; the tier follows below
  }, [seenKey, busy])
  /* The tier lands while the card waits. */
  useLayoutEffect(() => {
    if (tier) setReveal((r) => (r && r.tier === null ? { ...r, tier } : r))
  }, [tier])
  const revealLayer = (
    <>
      {reveal && (
        <RecruitReveal
          fighter={reveal.tier && revealed ? fighter : undefined}
          tier={reveal.tier && revealed ? reveal.tier : undefined}
          covered={reveal.covered}
          onLanding={() => {
            setLanded(true)
            setReveal((r) => r && { ...r, landing: true })
          }}
          onClose={() => setReveal(null)}
        />
      )}
      {/* Dev only, and only when asked for: localStorage.setItem('ale.devReveal', '1') */}
      {import.meta.env.DEV && revealed && !reveal && localStorage.getItem('ale.devReveal') === '1' && (
        <div className="rr-dev">
          <span>Reveal · dev only · measured tier {tier ?? '…'}</span>
          {TIER_ORDER.map((t) => (
            <button
              key={t}
              type="button"
              style={{ '--tc': TIERS[t].color } as CSSProperties}
              onClick={() => {
                setLanded(false)
                setReveal({ tier: t, covered: false })
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
    </>
  )

  /* The tier on the recruit itself, hidden while the reveal is still showing it. */
  const tierBadge = tier && (!reveal || reveal.landing) && (
    <span
      className={`rtier${landed ? ' rtier--pop' : ''}`}
      style={{ '--c': TIERS[tier].color, '--ink': TIERS[tier].ink } as CSSProperties}
      title={`Tier ${tier}: ${TIERS[tier].top.toLowerCase()} of all live fighters`}
    >
      <b>{tier}</b>
      <span>
        Tier {tier} · {TIERS[tier].top}
      </span>
    </span>
  )

  if (!onTavernLand && busy === null) return <Navigate to="/map" replace />

  const doReveal = async () => {
    if (!session) return
    setBusy('reveal')
    setError(null)
    try {
      await revealFighter(session)
      /* Sent: the cut covers the page while the chain answers. */
      setReveal({ tier: null, covered: false })
      let arrived = false
      for (let i = 0; i < 8; i++) {
        await new Promise((r) => setTimeout(r, 700))
        await refreshPlayer({ force: true })
        /* The recruit has to belong to this land: a player without legend
           access can still hold a revealed recruit from an earlier tavern. */
        const p = useGame.getState().player
        const f = p?.last_tavern_fighter
        if (f && f.level > 0 && p.last_tavern?.land_id === landId(p.x, p.y)) {
          arrived = true
          break
        }
      }
      settle(DIRTIES.revealFighter)
      if (!arrived) showToast('A new recruit steps forward.')
      /* Nothing new came to reveal: close the waiting cut. */
      if (!arrived) setReveal(null)
    } catch (err) {
      setError(readableError(err))
      setReveal(null)
    } finally {
      setBusy(null)
    }
  }

  const doNextTavern = async () => {
    if (!session || !next) return
    const to = next
    setBusy('travel')
    setError(null)
    setLanded(false)
    /* Sent: the cut covers the tavern being left while the chain answers. */
    setReveal({ tier: null, covered: false })
    try {
      await travelAndReveal(session, to.hops, !legend)
      let arrived = false
      for (let i = 0; i < 10; i++) {
        await new Promise((r) => setTimeout(r, 700))
        await refreshPlayer({ force: true })
        const p = useGame.getState().player
        const f = p?.last_tavern_fighter
        if (p && p.planet === to.planet && p.x === to.x && p.y === to.y && f && f.level > 0 && p.last_tavern?.land_id === landId(p.x, p.y)) {
          arrived = true
          break
        }
      }
      settle(DIRTIES.travelAndReveal)
      if (!arrived) {
        setReveal(null)
        setError('The trip went through, but the network has not shown the new tavern yet. It will appear in a moment.')
      }
    } catch (err) {
      setError(readableError(err))
      setReveal(null)
    } finally {
      setBusy(null)
    }
  }

  const doHire = async () => {
    if (!session) return
    setBusy('hire')
    setError(null)
    /* Snapshot before anything can empty the row underneath the screen. */
    setFrozen({ tavern: player.last_tavern, fighter: player.last_tavern_fighter })
    /* Whether the hire itself went through, which decides the cleanup below. */
    let hired = false
    /* Whether it walked on as well: then the row is the next tavern's, not empty. */
    let travelled = false
    try {
      // The contract wants asset ids; the player picked templates. Resolve
      // one copy of each, in the same order, so the cost the contract
      // recomputes matches the one shown.
      /*
         What the roster already holds, so the fighter this hire adds can be
         told apart afterwards.

         Read before the transaction and only when there is a marker to put
         on: the roster is a per-owner index and the new row is simply the id
         that was not there before. Guessing it instead — `available_primary
         _key` is the next one — would be a race with every other player
         recruiting, and a wrong id in the same transaction would take the
         hire down with it.
      */
      let before: Set<number> | null = null
      if (marker) {
        try {
          const roster = await fetchRoster(player.wallet, true)
          before = new Set(roster.map((f) => f.fighter_id))
        } catch {
          /* Marked afterwards by hand instead; the hire is what matters. */
        }
      }

      const resolved = await resolveAssetIds(player.wallet, picked)
      const assetIds = picked.map((id) => resolved.get(id)).filter((id): id is string => !!id)

      if (assetIds.length !== picked.length) {
        throw new Error(
          'Could not find one of the selected NFTs in your wallet. Refresh and try again.',
        )
      }

      const to = goOn ? next : null
      if (to) {
        await hireAndTravel(session, assetIds, breakdown.cost, to.hops, !legend)
        hired = true
        travelled = true
        /* Sent: the cut covers the tavern being left while the chain answers. */
        setLanded(false)
        setReveal({ tier: null, covered: false })
        let arrived = false
        for (let i = 0; i < 10; i++) {
          await new Promise((r) => setTimeout(r, 700))
          await refreshPlayer({ force: true })
          const p = useGame.getState().player
          const f = p?.last_tavern_fighter
          if (p && p.planet === to.planet && p.x === to.x && p.y === to.y && f && f.level > 0 && p.last_tavern?.land_id === landId(p.x, p.y)) {
            arrived = true
            break
          }
        }
        if (!arrived) setReveal(null)
      } else {
        await hireFighter(session, assetIds, breakdown.cost)
        hired = true

        // Then confirm from chain, which also picks up the spent energy.
        for (let i = 0; i < 8; i++) {
          await new Promise((r) => setTimeout(r, 700))
          await refreshPlayer({ force: true })
          if (!useGame.getState().player?.last_tavern?.land_id) break
        }
      }

      /* The roster and the player row both moved, and this screen does its
         own confirming rather than going through `useAction`. */
      settle(to ? DIRTIES.hireAndTravel : DIRTIES.hireFighter)

      if (!marker || !before) {
        showToast(to ? `Recruit hired. On to ${to.name}.` : 'Recruit hired. They have joined your roster.')
        return
      }

      /*
         The marker, once there is a fighter to put it on.

         A separate transaction, so the hire is already done and safe by the
         time this is asked for — if the player declines it or it fails, they
         have their recruit and an unmarked row, which they can label from My
         Fighters like any other.
      */
      setBusy('marker')
      try {
        let hired: number | undefined
        for (let i = 0; i < 8 && hired === undefined; i++) {
          const roster = await fetchRoster(player.wallet, true)
          hired = roster.map((f) => f.fighter_id).find((id) => !before!.has(id))
          if (hired === undefined) await new Promise((r) => setTimeout(r, 900))
        }

        if (hired === undefined) {
          throw new Error('the roster has not caught up yet')
        }

        await setFighterMarker(session, hired, marker)
        settle(DIRTIES.setFighterMarker)
        setMarker('')
        showToast(`Recruit hired and marked ${marker}.`)
      } catch (err) {
        /*
           Reported as a notice, not an error.

           The hire went through — that is the transaction that cost energy
           and the one the player came for. A red alert here would say the
           recruit had not been taken on, which is the opposite of what
           happened.
        */
        showToast(
          `Recruit hired. The marker did not go on (${readableError(err)}) — ` +
            'you can set it from My Fighters.',
        )
      }
    } catch (err) {
      setError(readableError(err))
    } finally {
      /*
       * Clear the tavern locally, at the end of the errand rather than the
       * moment the hire confirms.
       *
       * `users::hire` always empties `last_tavern` and `last_tavern_fighter`,
       * so once the transaction is accepted this is certain — and waiting for
       * a read to confirm it is a race the UI can lose. Reads rotate across
       * nodes, and one that is a block or two behind still returns the
       * pre-hire row, which left the map still offering "Enter Tavern" for a
       * tavern the player had just used.
       *
       * Doing it here rather than straight after the hire is what keeps the
       * recruit on screen while the marker is being set: emptied early, this
       * screen has nothing to stand on, falls back to "nobody has stepped
       * forward yet", and offers a Reveal button in the middle of a second
       * signature.
       */
      if (hired && !travelled) {
        useGame.setState((state) =>
          state.player
            ? {
                player: {
                  ...state.player,
                  last_tavern: {
                    planet: '',
                    x: 0,
                    y: 0,
                    land_id: '',
                    selection_score: 0,
                    boost_score: 0,
                    displayname: '',
                    required_maintenance: '1970-01-01T00:00:00',
                    objectives: [],
                  },
                  last_tavern_fighter: {
                    ...state.player.last_tavern_fighter,
                    level: 0,
                    abilities: [],
                  },
                },
              }
            : state,
        )
        /* The cards go back with the recruit they paid for, not before it. */
        setPicked([])
      }
      if (travelled) setPicked([])
      /*
         Both last, because both hold the screen: `frozen` is what it draws
         and `busy` is what keeps the redirect from firing. Dropping either
         earlier is what emptied the panel between the two signatures.
      */
      setFrozen(null)
      setBusy(null)
    }
  }

  /*
     The recruit's three readouts, written once, as a codex page reads a
     fighter - the stats as segmented strips with spread and grade, the
     resistances as hex medallions, the abilities under rarity ribbons - so
     the recruit looks as it will in My Fighters once hired. A desktop shows
     them on the stage together, a phone one at a time behind a switch.

     The recruit's last ability arrives flagged locked, as on every revealed
     recruit: the readout greys it with when it unlocks, because this is the
     most expensive place in the game to overstate a fighter.
  */
  const recruitPanel: PanelFighter | null = revealed
    ? {
        classname: fighter.classname,
        racename: fighter.racename,
        element: fighter.element,
        target: fighter.target,
        level: fighter.level,
        health: { min: fighter.health_min, max: fighter.health_max },
        damage: { min: fighter.damage_min, max: fighter.damage_max },
        taunt: { min: fighter.taunt_min, max: fighter.taunt_max },
        attackspeed: { min: fighter.attackspeed_min, max: fighter.attackspeed_max },
        initiative: { min: fighter.initiative_min, max: fighter.initiative_max },
        res_gem: fighter.res_gem,
        res_metal: fighter.res_metal,
        res_air: fighter.res_air,
        res_fire: fighter.res_fire,
        res_nature: fighter.res_nature,
        res_neutral: fighter.res_neutral,
        abilities: fighter.abilities,
      }
    : null
  const readout = (part: 'all' | 'stats' | 'res' | 'abilities') =>
    recruitPanel && (
      <CodexReadout fighter={recruitPanel} template={classTemplate} abilityUnlockLevel={unlockLevel} part={part} />
    )
  const statsList = readout('stats')
  const resList = readout('res')
  const abilityList = revealed && fighter.abilities.length > 0 && readout('abilities')

  const discountsPanel = (
    <section className="panel tavern__objectives">
      <div className="row" style={{ marginBottom: 'var(--sp-2)' }}>
        <span className="panel__title">Discounts</span>
        <span className="spacer" />
        <span className="faint" style={{ fontSize: 'var(--fs-xs)' }}>
          {breakdown.saved} / {maxSaving} claimed
        </span>
      </div>
      <p className="hint" style={{ marginTop: 0 }}>
        Show this tavern Alien Worlds NFTs matching what it wants and it takes energy off the hire.
        Your NFTs are not spent — they only need to be in your wallet.
      </p>

      <div className="objectives">
        {objectives.map((o, i) => (
          <Objective
            key={`${o.objective_type}-${o.objective_string}-${o.objective_value}-${i}`}
            label={objectiveLabel(o)}
            mod={o.mod_value}
            done={breakdown.matched.has(i)}
            index={i}
          />
        ))}
        {objectives.length === 0 && (
          <p className="muted">This tavern is asking for nothing today.</p>
        )}
      </div>
    </section>
  )
  const inventoryPanel = (
    <section className="panel tavern__inventory">
      <div className="row row--wrap" style={{ marginBottom: 'var(--sp-3)' }}>
        <span className="panel__title">Your NFTs</span>
        <span className="spacer" />
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={autoPick}
          disabled={inventory.length === 0 || objectives.length === 0}
          title="Pick the cards that take the most energy off"
        >
          Best pick
        </button>
        {picked.length > 0 && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicked([])}>
            Clear
          </button>
        )}
      </div>

      {/*
              Selected cards live above the tabs, not inside them: "Best pick"
              routinely chooses cards from three different schemas, and
              without this the player sees the price drop with nothing to
              show for it.
            */}
      {pickedCards.length > 0 && (
        <div className="picked">
          <span className="picked__label">Selected</span>
          <div className="picked__row">
            {pickedCards.map((t, i) => {
              const gain = (breakdown.matchedByCard[i] ?? []).reduce(
                (sum, oi) => sum + (objectives[oi]?.mod_value ?? 0),
                0,
              )
              return (
                <button
                  type="button"
                  key={t.templateid}
                  className="pickedcard"
                  onClick={() => toggle(t.templateid)}
                  title={`${t.cardname} — click to remove`}
                >
                  <GameImg src={cardArt(t)} alt="" fallback={CARD_FALLBACK} />
                  <span
                    className={'pickedcard__gain' + (gain > 0 ? '' : ' pickedcard__gain--none')}
                  >
                    {gain > 0 ? '-' + gain : '0'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="tabs" role="tablist">
        {SCHEMA_TABS.map((s) => {
          const count = inventory.filter((t) => t.schema === s.key).length
          return (
            <button
              key={s.key}
              type="button"
              role="tab"
              className="tabs__tab"
              aria-selected={tab === s.key}
              onClick={() => setTab(s.key)}
            >
              {s.label}
              <span className="tabs__count">{count}</span>
            </button>
          )
        })}
      </div>

      {!templates || !owned ? (
        <div className="cardgrid">
          {Array.from({ length: 8 }, (_, i) => (
            <div className="skeleton cardtile cardtile--loading" key={i} />
          ))}
        </div>
      ) : tabbed.length === 0 ? (
        <p className="muted" style={{ padding: 'var(--sp-5) 0' }}>
          No eligible NFTs of this type in your wallet.
        </p>
      ) : (
        <div className="cardgrid">
          {tabbed.map((t) => {
            const index = picked.indexOf(t.templateid)
            const claims = index >= 0 ? (breakdown.matchedByCard[index] ?? []) : []
            const gain = claims.reduce((sum, oi) => sum + (objectives[oi]?.mod_value ?? 0), 0)
            return (
              <button
                type="button"
                key={t.templateid}
                className={`cardtile${index >= 0 ? ' cardtile--picked' : ''}`}
                onClick={() => toggle(t.templateid)}
                title={`${t.cardname} · ${t.rarity} ${t.schema}`}
              >
                <GameImg
                  src={cardArt(t)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  fallback={CARD_FALLBACK}
                />
                <span className="cardtile__name">{t.cardname}</span>
                {t.count > 1 && <span className="cardtile__count">×{t.count}</span>}
                {index >= 0 && (
                  <span className="cardtile__gain">{gain > 0 ? `−${gain}` : 'no match'}</span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </section>
  )

  const leaveLink = (
    <Link className="btn btn--ghost" to="/map">
      Leave
    </Link>
  )

  /*
     A desktop gets the recruitment hall: the recruit on a stage, the deal
     beside it — the price, three card slots and what the tavern wants — and
     the NFTs below, the ones that take the most off first.
  */
  if (!phone) {
    const saved = breakdown.saved
    const hireLabel =
      busy === 'hire' ? 'Hiring' : busy === 'marker' ? 'Marking' : goOn ? `Hire & go on for ${hireTotal}` : `Hire for ${breakdown.cost}`
    return (
      <div className="tavern hall">
        {revealLayer}
        <header className="hall__head">
          {/* Its name only: the map put the player here, so where is known. */}
          <h1 className="hall__title">{tavern.displayname || 'Tavern'}</h1>
          <span className="hall__sub">{revealed ? 'A recruit is waiting' : 'Nobody has stepped forward yet'}</span>
          <span className="spacer" />
          {/* Where the dungeon and arena keep theirs: the way out, at the top. */}
          <div className="hall__nav">
            {nextButton}
            {leaveLink}
          </div>
        </header>

        {error && <div className="alert alert--error">{error}</div>}

        <div className="hall__top">
          {/* ---- the recruit, on a stage ---- */}
          <section className="hall__stage" aria-label="The recruit">
            {revealed ? (
              <>
                <div
                  className="hall__scene"
                  data-recruit-slot
                  style={{ backgroundImage: `url('${elementBackground(fighter.element)}')` }}
                >
                  {tierBadge}
                  <GameImg
                    className="hall__art"
                    src={fighterArt(fighter)}
                    alt={`${fighter.classname} ${fighter.racename}`}
                    fallback={fighterArtFallback()}
                  />
                  <div className="hall__plate">
                    <span className="hall__plateText">
                      <small>A recruit steps forward</small>
                      <h2 className="hall__name">{fighter.classname}</h2>
                      <span>
                        <span className="hall__cap1">
                          {fighter.racename} · {fighter.element}
                        </span>{' '}
                        · sells for {fighter.credits} credits
                      </span>
                    </span>
                    <span className="hall__level">Level {fighter.level}</span>
                  </div>
                </div>
                <div className="hall__body">{readout('all')}</div>
              </>
            ) : (
              <>
                <div className="hall__scene hall__scene--veiled">
                  <img className="hall__art" src={asset('/assets/fighter/unknown-fighter.jpeg')} alt="" />
                  <div className="hall__plate">
                    <span className="hall__plateText">
                      <small>{busy === 'reveal' ? 'Waiting for the chain' : 'Not revealed'}</small>
                      <h2 className="hall__name">{busy === 'reveal' ? 'Revealing…' : 'A recruit is waiting'}</h2>
                      <span>Class, race, element, stats and abilities are rolled when you reveal.</span>
                    </span>
                  </div>
                </div>
                <div className="hall__body">
                  <button
                    type="button"
                    className="btn btn--primary btn--block"
                    onClick={() => void doReveal()}
                    disabled={busy !== null || !canAffordReveal}
                  >
                    {busy === 'reveal' && <span className="spinner" />}
                    {busy === 'reveal' ? 'Revealing' : `Reveal — ${revealCost} energy`}
                  </button>
                  {!canAffordReveal ? (
                    <p className="hint hint--error">
                      You need {revealCost} energy and have {player.activestats.action_points}. A free flask refills every
                      day in the <Link to="/shop?c=flasks">Shop</Link>.
                    </p>
                  ) : (
                    !isLegend(player) && (
                      <p className="hint">
                        <Link to="/shop?c=account">Legend</Link> reveals every tavern's recruit for free.
                      </p>
                    )
                  )}
                </div>
              </>
            )}
          </section>

          {/* ---- the deal ---- */}
          <section className="hall__deal" aria-label="The deal">
            <div className="hall__cap">
              <b>The deal</b>
              <span>show up to {MAX_HIRE_CARDS} NFTs · they are not spent</span>
            </div>

            <div className="hall__price">
              <span className="hall__priceRow">
                {saved > 0 && <s className="mono">{HIRE_BASE_AP}</s>}
                <b className={`mono${canAfford ? '' : ' is-short'}`}>
                  <img src={asset('/assets/icons/energy.svg')} alt="energy" />
                  {breakdown.cost}
                </b>
                <small>
                  energy to hire · you have {formatNumber(player.activestats.action_points)}
                </small>
              </span>
              <span className="hall__meter" aria-hidden="true">
                <i style={{ width: `${breakdown.cost}%` }} />
                <u style={{ width: `${saved}%` }} />
              </span>
              <span className="hall__meterText">
                <span>
                  {saved} of {maxSaving} taken off · {picked.length} of {MAX_HIRE_CARDS} cards
                </span>
                <span>every objective met: {HIRE_BASE_AP - maxSaving}</span>
              </span>
            </div>

            {/* The three cards on the table, each with what it meets. */}
            <div className="hall__slots">
              {Array.from({ length: MAX_HIRE_CARDS }, (_, i) => {
                const t = pickedCards[i]
                if (!t)
                  return (
                    <div className="hall__slot is-empty" key={i}>
                      <span className="hall__slotArt">{i + 1}</span>
                      <b>Empty</b>
                      <small>Pick a card below</small>
                    </div>
                  )
                const meets = breakdown.matchedByCard[i] ?? []
                const gain = meets.reduce((sum, oi) => sum + (objectives[oi]?.mod_value ?? 0), 0)
                return (
                  <button
                    type="button"
                    className={`hall__slot${gain > 0 ? ' is-on' : ''}`}
                    key={t.templateid}
                    onClick={() => toggle(t.templateid)}
                    title={`${t.cardname} — click to take it back`}
                  >
                    <GameImg className="hall__slotArt" src={cardArt(t)} alt="" fallback={CARD_FALLBACK} />
                    <b>{t.cardname}</b>
                    <span className="hall__gain mono">{gain > 0 ? `−${gain}` : 'no match'}</span>
                    <span className="hall__meets">
                      {meets.map((oi) => (
                        <i key={oi}>{objectiveLabel(objectives[oi]).replace(/^[^:]+:\s*/, '')}</i>
                      ))}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="hall__cap">
              <b>The tavern wants</b>
              <span>each objective is met once</span>
            </div>
            <div className="objectives hall__wishes">
              {objectives.map((o, i) => (
                <Objective
                  key={`${o.objective_type}-${o.objective_string}-${o.objective_value}-${i}`}
                  label={objectiveLabel(o)}
                  mod={o.mod_value}
                  done={breakdown.matched.has(i)}
                  index={i}
                />
              ))}
              {objectives.length === 0 && <p className="muted">This tavern is asking for nothing today.</p>}
            </div>

            <div className="hall__acts">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={autoPick}
                disabled={busy !== null || inventory.length === 0 || objectives.length === 0}
                title="Pick the cards that take the most energy off"
              >
                Best pick
              </button>
              {/*
                Beside Hire, because it is a decision about the fighter being
                hired even though it cannot travel in the same transaction: it
                is set straight after, as one more signature.
              */}
              {revealed && (
                <span className="hall__marker">
                  <small>Marker</small>
                  <MarkerPick value={marker} onChange={setMarker} disabled={busy !== null} />
                </span>
              )}
              {revealed && onwardSwitch}
              <button
                type="button"
                className="btn btn--primary hall__hire"
                onClick={() => void doHire()}
                disabled={busy !== null || !revealed || !canAffordHire}
                title={!revealed ? 'Reveal the recruit first' : !canAffordHire ? 'Not enough energy' : goOn ? `Hire, then travel to ${next!.name} and reveal its recruit` : undefined}
              >
                {(busy === 'hire' || busy === 'marker') && <span className="spinner" />}
                {hireLabel}
                <img src={asset('/assets/icons/energy.svg')} alt="" />
              </button>
            </div>
          </section>
        </div>

        {/* ---- the binder: best for this tavern first ---- */}
        <section className="hall__binder" aria-label="Your NFTs">
          <div className="hall__binderHead">
            <b className="hall__binderTitle">Your NFTs</b>
            <div className="tabs" role="tablist" aria-label="Cards">
              <button
                type="button"
                role="tab"
                className="tabs__tab"
                aria-selected={deskTab === 'best'}
                onClick={() => setDeskTab('best')}
              >
                Best for this tavern
                <span className="tabs__count">{inventory.filter((t) => (ownGain.get(t.templateid) ?? 0) > 0).length}</span>
              </button>
              {SCHEMA_TABS.map((sch) => (
                <button
                  key={sch.key}
                  type="button"
                  role="tab"
                  className="tabs__tab"
                  aria-selected={deskTab === sch.key}
                  onClick={() => setDeskTab(sch.key)}
                >
                  {sch.label}
                  <span className="tabs__count">{inventory.filter((t) => t.schema === sch.key).length}</span>
                </button>
              ))}
            </div>
            <span className="spacer" />
            {picked.length > 0 && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicked([])}>
                Clear
              </button>
            )}
          </div>
          {deskTab === 'best' && (
            <p className="hint hall__hint">
              Sorted by what each card takes off on its own. Three together can take less than their badges add up to,
              because each objective is met once.
            </p>
          )}

          {!templates || !owned ? (
            <div className="hall__grid">
              {Array.from({ length: 10 }, (_, i) => (
                <div className="hall__card is-loading" key={i} />
              ))}
            </div>
          ) : deskCards.length === 0 ? (
            <p className="muted hall__none">
              {deskTab === 'best' ? 'None of your NFTs match what this tavern wants.' : 'No eligible NFTs of this type in your wallet.'}
            </p>
          ) : (
            <div className="hall__grid">
              {deskCards.map((t) => {
                const on = picked.includes(t.templateid)
                const own = ownGain.get(t.templateid) ?? 0
                return (
                  <button
                    type="button"
                    key={t.templateid}
                    className={`hall__card${on ? ' is-on' : ''}`}
                    onClick={() => toggle(t.templateid)}
                    title={`${t.cardname} · ${t.rarity} ${t.schema}${own > 0 ? ` · takes ${own} off on its own` : ''}`}
                  >
                    <span className={`hall__cardArt r-edge-${(t.rarity || '').toLowerCase()}`}>
                      <GameImg src={cardArt(t)} alt="" loading="lazy" decoding="async" fallback={CARD_FALLBACK} />
                      {t.count > 1 && <span className="hall__count mono">×{t.count}</span>}
                      {own > 0 && <span className="hall__off mono">−{own}</span>}
                    </span>
                    <span className="hall__cardName">{t.cardname}</span>
                    <span className="hall__cardMeta">
                      <em className={`r-${(t.rarity || '').toLowerCase()}`}>{t.rarity}</em>
                      {t.schema.replace('.worlds', '')}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </section>
      </div>
    )
  }

  /* A phone: the recruit, then the discounts in a sheet, and Hire docked at the bottom. */
  return (
    <div className="tavern">
      {revealLayer}
      <img className="tavern__art" {...artSet('bg-tavern')} alt="" />
      <div className="tavern__scrim" />

      <div className="tavern__inner">
        <header className="tavern__head">
          <div>
            {/* Its name only: the map put the player here, so where is known. */}
            <h1 className="tavern__title">{tavern.displayname || 'Tavern'}</h1>
          </div>
          <span className="spacer" />
          {nextButton}
        </header>

        {/*
          On a phone the pair is docked above the tab bar, the way Start Fight
          is in a dungeon: the cost on the button that spends it, as a number
          of energy rather than a subtraction.
        */}
        {phone && (
          <div className="tavdock">
            {leaveLink}
            {revealed && onwardSwitch}
            {revealed && (
              <button
                type="button"
                className="btn btn--primary tavdock__hire"
                onClick={() => void doHire()}
                disabled={busy !== null || !canAffordHire}
              >
                {(busy === 'hire' || busy === 'marker') && <span className="spinner" />}
                {busy === 'hire' ? 'Hiring' : busy === 'marker' ? 'Marking' : goOn ? 'Hire & go' : 'Hire recruit'}
                <span className={`tavdock__cost${canAffordHire ? '' : ' tavdock__cost--short'}`}>
                  {hireTotal}
                  <img src={asset('/assets/icons/energy.svg')} alt="energy" />
                </span>
              </button>
            )}
            {/* Without Legend the recruit has to be revealed first, for energy. */}
            {!revealed && (
              <button
                type="button"
                className="btn btn--primary tavdock__hire"
                onClick={() => void doReveal()}
                disabled={busy !== null || !canAffordReveal}
              >
                {busy === 'reveal' && <span className="spinner" />}
                {busy === 'reveal' ? 'Revealing' : 'Reveal recruit'}
                <span
                  className={`tavdock__cost${canAffordReveal ? '' : ' tavdock__cost--short'}`}
                >
                  {revealCost}
                  <img src={asset('/assets/icons/energy.svg')} alt="energy" />
                </span>
              </button>
            )}
          </div>
        )}

        {error && <div className="alert alert--error">{error}</div>}

        <div className="tavern__grid">
          {/* ---- The recruit ---- */}
          <section className="panel tavern__fighter">
            <div className="panel__title">The recruit</div>

            {!revealed && phone ? (
              /*
                 The same page as after the reveal, with the recruit veiled:
                 the readouts stand greyed so the player sees what they are
                 about to learn, and the reveal is the docked button.
              */
              <>
                <div className="recruithdr recruithdr--veiled">
                  <div className="recruithdr__art">
                    <img src={asset('/assets/fighter/unknown-fighter.jpeg')} alt="" />
                  </div>
                  <div className="recruithdr__text">
                    <span className="recruithdr__level">Not revealed</span>
                    <strong>{busy === 'reveal' ? 'Revealing…' : 'A recruit is waiting'}</strong>
                    <small>
                      {busy === 'reveal' ? 'Waiting for the chain' : 'Reveal to see who walked in'}
                    </small>
                  </div>
                </div>
                <div className="recruitveil" aria-hidden="true">
                  <div className="recruitseg">
                    <button type="button" aria-selected="true" tabIndex={-1}>
                      Stats
                    </button>
                    <button type="button" tabIndex={-1}>
                      Resistances
                    </button>
                    <button type="button" tabIndex={-1}>
                      Abilities
                    </button>
                  </div>
                  {['Damage', 'Health', 'Cooldown', 'Wind-up', 'Taunt'].map((label) => (
                    <div className="recruitveil__row" key={label}>
                      <span>{label}</span>
                      <i />
                    </div>
                  ))}
                </div>
                <p className="recruitveil__note">
                  Class, race, element, stats and abilities are rolled when you reveal.
                </p>
              </>
            ) : !revealed ? (
              <div className="tavern__empty">
                <img src={asset('/assets/fighter/unknown-fighter.jpeg')} alt="" />
                <p className="muted">
                  Nobody has stepped forward yet. Reveal to see who this tavern has on offer.
                </p>
                <button
                  type="button"
                  className="btn btn--primary btn--block"
                  onClick={() => void doReveal()}
                  disabled={busy !== null || !canAffordReveal}
                >
                  {busy === 'reveal' && <span className="spinner" />}
                  {busy === 'reveal' ? 'Revealing' : `Reveal — ${revealCost} energy`}
                </button>
                {!canAffordReveal && <p className="hint hint--error">Not enough energy.</p>}
              </div>
            ) : phone ? (
              /*
                 A phone: the recruit as the fighter details sheet has it —
                 portrait, name, race and element in a header with the marker
                 beside them, then one readout at a time behind a switch, so
                 the whole recruit is one screen.
              */
              <>
                <div className="recruithdr">
                  <div
                    className="recruithdr__art"
                    data-recruit-slot
                    style={{ backgroundImage: `url('${elementBackground(fighter.element)}')` }}
                  >
                    {tierBadge}
                    <GameImg
                      src={fighterArt(fighter)}
                      alt={`${fighter.classname} ${fighter.racename}`}
                      fallback={fighterArtFallback()}
                    />
                  </div>
                  <div className="recruithdr__text">
                    <span className="recruithdr__level">Level {fighter.level}</span>
                    <strong>{fighter.classname}</strong>
                    <small>
                      {fighter.racename} · {fighter.element}
                    </small>
                  </div>
                  <MarkerPick value={marker} onChange={setMarker} disabled={busy !== null} />
                </div>
                <div className="recruitseg" role="tablist" aria-label="Show">
                  {(
                    [
                      ['stats', 'Stats'],
                      ['res', 'Resistances'],
                      ['abilities', 'Abilities'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      type="button"
                      key={key}
                      role="tab"
                      aria-selected={recruitTab === key}
                      onClick={() => setRecruitTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className={`recruitpane recruitpane--${recruitTab}`}>
                  {recruitTab === 'stats'
                    ? statsList
                    : recruitTab === 'res'
                      ? resList
                      : abilityList || <p className="muted">No abilities.</p>}
                </div>
              </>
            ) : (
              <>
                {/* Class art over its elemental backdrop, as the original. */}
                <div
                  className="portrait"
                  style={{
                    backgroundImage: `url('${elementBackground(fighter.element)}')`,
                  }}
                >
                  <GameImg
                    className="portrait__art"
                    src={fighterArt(fighter)}
                    alt={`${fighter.classname} ${fighter.racename}`}
                    fallback={fighterArtFallback()}
                  />
                  <span className="portrait__level tag">Level {fighter.level}</span>
                </div>

                <div className="recruit__head">
                  <div>
                    <div className="recruit__class">{fighter.classname}</div>
                    <div className="recruit__meta">
                      {fighter.racename} · {fighter.element}
                    </div>
                  </div>
                </div>

                {/*
                  Stats and resistances side by side where there is room.

                  They are two lists of numbers about the same fighter, and
                  stacked they pushed the abilities — the thing that actually
                  separates one recruit from another — a screen and a half
                  down. Beside each other they cost the height of the taller
                  one instead of the sum. One column on anything narrower,
                  where side-by-side would just be two cramped columns.
                */}
                <div className="recruit__cols">
                  <div className="recruit__stats">{statsList}</div>

                  {/*
                  Resistances as stat rows, not tiles.

                  Beside the main stats they are the same kind of thing —
                  a named figure with a grade against it — and two different
                  presentations of that, a column of rows next to a block of
                  cells, read as two unrelated panels rather than one fighter.

                  Its own container rather than the shared `.resgrid`, which
                  FighterPanel uses in the dungeon, the arena and the market
                  and which the loadout restyles again.
                */}
                  <div className="recruit__res">{resList}</div>
                </div>

                {abilityList}
              </>
            )}
          </section>

          {/*
            Before the reveal as well as after: what the tavern wants does not
            depend on the roll, so the discount can be lined up before paying.
          */}
          {phone && (
            <div className="tavdisc">
              <button
                type="button"
                className="tavdisc__open"
                onClick={() => setDiscountsOpen(true)}
              >
                <img src={asset('/assets/icons/energy.svg')} alt="" />
                <span className="tavdisc__text">
                  <strong>Discounts</strong>
                  <small>
                    {breakdown.saved > 0
                      ? `${breakdown.saved} of ${maxSaving} energy off · ${picked.length}/${MAX_HIRE_CARDS} cards`
                      : `Up to ${maxSaving} energy off ${revealed ? 'with NFTs this tavern wants' : 'the hire with NFTs it wants'}`}
                  </small>
                </span>
              </button>
              {/* The desktop's Best pick, one tap from the recruit. */}
              <button
                type="button"
                className="btn btn--sm"
                onClick={autoPick}
                disabled={inventory.length === 0 || objectives.length === 0}
                title="Pick the cards that take the most energy off"
              >
                Best pick
              </button>
              <button
                type="button"
                className="tavdisc__chev"
                onClick={() => setDiscountsOpen(true)}
                aria-label="Show discounts"
              >
                <svg className="pchev" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          )}

          {/*
            Before the reveal: what is missing when the energy is short, or
            else the one thing that skips this step altogether.
          */}
          {phone && !revealed && busy !== 'reveal' && !canAffordReveal && (
            <div className="tavnote tavnote--short">
              <span className="tavnote__text">
                <strong>You need {revealCost} energy to reveal</strong>
                <small>
                  You have {player.activestats.action_points}. A free flask refills every day in
                  the Shop.
                </small>
              </span>
              <Link className="btn btn--sm" to="/shop?c=flasks">
                Shop
              </Link>
            </div>
          )}
          {phone && !revealed && canAffordReveal && !isLegend(player) && (
            <Link className="tavnote tavnote--legend" to="/shop?c=account">
              <img src={asset('/assets/icons/account-legend.svg')} alt="" />
              <span className="tavnote__text">
                <strong>Legend reveals for free</strong>
                <small>Every tavern you walk into shows its recruit straight away.</small>
              </span>
              <svg className="pchev" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          )}
          {phone && discountsOpen && (
            <BottomSheet
              title="Discounts"
              onClose={() => setDiscountsOpen(false)}
              foot={
                <div className="rsheet__actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => setDiscountsOpen(false)}
                  >
                    Done{breakdown.saved > 0 ? ` · ${breakdown.saved} energy off` : ''}
                  </button>
                </div>
              }
            >
              <div className="tavsheet">
                {discountsPanel}
                {inventoryPanel}
              </div>
            </BottomSheet>
          )}

        </div>
      </div>
    </div>
  )
}
