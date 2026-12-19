import { useCallback, useEffect, useMemo, useState, type ReactNode, type Ref } from 'react'
import { Link } from 'react-router-dom'
import type { Planet } from '@/chain/config'
import type { Land } from '@/chain/types'
import { travelCost } from '@/chain/landId'
import { useGame } from '@/state/useGame'
import { useConfig, useLazyConfig } from '@/state/useConfig'
import { fetchCrewCards, fetchRoster } from '@/dungeon/queries'
import { combineNftFlat } from '@/dungeon/nftFighter'
import { fighterAvailable, withNumericIds } from '@/dungeon/rules'
import type { BattleFighter, RosterFighter } from '@/dungeon/types'
import { TEAM_SIZE } from '@/dungeon/types'
import { ARENA_POWER_FULL, applyArenaPower, arenaMaintained } from '@/arena/rules'
import { fetchArenaChecks, fetchCapturedArenas, type CapturedArena } from '@/arena/queries'
import { autoPickCards, autoPickCardsByOdds, autoPickFighters, keepUnlessBeaten } from '@/fight/autopick'
import { recallTeam, restoreTeam } from '@/fight/lastTeam'
import { applyWeather, fetchPlanetWeatherIds, fetchWeatherRow, type Weather } from '@/fight/weather'
import { eligibleFighters, readAutoPickPrefs } from '@/fight/autopickModes'
import { matchupsFor } from '@/fight/matchup'
import { teamOdds } from '@/fight/odds'
import { fieldedStats } from '@/fight/scaling'
import { planetRoute } from '@/map/route'
import { shortSpan } from '@/map/tileSteps'
import type { LiveArena } from '@/map/planetStatus'
import { boostRank, boostShown, liveBoostPercent, RANKED_SRC } from '@/map/terrain'
import { asset } from '@/assets'
import { HoverPopover, useHoverCard } from '@/components/HoverPopover'
import { FighterHoverCard } from '@/components/FighterPanel'
import { usePhone } from '@/components/usePhone'
import { MiniCard } from '@/fight/GildedCards'
import { battlePanel } from '@/fight/setup'
import type { SimFighter } from '@/dungeon/sim'

/**
 * Every arena on every planet, from a tile on the map's rail.
 *
 * The player's own come first with how long they have held them. Every other
 * one carries the chance to win it and the way there: Travel with the energy
 * it costs, or Fight when the player is already standing on it.
 *
 * The chance is the Arena screen's own: Auto-pick's five (the player's saved
 * pool) against the stored defenders at the arena's current power, fought
 * `teamOdds`' hundred times. Two things the Arena screen adds are left out,
 * because neither is known from here: the crew-and-weapon sixth, which the
 * player picks on arrival, and the weather, which is rolled when they travel.
 * Worked out one arena at a time after the panel opens, so it never holds up
 * the map.
 */


const planetName = (p: string) => p.charAt(0).toUpperCase() + p.slice(1)

interface Row {
  key: string
  planet: Planet
  land: Land
  live?: { fighters: BattleFighter[]; last_fight?: string }
  mine: boolean
  /** When the player took it, for "held". */
  since?: number
  here: boolean
  cost: number | null
}

/**
 * Win chances by arena key; null = nothing to fight (an empty arena that is
 * open), 'closed' = the contract has cleared it (`arena_cleared`).
 */
type Chances = Record<string, number | null | 'closed' | 'error'>

/*
   Chances already worked out, kept a couple of minutes so closing and
   reopening the panel does not fight every arena again. Keyed by the wallet,
   the arena and the defenders standing in it, so a changed line-up is fought
   anew; Refresh ignores them.
*/
const KEEP_MS = 2 * 60_000
const kept = new Map<string, { at: number; chance: Chances[string] }>()

/** A defender as `livearena` stores it: its stake, and when it was staked. */
type Staked = BattleFighter & { stake_id?: string; staketime?: string }

const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1)

/*
   The player's fighter in an arena and its place in the line-up, newest
   first. Each win there drops the NFT fighter and, while all five places
   are taken, the fighter staked longest ago (arena.ale `fighterchg`), then
   puts the winner's in: so 5 of 5 is the one out on the next win. Fewer
   than five, and nobody leaves.
*/
function placeOf(r: Row, wallet: string) {
  const stamp = (f: Staked) => Date.parse((f.staketime ?? '') + 'Z') || 0
  const real = withNumericIds((r.live?.fighters ?? []) as Staked[])
    .filter((f) => f.stake_id !== 'nft')
    .sort((a, b) => stamp(b) - stamp(a))
  const i = real.findIndex((f) => f.owner === wallet)
  return i < 0 ? null : { fighter: real[i], pos: i + 1, of: real.length }
}

/*
   An arena the player defends: their fighter's card, the arena, how long it
   has been held and the fighter's place in the line-up. On a mouse, resting
   on the row brings up the fighter's full card. It does not move the map.
*/
function DefendRow({ r, wallet, art, name }: { r: Row; wallet: string; art: ReactNode; name: ReactNode }) {
  const phone = usePhone()
  const { classes } = useConfig()
  const at = useMemo(() => placeOf(r, wallet), [r, wallet])
  const make = useCallback(
    () => (at ? { panel: battlePanel(at.fighter), template: classes.get(at.fighter.classname) } : null),
    [at, classes],
  )
  const { ref, shown, close, handlers } = useHoverCard(at ? make : undefined, !phone)
  const f = at?.fighter
  const next = !!at && at.of === 5 && at.pos === 5
  const placeTip = !at
    ? ''
    : next
      ? 'Yours has stood here longest: the next win here sends it home'
      : at.of < 5
        ? `Place ${at.pos} of ${at.of}: the line-up is not full, so nobody leaves on the next win`
        : `Place ${at.pos} of 5: ${5 - at.pos} more win${5 - at.pos === 1 ? '' : 's'} here before it leaves`
  return (
    <li className="ar ar--mine ar--defend" ref={ref as unknown as Ref<HTMLLIElement>} {...handlers} onClick={close}>
      {f ? (
        <MiniCard fighter={{ ...f, team: 1 } as unknown as SimFighter} health={f.max_health} down={false} />
      ) : (
        art
      )}
      <span className="ar__name">
        {name}
        {f && (
          <small>
            {cap(f.racename)} {cap(f.classname)}
          </small>
        )}
      </span>
      <span className="ar__held">
        <b>{r.since ? shortSpan(Date.now() - r.since) : '–'}</b>
        <small>Held</small>
      </span>
      {at ? (
        <span className={`ar__place${next ? ' is-next' : ''}`} title={placeTip}>
          <b>
            {at.pos}
            <small>/{at.of}</small>
          </b>
          <span className="ar__pips" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} className={i + 1 === at.pos ? 'is-me' : i < at.of ? 'is-on' : undefined} />
            ))}
          </span>
          <em>{next ? 'Out next' : 'Place'}</em>
        </span>
      ) : (
        <span />
      )}
      {shown?.value && (
        <HoverPopover anchor={shown.rect}>
          <FighterHoverCard fighter={shown.value.panel} template={shown.value.template} />
        </HoverPopover>
      )}
    </li>
  )
}

export function ArenaOverview({
  landsByPlanet,
  arenasByPlanet,
  held,
  lost = [],
  onTravel,
  onShow,
  onRefresh,
  boostDecayPerHour,
}: {
  landsByPlanet: Partial<Record<Planet, Land[]>>
  arenasByPlanet: Partial<Record<Planet, LiveArena[]>>
  held: CapturedArena[]
  /** Arenas taken from the trainer since they last looked (`planet.land_id`): they lead To take, in red. */
  lost?: string[]
  onTravel: (planet: Planet, x: number, y: number) => void
  onShow: (planet: Planet, x: number, y: number) => void
  /** Reads the arenas, who holds them and the player's energy again. */
  onRefresh: () => Promise<void>
  /** lands.ale config, to age the stored boost forward the way the map does. */
  boostDecayPerHour: number
}) {
  const player = useGame((s) => s.player)!
  const config = useGame((s) => s.config)
  const { levelMod, ageDecay, caps, nftValues } = useConfig()
  const tauntDeduction = useLazyConfig('fightCost')
  /* Two tabs: the arenas to take, open every time, and your own. */
  const [tab, setTab] = useState<'take' | 'mine'>('take')
  const [roster, setRoster] = useState<RosterFighter[] | null>(null)
  /* The roster could not be read, twice: every chance shows as unread rather than 0%. */
  const [rosterFailed, setRosterFailed] = useState(false)
  /* The crew and weapon cards in the wallet: the sixth fighter, as the Arena screen's auto-pick fields it. */
  const [cards, setCards] = useState<Awaited<ReturnType<typeof fetchCrewCards>> | null>(null)
  const [chances, setChances] = useState<Chances>({})
  /* Refreshes asked for: every chance is worked out again, from fresh reads. */
  const [fresh, setFresh] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const refresh = async () => {
    if (refreshing) return
    setRefreshing(true)
    try {
      const [r, c] = await Promise.all([
        fetchRoster(player.wallet, true).catch(() => null),
        fetchCrewCards(player.wallet).catch(() => null),
        onRefresh(),
      ])
      if (r) {
        setRoster(r)
        setRosterFailed(false)
      }
      if (c) setCards(c)
      setChances({})
      setFresh((n) => n + 1)
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    let cancelled = false
    void fetchRoster(player.wallet)
      .catch(() => new Promise((res) => setTimeout(res, 1000)).then(() => fetchRoster(player.wallet, true)))
      .then((r) => !cancelled && setRoster(r))
      .catch(() => !cancelled && setRosterFailed(true))
    void fetchCrewCards(player.wallet)
      .then((c) => !cancelled && setCards(c))
      .catch(() => !cancelled && setCards({ crew: [], weapons: [] }))
    return () => {
      cancelled = true
    }
  }, [player.wallet])

  const rows = useMemo(() => {
    const out: Row[] = []
    const now = Date.now()
    for (const [p, lands] of Object.entries(landsByPlanet) as [Planet, Land[]][]) {
      for (const land of lands ?? []) {
        const b = land.buildings[0]
        if (String(b?.building_name) !== 'arena') continue
        /*
           Only what the map draws. Below 1% boost (aged forward) the map
           leaves a building off, and that is also where the contract's check
           empties an arena and closes it; one not maintained at all is closed
           too. Neither can be fought, so neither is listed.
        */
        if (!arenaMaintained(land)) continue
        if (!boostShown(liveBoostPercent(Number(b.boost_score ?? 0), String(b.boost_score_update ?? ''), boostDecayPerHour))) continue
        const key = `${p}.${land.land_id}`
        const live = arenasByPlanet[p]?.find((a) => a.land_id === land.land_id) as Row['live'] | undefined
        const cap = held.find((h) => h.planet === p && h.land_id === land.land_id)
        const mine = !!cap || !!live?.fighters?.some((f) => f.owner === player.wallet)
        const sinceRaw = cap?.captured_at || (mine ? live?.last_fight : undefined)
        const since = sinceRaw ? Date.parse(sinceRaw + 'Z') : undefined
        const here = p === player.planet && land.x === player.x && land.y === player.y
        const cost = !config
          ? null
          : here
            ? 0
            : p === player.planet
              ? travelCost(player, land, config, false)
              : (planetRoute(player, land, p, landsByPlanet[player.planet], land, config)?.cost ?? null)
        out.push({
          key,
          planet: p,
          land,
          live,
          mine,
          since: since !== undefined && Number.isFinite(since) && since <= now ? since : undefined,
          here,
          cost,
        })
      }
    }
    return out
  }, [landsByPlanet, arenasByPlanet, held, player, config, boostDecayPerHour])

  /* The chances, one arena at a time, yielding between them. */
  useEffect(() => {
    if ((!roster && !rosterFailed) || !cards || tauntDeduction === undefined) return
    let cancelled = false
    const open = rows.filter((r) => !r.mine && !(r.key in chances))
    if (!open.length) return
    if (!roster) {
      setChances((prev) => ({ ...prev, ...Object.fromEntries(open.map((r) => [r.key, 'error' as const])) }))
      return
    }
    const keepKey = (r: Row) =>
      `${player.wallet}|${r.key}|${withNumericIds(r.live?.fighters ?? []).map((f) => f.fighter_id).join(',')}`
    const hits: Chances = {}
    if (fresh === 0) {
      for (const r of open) {
        const k = kept.get(keepKey(r))
        if (k && Date.now() - k.at < KEEP_MS) hits[r.key] = k.chance
      }
    }
    if (Object.keys(hits).length) setChances((prev) => ({ ...prev, ...hits }))
    const todo = open.filter((r) => !(r.key in hits))
    if (!todo.length) return
    const pool = eligibleFighters(roster, readAutoPickPrefs())
    const crewCards = cards.crew.filter((c) => nftValues.has(c.template_id))
    const weaponCards = cards.weapons.filter((c) => nftValues.has(c.template_id))
    /*
       The Arena screen opens on the team last fought with there, and its
       Auto-pick keeps those fighters unless a swap wins more (2026-12-19: the
       list said 6% from the bare pick where the screen, starting from that
       team, said 28%). So the list starts from the same team.
    */
    const remembered = restoreTeam(recallTeam('arena', player.wallet), {
      teamSize: TEAM_SIZE,
      usable: new Map(roster.map((f) => [f.fighter_id, fighterAvailable(f)])),
      crewCards,
      weaponCards,
    })
    const allowed = new Set(pool.filter((f) => fighterAvailable(f).available).map((f) => f.fighter_id))
    const byId = new Map(roster.map((f) => [f.fighter_id, f]))
    const flat = (pair: { crew: { template_id: number } | null; weapon: { template_id: number } | null }) =>
      combineNftFlat(
        pair.crew ? nftValues.get(pair.crew.template_id) ?? null : null,
        pair.weapon ? nftValues.get(pair.weapon.template_id) ?? null : null,
      )
    /*
       A read that fails, or comes back empty as a busy node sometimes answers,
       is tried again, fresh, after a pause; still nothing, and it is null.
    */
    const sure = async <T,>(read: (refresh: boolean) => Promise<T>, ok: (v: T) => boolean): Promise<T | null> => {
      for (let i = 0; i < 3; i++) {
        try {
          const v = await read(fresh > 0 || i > 0)
          if (ok(v)) return v
        } catch {
          /* tried again below */
        }
        if (i < 2) await new Promise((res) => setTimeout(res, 800 * (i + 1)))
      }
      return null
    }
    void (async () => {
      /*
         Everything the list reads off the chain, in a handful of requests
         however many arenas there are: every arena's power and state in one
         read, which roll stands on each land in one read a planet, and each
         distinct roll once, four at a time (most come from the cache). A read
         per arena put two or three requests per row on the nodes.
      */
      const planets = [...new Set(todo.map((r) => r.planet))]
      const [checks, ...tracked] = await Promise.all([
        sure((f) => fetchArenaChecks(f), (m) => m.size > 0),
        ...planets.map((p) => sure((f) => fetchPlanetWeatherIds(p, f), (m) => m.size > 0)),
      ])
      if (cancelled) return
      const weatherIds = new Map(planets.map((p, i) => [p, tracked[i]]))
      const rollKey = (r: Row) => {
        const id = weatherIds.get(r.planet)?.get(r.land.land_id)
        return id ? `${r.planet}:${id}` : null
      }
      const rolls = new Map<string, Weather | null | 'error'>()
      const wanted = [...new Set(todo.map(rollKey).filter((k): k is string => !!k))]
      for (let i = 0; i < wanted.length; i += 4) {
        await Promise.all(
          wanted.slice(i, i + 4).map(async (k) => {
            const [p, id] = k.split(':')
            const row = await sure(
              () => fetchWeatherRow(p, id).then((w) => w ?? null),
              () => true,
            )
            rolls.set(k, row === null ? 'error' : row)
          }),
        )
        if (cancelled) return
      }

      for (const r of todo) {
        if (cancelled) return
        const stored = withNumericIds(r.live?.fighters ?? [])
        let chance: Chances[string] = null
        const key = rollKey(r)
        const roll = key ? rolls.get(key) : null
        /*
           The contract's own word on whether it is open. An arena whose boost
           ran out is emptied and marked cleared by `chkarenascr`, and
           `playarena` refuses it until the owner boosts it again; the stored
           boost on the land can still read above zero, so the land alone
           cannot tell.
        */
        const check = checks?.get(`${r.planet}:${r.land.land_id}`)
        const weather = roll === 'error' ? null : (roll ?? null)
        const power = check ? Number(check.arena_power) : ARENA_POWER_FULL
        if (!checks || !weatherIds.get(r.planet) || roll === 'error') {
          /* Not read, so not guessed: a number from full power and no weather could be far off. */
          chance = 'error'
        } else if (check && Number(check.arena_cleared)) {
          chance = 'closed'
        } else if (stored.length) {
          /*
             What the Arena screen's Auto-pick would field here (2026-12-19: the
             list said 2% where the screen's auto-pick gave 28%, because the
             list left out the cards and the weather). The defenders as the
             screen fields them, weather included; its five; the pair of
             cards chosen by fighting with them; the same simulated fight.
          */
          const fielded = applyArenaPower(
            stored.map((f) => fieldedStats(applyWeather(f, weather ?? null, caps), f.level, f.creation_date, levelMod, ageDecay)),
            power,
          )
          const fight = (team: number[], nft: ReturnType<typeof combineNftFlat>, runs?: number) =>
            teamOdds({
              picked: team.map((id) => byId.get(id)).filter(Boolean) as RosterFighter[],
              nft,
              enemies: stored,
              scaling: { venue: 'arena', power, fullPower: ARENA_POWER_FULL },
              tauntDeduction,
              fielding: { weather: weather ?? null, caps, levelMod, ageDecay },
              runs,
            })?.winRate ?? 0
          /* The cards the screen opens with, or the quick pick with none remembered. */
          const startPair =
            remembered.crew || remembered.weapon
              ? { crew: remembered.crew, weapon: remembered.weapon }
              : autoPickCards({ enemies: fielded, crewCards, weaponCards, values: nftValues })
          const ids = autoPickFighters(pool, matchupsFor(pool, fielded, levelMod, ageDecay), TEAM_SIZE)
          const team = remembered.fighterIds.length
            ? keepUnlessBeaten({
                pick: ids,
                before: remembered.fighterIds,
                allowed,
                teamSize: TEAM_SIZE,
                rate: (t) => fight(t, flat(startPair)),
              })
            : ids
          const pair = autoPickCardsByOdds({
            enemies: stored,
            crewCards,
            weaponCards,
            values: nftValues,
            current: startPair,
            rate: (crewValue, weaponValue, runs) => fight(team, combineNftFlat(crewValue, weaponValue), runs),
          })
          chance = fight(team, flat(pair))
        }
        if (chance !== 'error') kept.set(keepKey(r), { at: Date.now(), chance })
        setChances((prev) => ({ ...prev, [r.key]: chance }))
        await new Promise((res) => setTimeout(res, 0))
      }
    })()
    return () => {
      cancelled = true
    }
    // `chances` is read only to skip what is done; adding it would restart the walk after every arena.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, roster, rosterFailed, cards, nftValues, tauntDeduction, levelMod, ageDecay, caps, fresh])

  const energy = player.activestats.action_points
  const lostSet = useMemo(() => new Set(lost), [lost])
  /*
     When each lost arena fell: the newest place taken there, from the
     holders' own `arenacap` rows (one small read each, only for these).
  */
  const [takenAt, setTakenAt] = useState<Record<string, number>>({})
  const lostRows = rows.filter((r) => lostSet.has(r.key) && !r.mine)
  const lostOwners = lostRows
    .map((r) => `${r.key}:${[...new Set((r.live?.fighters ?? []).map((f) => String(f.owner)))].join(',')}`)
    .join('|')
  useEffect(() => {
    if (!lostOwners) return
    let cancelled = false
    void (async () => {
      const out: Record<string, number> = {}
      for (const part of lostOwners.split('|')) {
        const [key, owners] = part.split(':')
        const [p, id] = key.split('.')
        const caps = await Promise.all(
          owners
            .split(',')
            .filter((o) => o && o !== player.wallet)
            .map((o) => fetchCapturedArenas(o).catch(() => [] as CapturedArena[])),
        )
        const times = caps
          .flat()
          .filter((c) => c.planet === p && c.land_id === id)
          .map((c) => Date.parse(c.captured_at + 'Z'))
          .filter((t) => Number.isFinite(t) && t <= Date.now())
        if (times.length) out[key] = Math.max(...times)
      }
      if (!cancelled) setTakenAt(out)
    })()
    return () => {
      cancelled = true
    }
  }, [lostOwners, player.wallet])
  const mine = rows.filter((r) => r.mine).sort((a, b) => (a.since ?? 0) - (b.since ?? 0))
  const rest = rows
    /* Closed by the contract's own check (`arena_cleared`): not listed. */
    .filter((r) => !r.mine && chances[r.key] !== 'closed')
    /* Best chance first (an empty arena is a sure win); the cheaper trip breaks a tie. */
    .sort((a, b) => {
      /* Taken from the trainer: first, so the way back is the first thing seen. */
      const la = lostSet.has(a.key) ? 1 : 0
      const lb = lostSet.has(b.key) ? 1 : 0
      if (la !== lb) return lb - la
      const val = (k: string) => {
        const c = chances[k]
        return c === null ? 1.01 : typeof c === 'number' ? c : -1
      }
      const ca = val(a.key)
      const cb = val(b.key)
      if (ca !== cb) return cb - ca
      return (a.cost ?? 1e9) - (b.cost ?? 1e9)
    })
  const listed = rows.filter((r) => chances[r.key] !== 'closed')
  /* How far the chances have got, for the bar over the list. */
  const toTake = rows.filter((r) => !r.mine)
  const worked = toTake.filter((r) => r.key in chances).length
  const loading = Object.keys(landsByPlanet).length < 6

  const name = (r: Row) => (
    <b>
      {planetName(r.planet)} <em>{r.land.x}·{r.land.y}</em>
    </b>
  )
  /* The map's own arena, its cloth coloured by the boost rank as it stands there. */
  const art = (r: Row) => {
    const b = r.land.buildings[0]
    const rank = boostRank(liveBoostPercent(Number(b?.boost_score ?? 0), String(b?.boost_score_update ?? ''), boostDecayPerHour))
    return <img className="ar__art" src={RANKED_SRC.arena[rank - 1].lit} alt="" title={`Boost rank ${rank}`} />
  }

  const row = (r: Row) => {
    const show = () => onShow(r.planet, r.land.x, r.land.y)
    if (r.mine) return <DefendRow key={r.key} r={r} wallet={player.wallet} art={art(r)} name={name(r)} />
    /* 'closed' rows are filtered out before they get here. */
    const c = chances[r.key] as number | null | 'error' | undefined
    /* The chance as Defending shows the place: the number, a bar, a label. */
    const pct = c === null ? 100 : typeof c === 'number' ? Math.round(c * 100) : null
    const tone = c === null ? 'good' : typeof c === 'number' ? (c >= 0.6 ? 'good' : c >= 0.4 ? 'even' : 'bad') : 'wait'
    const odds = (
      <span
        className={`ar__chance is-${tone}`}
        title={
          c === 'error'
            ? 'This arena could not be read from the network. Refresh to try again.'
            : c === null
              ? 'Nobody defends it: the first challenger takes it without a fight'
              : pct !== null
                ? `Auto-pick's team and cards win ${pct} of 100 simulated fights here, in this arena's weather`
                : undefined
        }
      >
        <b>
          {pct === null ? (
            c === 'error' ? '–' : '…'
          ) : (
            <>
              {pct}
              <small>%</small>
            </>
          )}
        </b>
        <span className="ar__bar">
          <i style={{ width: `${pct ?? 0}%` }} />
        </span>
        <em>Chance</em>
      </span>
    )
    const short = r.cost !== null && r.cost > energy
    const action = r.here ? (
      <Link className="ar__go ar__go--fight" to="/arena" onClick={(e) => e.stopPropagation()}>
        Fight
      </Link>
    ) : r.cost === null ? (
      <span className="ar__note">No way there</span>
    ) : (
      <button
        type="button"
        className={`ar__go${short ? ' ar__go--short' : ''}`}
        disabled={short}
        onClick={(e) => {
          e.stopPropagation()
          onTravel(r.planet, r.land.x, r.land.y)
        }}
        title={short ? `The trip costs ${r.cost.toLocaleString('en-US')} energy; you have ${energy.toLocaleString('en-US')}` : `Travel to ${planetName(r.planet)} ${r.land.x}·${r.land.y}`}
      >
        Travel
        <span className="ar__cost">
          <img src={asset('/assets/icons/energy.svg')} alt="energy" />
          {r.cost.toLocaleString('en-US')}
        </span>
      </button>
    )
    return (
      <li key={r.key} className={`ar${lostSet.has(r.key) ? ' ar--lost' : ''}`} onClick={show}>
        {art(r)}
        <span className="ar__name">
          {name(r)}
          {lostSet.has(r.key) ? (
            <small>
              <i className="ar__lost">
                <span className="ar__lost-long">Taken from you</span>
                <span className="ar__lost-short">Lost</span>
                {takenAt[r.key] ? ` · ${shortSpan(Date.now() - takenAt[r.key])} ago` : ''}
              </i>
            </small>
          ) : r.here ? (
            <small>
              <i>You are here</i>
            </small>
          ) : !r.live?.fighters?.length ? (
            <small>Empty</small>
          ) : null}
        </span>
        {odds}
        {action}
      </li>
    )
  }

  return (
    <div className="arenas">
      <div className="arenas__top">
        <div className="arenas__head">
          <span className="arenas__title">Arenas</span>
          <span className="arenas__count" title={loading ? 'Still reading the planets' : undefined}>
            {listed.length}
          </span>
          <button
            type="button"
            className={`arenas__refresh${refreshing ? ' is-busy' : ''}`}
            onClick={() => void refresh()}
            disabled={refreshing}
            aria-label="Refresh the arenas"
            title="Refresh: defenders, who holds what, and every chance"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 11a8 8 0 1 0-2.3 5.7" />
              <path d="M20 4v7h-7" />
            </svg>
          </button>
        </div>
        <div className="tabs arenas__tabs" role="tablist" aria-label="Arenas">
          <button
            type="button"
            role="tab"
            className="tabs__tab"
            aria-selected={tab === 'take'}
            onClick={() => setTab('take')}
          >
            To take{' '}
            <span className={`tabs__count${rest.some((r) => lostSet.has(r.key)) ? ' tabs__count--lost' : ''}`}>
              {rest.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            className="tabs__tab"
            aria-selected={tab === 'mine'}
            onClick={() => setTab('mine')}
          >
            Defending <span className="tabs__count">{mine.length}</span>
          </button>
        </div>
      </div>
      <div className="arenas__list" role="tabpanel">
        {tab === 'take' && worked < toTake.length && (
          <div
            className="arenas__progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={toTake.length}
            aria-valuenow={worked}
            aria-label="Working out the chances"
          >
            <span>
              Working out your chances · {worked} of {toTake.length}
            </span>
            <i>
              <em style={{ width: `${Math.round((worked / toTake.length) * 100)}%` }} />
            </i>
          </div>
        )}
        {tab === 'take' ? (
          /* The list waits for every chance: sorted as they arrive, rows would move under the pointer. */
          worked < toTake.length ? null : rest.length ? (
            <ul>{rest.map(row)}</ul>
          ) : (
            <p className="arenas__empty">No arena to take right now.</p>
          )
        ) : mine.length ? (
          <ul>{mine.map(row)}</ul>
        ) : (
          <p className="arenas__empty">You hold no arena yet.</p>
        )}
      </div>
    </div>
  )
}
