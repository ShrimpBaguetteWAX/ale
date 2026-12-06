import { createContext, Fragment, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { fetchSchemaTemplates, type CardTemplate } from '@/chain/atomic'
import type { RosterFighter } from '@/dungeon/types'
import { BottomSheet } from '@/components/BottomSheet'
import { useModal } from '@/components/useModal'
import { GameImg } from '@/components/GameImg'
import { RosterCardFace } from '@/fighters/RosterCard'
import { PlayerAvatar } from '@/components/PlayerAvatar'
import { WeatherPanel } from '@/fight/setup'
import { weatherTargets, type Weather } from '@/fight/weather'
import {
  fighterArt,
  fighterArtFallback,
  fighterAvatar,
  fighterSilhouette,
  fighterSilhouetteFallback,
  elementIcon,
} from '@/tavern/fighterStats'
import { BoutBroadcast } from '@/tournament/BoutBroadcast'
import { fetchFightersByIds } from '@/tournament/queries'
import {
  bracketOf,
  chainTime,
  crewFaces,
  freePassCount,
  seedOrder,
  type CrewFace,
  type EntryBlock,
  type TimelineStep,
  type TournamentPhase,
  winnerSide,
} from '@/tournament/rules'
import {
  fightName,
  fightSlots,
  liveFight,
  passesFrom,
  finishes,
  PASS_POINTS,
  payoutOrder,
  placeBands,
  prizesOf,
  replay,
  roundName,
  roundSizes,
  seedsFrom,
  stripCells,
  tlmFor,
  waxFor,
  winPoints,
  winsAhead,
  type Entrant,
  type Finish,
  type Prizes,
  type Run,
} from '@/tournament/standings'
import type {
  TournamentHof,
  TournamentMatchup,
  TournamentPayout,
  TournamentSignup,
  TournamentStage,
} from '@/tournament/types'
import { formatDecimals, formatNumber, tokenText } from '@/format'
import { asset, ipfsImage } from '@/assets'

const TLM_ICON = asset('/assets/icons/tlm.svg')
const WAX_ICON = asset('/assets/icons/wax-coin.webp')
const TROPHY = asset('/assets/icons/trophy-gold.svg')
/* The winning hand's sparks: where each rises from (% across), its delay and how long it takes. */
const SPARKS: [number, number, number][] = [
  [8, 0, 3.4],
  [18, 1.2, 2.8],
  [30, 0.4, 3.8],
  [42, 2, 3.1],
  [50, 0.8, 2.6],
  [58, 1.6, 3.5],
  [70, 0.2, 3],
  [82, 1.4, 3.6],
  [92, 0.9, 2.9],
]
const ENERGY = asset('/assets/icons/energy.svg')

/** A tournament no longer on the board, kept for its results and replays. */
export interface PastTournament {
  stage: TournamentStage
  history: TournamentMatchup[][]
  rolls: Weather[]
}

export interface PhoneTournamentProps {
  phase: TournamentPhase
  stage: TournamentStage | undefined
  now: number
  timeline: TimelineStep[]
  /** When signup opens, for the screen before it. */
  signupAt: number
  /** Entrants, best seed first. */
  field: TournamentSignup[]
  mine: TournamentSignup | undefined
  wallet: string
  /** Every round the chain holds, opening round first. */
  history: TournamentMatchup[][]
  payouts: TournamentPayout[]
  hof: TournamentHof[]
  /** The rolls, with the planet each came from. */
  weather: { planet: string; weather?: Weather }[]
  rolls: Weather[]
  /** Legend Access by wallet, where it has been read; for the results. */
  legend: Map<string, boolean>
  /** The tournament before this one, while its fights are still on chain. */
  past: PastTournament | null
  ringFighters: { fighter_id: number; classname: string; racename: string }[]
  /* Entering. */
  team: (RosterFighter | null)[]
  crew: CardTemplate | null
  weapon: CardTemplate | null
  score: number
  energyCost: number
  block: EntryBlock
  busy: boolean
  canSign: boolean
  onEnter: () => void
  onPick: (tab: 'fighters' | 'crew' | 'weapon') => void
  /** Takes one picked fighter off the team, and clears it all — for the desktop's line-up. */
  onRemove?: (f: RosterFighter) => void
  onClearTeam?: () => void
  /** Who is looking, for their row among the entrants before they enter. */
  me?: { tag: string; avatar: number }
  /** The roster sheet, slid over the screen when a team slot is tapped. */
  picker: ReactNode
  /** The next tournament's steps, for the schedule between tournaments. */
  schedule?: NextStep[]
  /** How long after a tournament's start its final is over — to date the Hall of Fame by its final. */
  finalAfterMs?: number
  /** A phone's single column, or the desktop's two. */
  layout?: 'phone' | 'desktop'
  /* Moving between tournaments. */
  viewingPast: boolean
  onOpenPast?: () => void
  onBack?: () => void
  onChooseAnother?: () => void
}

/* ---------- small helpers ---------- */

/** "14:00" today, "Sat 14:00" any other day. */
function when(ms: number, now: number): string {
  if (!Number.isFinite(ms)) return '—'
  const d = new Date(ms)
  const time = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  const same = new Date(now).toDateString() === d.toDateString()
  return same ? time : `${d.toLocaleDateString(undefined, { weekday: 'short' })} ${time}`
}

/** The time of day alone: "19:00", or "07:00 PM" where the locale says so. */
function timeOf(ms: number): string {
  if (!Number.isFinite(ms)) return '—'
  return new Date(ms).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}

/** A slot's time for a narrow column: the clock large, any AM/PM small under it. */
function Clock({ ms }: { ms: number }) {
  if (!Number.isFinite(ms)) return <b className="mono">—</b>
  const parts = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).formatToParts(
    new Date(ms),
  )
  const period = parts.find((x) => x.type === 'dayPeriod')?.value
  const clock = parts
    .filter((x) => x.type !== 'dayPeriod')
    .map((x) => x.value)
    .join('')
    .trim()
  return (
    <b className="mono">
      {clock}
      {period && <sup>{period}</sup>}
    </b>
  )
}

/** "2d 14h", "3h 12m", "48m", "20s". */
function inText(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return 'now'
  const s = Math.floor(ms / 1000)
  const d = Math.floor(s / 86_400)
  const h = Math.floor((s % 86_400) / 3600)
  const m = Math.floor((s % 3600) / 60)
  if (d > 0) return `${d}d ${h}h`
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m`
  return `${s}s`
}

/** The board's clock: "1d 04:12:33". */
function boardClock(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return 'Any moment'
  const s = Math.floor(ms / 1000)
  const d = Math.floor(s / 86_400)
  const pad = (n: number) => String(n).padStart(2, '0')
  const hms = `${pad(Math.floor((s % 86_400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`
  return d > 0 ? `${d}d ${hms}` : hms
}

/** 1st, 2nd, 3rd, 4th … 11th, 12th, 13th … 21st. */
export function place(n: number): string {
  const t = n % 100
  if (t >= 11 && t <= 13) return `${n}th`
  const suffix: Record<number, string> = { 1: 'st', 2: 'nd', 3: 'rd' }
  return `${n}${suffix[n % 10] ?? 'th'}`
}

/** "Wed 4 Nov · 01:00", for a day that is not today. */
function dayTime(ms: number): string {
  if (!Number.isFinite(ms)) return ''
  const time = new Date(ms).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
  return `${dayLabel(ms)} · ${time}`
}

const wax = (v: number) => formatDecimals(v, 2)
const tlm = tokenText

function dayLabel(ms: number): string {
  if (!Number.isFinite(ms)) return ''
  return new Date(ms).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })
}

const sideOf = (m: TournamentMatchup, side: 1 | 2): Entrant =>
  side === 1
    ? { wallet: m.wallet_player1, tag: m.gamertag_player1, avatar: m.avatar_player1 }
    : { wallet: m.wallet_player2, tag: m.gamertag_player2, avatar: m.avatar_player2 }

const isIn = (m: TournamentMatchup, wallet: string) =>
  !!wallet && (m.wallet_player1 === wallet || m.wallet_player2 === wallet)

/* ---------- the tournament, worked out once ---------- */

interface Board {
  rounds: number
  players: number
  opening: boolean
  sizes: number[]
  slots: number[][]
  /** The round the chain is on; `rounds` once the final is in. */
  current: number
  prizes: Prizes
  runs: Map<string, Run>
  /** Everyone with points, in the payout table's order. */
  order: Run[]
  rankOf: (wallet: string) => number
  /** Where a player stands: players level on points share the best of their places, so both semi-finalists are 3rd; "" for nobody. */
  placeOf: (wallet: string) => string
  /** The same shared rank as a number: 3 for both semi-finalists; 0 for nobody. */
  levelOf: (wallet: string) => number
  /** A player's seed, 1 for the best team; 0 where it is not known. */
  seedOf: (wallet: string) => number
  passes: Entrant[]
  /** A round with fewer rows than fights is still being drawn. */
  drawing: (round: number) => boolean
  name: (round: number, short?: boolean) => string
}

function useBoard(
  stage: TournamentStage | undefined,
  timeline: TimelineStep[],
  field: TournamentSignup[],
  history: TournamentMatchup[][],
  payouts: TournamentPayout[],
): Board {
  return useMemo(() => {
    const players = Number(stage?.player_count ?? field.length)
    const bracket = bracketOf(players)
    const rounds = Number(stage?.rounds ?? 0) || bracket.rounds
    const sizes = roundSizes(players)
    const passCount = freePassCount(stage, players)
    const opening = passCount > 0
    const battle = timeline.find((s) => s.name === 'battle')
    const slots = fightSlots(players, battle?.startMs ?? NaN, battle ? (battle.endMs - battle.startMs) / 1000 : 0)
    const seeded: Entrant[] = field
      .slice(0, passCount)
      .map((s) => ({ wallet: s.wallet, tag: s.playertag, avatar: s.avatar }))
    const passes = opening ? passesFrom(history, seeded) : []
    const runs = replay(history, passes)

    /*
       The chain's own points over the replay wherever it still has them —
       the signup row of everyone still in, the payout row of everyone out.
       The replay is what is left once the payout step has erased both.
    */
    for (const s of field) {
      const r = runs.get(s.wallet)
      if (r) r.points = Number(s.reward_points ?? r.points)
      else
        runs.set(s.wallet, {
          wallet: s.wallet,
          tag: s.playertag,
          avatar: s.avatar,
          points: Number(s.reward_points ?? 0),
          pass: false,
          outIn: null,
          lostTo: null,
          beat: [],
        })
    }
    for (const p of payouts) {
      const r = runs.get(p.wallet)
      if (r) r.points = Number(p.reward_points)
    }

    const order = payoutOrder([...runs.values()])
    const ranks = new Map(order.map((r, i) => [r.wallet, i + 1]))
    const bands = placeBands(order)
    /* Off the draw once there is one; before it, the signup rows in seed order. */
    const drawn = seedsFrom(history, players, sizes, passes)
    const seeds = drawn.size ? drawn : new Map(seedOrder(field).map((s, i) => [s.wallet, i + 1]))
    const current = Math.min(Number(stage?.current_round ?? 0), rounds)
    return {
      rounds,
      players,
      opening,
      sizes,
      slots,
      current,
      prizes: prizesOf(stage, rounds),
      runs,
      order,
      rankOf: (w: string) => ranks.get(w) ?? 0,
      placeOf: (w: string) => {
        const b = bands.get(w)
        return b ? place(b.from) : ''
      },
      levelOf: (w: string) => bands.get(w)?.from ?? 0,
      seedOf: (w: string) => seeds.get(w) ?? 0,
      passes,
      drawing: (r: number) => (history[r]?.length ?? 0) < (sizes[r] ?? 0),
      name: (r: number, short = false) => roundName(r, rounds, opening, short),
    }
  }, [stage, timeline, field, history, payouts])
}

/* ---------- the screen ---------- */

type Sheet =
  | { kind: 'prizes' }
  | { kind: 'withdraw' }
  | { kind: 'watch'; m: TournamentMatchup; round: number; rolls: Weather[] }
  | null

export function PhoneTournament(p: PhoneTournamentProps) {
  const [hof, setHof] = useState(false)
  const [sheet, setSheet] = useState<Sheet>(null)
  const board = useBoard(p.stage, p.timeline, p.field, p.history, p.payouts)
  const watch = (m: TournamentMatchup, round: number, rolls = p.rolls) =>
    setSheet({ kind: 'watch', m, round, rolls })

  const drawn = p.phase === 'creation' || p.phase === 'battle' || p.phase === 'finish'

  let body: ReactNode
  if (hof) {
    body = (
      <HallOfFame
        rows={p.hof}
        wallet={p.wallet}
        nextFinal={p.schedule?.find((x) => x.key === 'fights')?.endMs}
        finalAfterMs={p.finalAfterMs}
        onBack={() => setHof(false)}
      />
    )
  } else if (p.phase === 'none' || p.phase === 'preparing') {
    body = (
      <BeforeSignup
        {...p}
        onHof={() => setHof(true)}
        onWatch={(m, r) => p.past && watch(m, r, p.past.rolls)}
      />
    )
  } else if (p.phase === 'signup') {
    body = <Signup {...p} board={board} onHof={() => setHof(true)} onWithdraw={() => setSheet({ kind: 'withdraw' })} />
  } else if (p.phase === 'creation') {
    body = <Draw {...p} board={board} onPrizes={() => setSheet({ kind: 'prizes' })} />
  } else if (p.phase === 'battle') {
    body = <Fighting {...p} board={board} onPrizes={() => setSheet({ kind: 'prizes' })} onWatch={watch} />
  } else {
    body = (
      <Results
        {...p}
        board={board}
        onPrizes={() => setSheet({ kind: 'prizes' })}
        onHof={() => setHof(true)}
        onWatch={watch}
      />
    )
  }

  const desk = p.layout === 'desktop'
  return (
    <Desk.Provider value={desk}>
    <div className={`prew ptour${desk ? ' ptour--desk' : p.phase === 'signup' && !p.mine && !hof ? ' ptour--dock' : ''}`}>
      {(p.viewingPast || p.onChooseAnother) && !hof && (
        <div className="ptour__switch">
          {p.viewingPast && p.onBack && (
            <button type="button" className="ptour__pill" onClick={p.onBack}>
              ‹ Back to the current tournament
            </button>
          )}
          {!p.viewingPast && p.onChooseAnother && (
            <button type="button" className="ptour__pill" onClick={p.onChooseAnother}>
              Choose another tournament
            </button>
          )}
        </div>
      )}

      {body}

      {sheet?.kind === 'prizes' && drawn && (
        <PrizeSheet board={board} wallet={p.wallet} trial={p.legend.get(p.wallet) === false} onClose={() => setSheet(null)} />
      )}
      {sheet?.kind === 'withdraw' && <WithdrawSheet onClose={() => setSheet(null)} />}
      {sheet?.kind === 'watch' && (
        <Sheet title={fightName(sheet.round, board.rounds || sheet.round + 1, board.opening)} onClose={() => setSheet(null)}>
          <div className="ptour__watch">
            <BoutBroadcast
              key={`${sheet.round}:${sheet.m.index}`}
              m={sheet.m}
              round={sheet.round}
              bout={sheet.m.index}
              weather={sheet.rolls}
              mineWallet={p.wallet}
              autoPlay
              lockedUntil={sheet.m.winner ? NaN : chainTime(sheet.m.play_time)}
              now={p.now}
              /* As the sheet's title counts them, so the two agree on a final. */
              rounds={board.rounds || sheet.round + 1}
            />
          </div>
        </Sheet>
      )}
      {/* The roster sheet, as the dungeon has it; mounted always, slid in and out. */}
      {!desk && p.phase === 'signup' && !p.mine && p.picker}
    </div>
    </Desk.Provider>
  )
}

/* ---------- pieces ---------- */

/** Whether the screen is laid out for a desktop. */
const Desk = createContext(false)

/**
 * A screen's cards, in the order a phone stacks them, each marked for the
 * column it takes on a desktop: the main one for what is happening, the
 * side one for what it is worth and what it is fought under.
 */
function Cols({ items }: { items: [ReactNode, 'main' | 'side'][] }) {
  const desk = useContext(Desk)
  const all = (col?: 'main' | 'side') =>
    items
      .filter(([el, c]) => !!el && (!col || c === col))
      .map(([el], i) => <Fragment key={i}>{el}</Fragment>)
  if (!desk) return <>{all()}</>
  /* Nothing for the side: the main column takes the width. */
  if (!items.some(([el, c]) => !!el && c === 'side')) return <div className="ptour__col">{all('main')}</div>
  return (
    <div className="ptour__cols">
      <div className="ptour__col">{all('main')}</div>
      <div className="ptour__col ptour__col--side">{all('side')}</div>
    </div>
  )
}

/** A bottom sheet on a phone; a window in the middle of the screen on a desktop. */
function Sheet({ title, onClose, narrow = false, children }: {
  title: string
  onClose: () => void
  /** A desktop window sized to its content rather than the full width. */
  narrow?: boolean
  children: ReactNode
}) {
  const desk = useContext(Desk)
  if (!desk) {
    return (
      <BottomSheet title={title} onClose={onClose}>
        {children}
      </BottomSheet>
    )
  }
  return <DeskWindow title={title} onClose={onClose} narrow={narrow}>{children}</DeskWindow>
}

/* The desktop's window: Escape closes it, focus stays inside, the page behind holds still. */
function DeskWindow({ title, onClose, narrow = false, children }: {
  title: string
  onClose: () => void
  narrow?: boolean
  children: ReactNode
}) {
  const panel = useModal(onClose)
  return (
    <div className="ptour__modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={`ptour__modalpanel${narrow ? ' ptour__modalpanel--narrow' : ''}`} ref={panel} onClick={(e) => e.stopPropagation()}>
        <header className="ptour__modalhead">
          <b>{title}</b>
          <button type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="ptour__modalbody">{children}</div>
      </div>
    </div>
  )
}

/** Who has entered so far, best seed first — the desktop's side column at signup. */
function Entrants({ field, wallet, you }: {
  field: TournamentSignup[]
  wallet: string
  /** The player, not entered yet: where their team would seed, or 0 with no team. */
  you?: { wallet: string; playertag: string; avatar: number; score: number; seed: number }
}) {
  if (!field.length && !you) return null
  const rows: (TournamentSignup | (NonNullable<typeof you> & { you: true }))[] = [...field]
  if (you) rows.splice(you.seed ? you.seed - 1 : rows.length, 0, { ...you, you: true })
  return (
    <section className="ptour__card">
      <div className="ptour__cardhead">
        <span className="ptour__kick">Entered so far</span>
        <small className="ptour__fine">{formatNumber(field.length)}</small>
      </div>
      <div className="ptour__entrants">
        {rows.slice(0, 12).map((s, i) => {
          const isYou = 'you' in s
          const unseeded = isYou && !(s as { seed: number }).seed
          return (
            <div key={isYou ? '~you' : s.wallet} className={`ptour__entrant${s.wallet === wallet ? ' is-me' : ''}${isYou ? ' is-you' : ''}`}>
              <b className="mono">{unseeded ? '?' : i + 1}</b>
              <PlayerAvatar id={s.avatar} name={s.playertag} className="ptour__sideav" size={28} />
              <span>{unseeded ? 'You — not entered' : s.playertag || s.wallet}</span>
              <small className="mono">{unseeded ? '—' : formatNumber(s.score)}</small>
            </div>
          )
        })}
        {rows.length > 12 && <p className="ptour__fine">and {formatNumber(rows.length - 12)} more</p>}
      </div>
    </section>
  )
}

function Head({ sub, chip }: { sub: string; chip?: ReactNode }) {
  return (
    <div className="ptour__head">
      <h1 className="ptour__title">
        Tournament
        <small>{sub}</small>
      </h1>
      {chip}
    </div>
  )
}

const HofChip = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="ptour__pill" onClick={onClick}>
    <img src={TROPHY} alt="" />
    Hall of Fame
  </button>
)

const PrizesChip = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="ptour__pill ptour__pill--gold" onClick={onClick}>
    <img src={TROPHY} alt="" />
    Prizes
  </button>
)

interface StripItem {
  key: string
  label: string
  sub: string
  state: 'done' | 'now' | 'next'
  /** A round: its fights, and how many are fought. */
  /** A round: one state a fight, in order — fought, on now, being drawn, or to come. */
  fights?: ('done' | 'live' | 'draw' | 'next')[]
  round?: number
}

/**
 * The tournament, end to end, in one row.
 *
 * Signup and the draw, then a cell a round — each with a pip a fight, teal
 * once fought, a pulsing gold one for the fight on now. A round of more than
 * eight fights gets a count instead of pips, and a tournament with more
 * rounds than fit folds the far ones into a "+n" cell either side.
 */
function Strip({
  items,
  focus,
  selected,
  onSelect,
}: {
  items: StripItem[]
  focus: number
  selected?: number
  onSelect?: (round: number) => void
}) {
  const cells = stripCells(items, focus)
  const shown = cells.map((c) => (c.item ? items.indexOf(c.item) : c.at))
  const nowAt = items.findIndex((i) => i.state === 'now')
  const doneUpTo = nowAt < 0 ? (items.every((i) => i.state === 'done') ? items.length - 1 : 0) : nowAt
  const lastShown = shown.filter((i) => i <= doneUpTo).length - 1
  const fill = cells.length > 1 ? Math.max(0, lastShown) / (cells.length - 1) : 0

  return (
    <div className="ptour__strip" style={{ ['--cols' as string]: String(cells.length) }}>
      <i className="ptour__stripfill" style={{ ['--fill' as string]: String(fill) }} />
      {cells.map((c) => {
        if (c.more) {
          const state = c.more.side === 'before' ? 'done' : 'next'
          return (
            <button
              type="button"
              key={`more-${c.more.side}`}
              className={`ptour__step ptour__step--${state} ptour__step--more`}
              onClick={() => {
                const target = items[c.more!.first]
                if (target?.round !== undefined) onSelect?.(target.round)
              }}
            >
              <span className="ptour__dot">+{c.more.count}</span>
              <b>{c.more.side === 'before' ? 'Earlier' : 'Later'}</b>
              <small>{c.more.count} more</small>
            </button>
          )
        }
        const it = c.item!
        const sel = it.round !== undefined && it.round === selected
        const f = it.fights
        return (
          <button
            type="button"
            key={it.key}
            className={`ptour__step ptour__step--${it.state}${sel ? ' is-sel' : ''}`}
            disabled={it.round === undefined || !onSelect}
            onClick={() => it.round !== undefined && onSelect?.(it.round)}
          >
            <span className="ptour__dot" />
            <b>{it.label}</b>
            <small>{it.sub}</small>
            {f &&
              (f.length <= 8 ? (
                <span
                  className={`ptour__pips${f.length > 5 ? ' is-dense' : ''}`}
                  aria-label={`${f.filter((x) => x === 'done').length} of ${f.length} fought`}
                >
                  {f.map((x, j) => (
                    <i key={j} className={x === 'next' ? '' : `is-${x}`} />
                  ))}
                </span>
              ) : (
                <span className="ptour__count mono">
                  {f.filter((x) => x === 'done').length}/{f.length}
                </span>
              ))}
          </button>
        )
      })}
    </div>
  )
}

/** The strip's cells for a drawn tournament: signup, draw, every round. */
function drawnItems(board: Board, history: TournamentMatchup[][], phase: TournamentPhase, now: number): StripItem[] {
  const finished = phase === 'finish'
  const drawingNow = phase === 'creation'
  const items: StripItem[] = [
    { key: 'signup', label: 'Signup', sub: 'closed', state: 'done' },
    {
      key: 'draw',
      label: 'Draw',
      sub: drawingNow ? (board.drawing(0) ? 'drawing' : 'done') : 'done',
      state: drawingNow ? 'now' : 'done',
    },
  ]
  for (let r = 0; r < board.rounds; r++) {
    const rows = history[r] ?? []
    const n = board.sizes[r] ?? rows.length
    const state: StripItem['state'] =
      finished || r < board.current ? 'done' : !drawingNow && r === board.current ? 'now' : 'next'
    const live = state === 'now' ? liveFight(rows, now) : null
    const byIndex = new Map(rows.map((m) => [m.index, m]))
    const fights = Array.from({ length: n }, (_, i): 'done' | 'live' | 'draw' | 'next' => {
      if (state === 'done') return 'done'
      const m = byIndex.get(i)
      if (live && live.index === i) return 'live'
      if (!m) return state === 'now' || (drawingNow && r === 0) ? 'draw' : 'next'
      return winnerSide(m) ? 'done' : 'next'
    })
    items.push({
      key: `r${r}`,
      label: board.name(r, true),
      /* The slot; for a tournament with no schedule left, its first fight's own time. */
      sub: when(
        Number.isFinite(board.slots[r]?.[0]) ? board.slots[r][0] : chainTime(rows[0]?.play_time),
        now,
      ),
      state,
      round: r,
      fights,
    })
  }
  return items
}

/**
 * The pot. `field` is who has entered, or null before signup opens — when
 * nobody can have, so no count is shown at all.
 */
/**
 * The prize pool, and while the tournament prepares, the weather it rolled.
 *
 * "Preparing · weather rolled, pot collected" is the step the schedule says
 * is under way; the pot was always here and the rolls were not, so the card
 * that answers half of it now answers both. Once signup opens the rolls have
 * their own Conditions card, and `weather` is left off.
 */
function PotCard({
  stage,
  field,
  weather,
}: {
  stage: TournamentStage | undefined
  field: TournamentSignup[] | null
  weather?: { planet: string; weather?: Weather }[]
}) {
  const desk = useContext(Desk)
  const prizes = prizesOf(stage)
  const rolled = (weather ?? []).filter((w): w is Rolled => !!w.weather)
  return (
    <section className="ptour__card ptour__card--gold">
      <div className="ptour__cardhead">
        <span className="ptour__kick ptour__kick--gold">Prize pool</span>
        {field && (
          <span className="ptour__faces">
            {field.slice(0, 5).map((s) => (
              <PlayerAvatar key={s.wallet} id={s.avatar} name={s.playertag} className="ptour__face" size={26} />
            ))}
            <span>{formatNumber(field.length)} entered</span>
          </span>
        )}
      </div>
      {prizes.wax > 0 || prizes.tlm > 0 ? (
        <div className="ptour__pot">
          <div className="ptour__potfig">
            <b className="mono">
              <img src={WAX_ICON} alt="" />
              {wax(prizes.wax)}
            </b>
            <small>WAX (Top 16)</small>
          </div>
          <div className="ptour__potfig">
            <b className="mono">
              <img src={TLM_ICON} alt="" />
              {tlm(prizes.tlm)}
            </b>
            <small>TLM</small>
          </div>
        </div>
      ) : (
        <p className="ptour__fine">The pool is still being collected.</p>
      )}
      {rolled.length > 0 && (
        <div className="ptour__potcond">
          <div className="ptour__cardhead">
            <span className="ptour__kick">Conditions</span>
            <span className="ptour__fine">Every fight</span>
          </div>
          <CondRows rolled={rolled} tooltip={desk} bare={desk} />
        </div>
      )}
    </section>
  )
}

type Rolled = { planet: string; weather: Weather }

function Conditions({ weather }: { weather: { planet: string; weather?: Weather }[] }) {
  const rolled = weather.filter((w): w is Rolled => !!w.weather)
  if (!rolled.length) return null
  return (
    <section className="ptour__card">
      <span className="ptour__kick">Conditions</span>
      <CondRows rolled={rolled} tooltip={false} />
    </section>
  )
}

/**
 * The rolls as rows: what each does, and who it falls on.
 *
 * `bare` leaves the who off, for two to a line: each roll is named for who it
 * falls on already, and the hover says it in full.
 */
function CondRows({ rolled, tooltip, bare = false }: { rolled: Rolled[]; tooltip: boolean; bare?: boolean }) {
  return (
    <div className="ptour__cond">
      {rolled.map((w) => {
        const on = weatherTargets(w.weather)
        return (
          <div className="ptour__condrow" key={`${w.planet}-${w.weather.weather_id}`}>
            <WeatherPanel weather={w.weather} tooltip={tooltip} />
            {!bare && <small>{on.length ? on.join(', ') : 'Every fighter'}</small>}
          </div>
        )
      })}
    </div>
  )
}

/**
 * Five fighters as squares, and the card pair under them.
 *
 * The crew card and the weapon each get their own tile at the card's own
 * shape — split into one square they were two slivers nobody could read.
 */
function TeamSquares({
  faces,
  crew,
  weapon,
  onSlot,
}: {
  faces: ({ classname: string; racename: string; level?: number } | null)[]
  crew?: CardTemplate | null
  weapon?: CardTemplate | null
  onSlot?: (tab: 'fighters' | 'crew' | 'weapon') => void
}) {
  const Tag = onSlot ? 'button' : 'div'
  /* Read-only with nothing to show: an entry whose cards the row does not carry. */
  const showCards = !!onSlot || !!crew || !!weapon
  return (
    <div className="ptour__teamwrap">
      <div className="ptour__team">
        {faces.map((f, i) => (
          <Tag
            key={i}
            type={onSlot ? 'button' : undefined}
            className={`ptour__slot${f ? '' : ' is-empty'}`}
            onClick={onSlot ? () => onSlot('fighters') : undefined}
          >
            {f ? (
              <>
                <GameImg src={fighterAvatar(f)} fallback={fighterArtFallback()} alt="" />
                {f.level !== undefined && <small className="mono">{f.level}</small>}
              </>
            ) : (
              '+'
            )}
          </Tag>
        ))}
      </div>
      {showCards && (
        <div className="ptour__cards">
          {(
            [
              ['crew', 'Crew', crew],
              ['weapon', 'Weapon', weapon],
            ] as const
          ).map(([kind, label, card]) => (
            <Tag
              key={kind}
              type={onSlot ? 'button' : undefined}
              className={`ptour__cardslot${card ? '' : ' is-empty'}`}
              onClick={onSlot ? () => onSlot(kind) : undefined}
            >
              <span className="ptour__cardart">
                {card ? (
                  <GameImg
                    src={asset(`/assets/cards/${card.template_id}.webp`)}
                    /* Art the build does not ship: the card's own image, then the card back. */
                    fallback={[ipfsImage(card.img), asset('/assets/default-card.png')].filter(
                      (x): x is string => !!x,
                    )}
                    alt=""
                  />
                ) : (
                  '+'
                )}
              </span>
              <span className="ptour__cardtext">
                <small>{label}</small>
                <b>{card ? card.name : `Pick a ${label.toLowerCase()} card`}</b>
              </span>
            </Tag>
          ))}
        </div>
      )}
    </div>
  )
}

/** One fight as a row: when, both sides, and what can be done with it. */
function FightRow({
  m,
  slot,
  wallet,
  now,
  live,
  locked = false,
  onWatch,
}: {
  m: TournamentMatchup
  slot: number
  wallet: string
  now: number
  live: boolean
  /** Before the fighting starts: nothing on, nothing to watch. */
  locked?: boolean
  onWatch: () => void
}) {
  /* The fight on now keeps its result to itself until its slot is over:
     the chain knows it the moment the slot opens, the watcher should not. */
  const w = live ? 0 : winnerSide(m)
  const at = Number.isFinite(chainTime(m.play_time)) ? chainTime(m.play_time) : slot
  const mine = isIn(m, wallet)
  const due = !locked && Number.isFinite(at) && at <= now
  const watchable = !!m.wallet_player2 && (w > 0 || due)
  const side = (s: 1 | 2) => {
    const e = sideOf(m, s)
    const cls = w === 0 ? '' : w === s ? ' is-won' : ' is-lost'
    return (
      <span className={`ptour__side${cls}${e.wallet === wallet ? ' is-me' : ''}`}>
        <PlayerAvatar id={e.avatar} name={e.tag} className="ptour__sideav" size={28} />
        <span className="ptour__sidename">{e.tag || e.wallet || 'Being drawn'}</span>
        {w === s && <em>Win</em>}
      </span>
    )
  }
  return (
    <div className={`ptour__fight${live ? ' is-live' : mine ? ' is-mine' : ''}`}>
      <span className="ptour__when">
        <Clock ms={at} />
        <small>{live ? 'on now' : w ? 'fought' : due ? 'due' : at > now ? `in ${inText(at - now)}` : 'to come'}</small>
      </span>
      <span className="ptour__sides">
        {side(1)}
        {m.wallet_player2 ? side(2) : <span className="ptour__side is-tbd">Opponent being drawn</span>}
      </span>
      {live && !w ? (
        <button type="button" className="ptour__tag ptour__tag--live" onClick={onWatch}>
          Live
        </button>
      ) : watchable ? (
        <button type="button" className="ptour__play" onClick={onWatch} aria-label="Watch" />
      ) : mine ? (
        <span className="ptour__tag ptour__tag--next">Yours</span>
      ) : (
        <span className="ptour__play is-off" aria-hidden="true" />
      )}
    </div>
  )
}

/** A slot nobody has been drawn into yet. */
function SlotRow({ at, now, label }: { at: number; now: number; label: string }) {
  return (
    <div className="ptour__fight">
      <span className="ptour__when">
        <Clock ms={at} />
        <small>{at > now ? `in ${inText(at - now)}` : 'to come'}</small>
      </span>
      <span className="ptour__sides">
        <span className="ptour__side is-tbd">{label}</span>
      </span>
      <span className="ptour__tag ptour__tag--slot">Slot</span>
    </div>
  )
}

/**
 * One round: its fights, or its slots while it is waiting to be drawn.
 *
 * A round is drawn only once the one before it is over, and even then the
 * contract writes its pairings in batches — so a round can be the current
 * one with half its rows, or none. Whatever is drawn is shown; the rest
 * stay slots, labelled as being drawn.
 */
function RoundList({
  board,
  round,
  rows,
  wallet,
  now,
  mineOnly,
  current,
  locked = false,
  onWatch,
}: {
  board: Board
  round: number
  rows: TournamentMatchup[]
  wallet: string
  now: number
  mineOnly: boolean
  current: boolean
  locked?: boolean
  onWatch: (m: TournamentMatchup) => void
}) {
  const live = current && !locked ? liveFight(rows, now) : null
  const size = board.sizes[round] ?? rows.length
  const sorted = [...rows].sort((a, b) => a.index - b.index)
  const drawn = new Set(sorted.map((m) => m.index))
  const waiting = Array.from({ length: size }, (_, i) => i).filter((i) => !drawn.has(i))
  const shown = mineOnly ? sorted.filter((m) => isIn(m, wallet)) : sorted
  const before = round > 0 ? board.name(round - 1).toLowerCase() : 'signup'
  const being = current || (round === board.current && board.drawing(round))
  return (
    <div className="ptour__list">
      {shown.map((m) => (
        <FightRow
          key={m.index}
          m={m}
          slot={board.slots[round]?.[m.index] ?? NaN}
          wallet={wallet}
          now={now}
          live={!!live && live.index === m.index}
          locked={locked}
          onWatch={() => onWatch(m)}
        />
      ))}
      {!mineOnly &&
        waiting.map((i) => (
          <SlotRow
            key={`slot-${i}`}
            at={board.slots[round]?.[i] ?? NaN}
            now={now}
            label={being ? 'Being drawn…' : `Drawn after the ${before}`}
          />
        ))}
      {mineOnly && shown.length === 0 && <p className="ptour__note">You are not in this round.</p>}
    </div>
  )
}

/** The rounds after the one in view, a line each — for a long schedule. */
function LaterRounds({ board, from, now, onSelect }: { board: Board; from: number; now: number; onSelect: (r: number) => void }) {
  const later = Array.from({ length: Math.max(0, board.rounds - from) }, (_, i) => from + i)
  if (!later.length) return null
  return (
    <div className="ptour__list">
      {later.map((r) => {
        const s = board.slots[r] ?? []
        return (
          <button type="button" key={r} className="ptour__later" onClick={() => onSelect(r)}>
            <b>{board.name(r)}</b>
            <span className="mono">
              {s.length} fight{s.length === 1 ? '' : 's'} · {when(s[0] ?? NaN, now)}
              {s.length > 1 ? ` – ${timeOf(s[s.length - 1])}` : ''}
            </span>
            <i aria-hidden="true">›</i>
          </button>
        )
      })}
    </div>
  )
}

/** A finish's places as the prize rows name them: "1st", "3rd–4th". */
function placeBand(f: Finish, wrap = false): ReactNode {
  if (f.from === f.to) return place(f.from)
  return wrap ? (
    <>
      {place(f.from)}–<br />
      {place(f.to)}
    </>
  ) : (
    `${place(f.from)}–${place(f.to)}`
  )
}

/** How a finish reads: "Champion", "Runner-up", "Out in the quarter-finals". */
function finishText(board: Board, f: Finish): { head: string; short: string; sub: string } {
  if (f.round === null) return { head: 'Champion', short: 'Champion', sub: 'Win the final' }
  if (f.round === board.rounds - 1) return { head: 'Runner-up', short: 'Runner-up', sub: 'Lose the final' }
  const n = `${formatNumber(f.players)} trainer${f.players === 1 ? '' : 's'}`
  return {
    head: `Out in the ${board.name(f.round).toLowerCase()}`,
    short: board.name(f.round),
    sub: f.players > 1 ? `${n} · each` : n,
  }
}

/** Where a player stands among the finishes: the row that is theirs now, and while they are still in, the next. */
interface Standing {
  /** Their row: the one they have made sure of, or the one they ended on. */
  at: number
  /** Still fighting: the rows below theirs are out of reach. */
  still: boolean
  /** The round they fight in next, while still in. */
  round: number
  next: Finish | null
}

function standingOf(board: Board, wallet: string, rows: Finish[]): Standing | null {
  const run = board.runs.get(wallet)
  if (!run || !rows.length) return null
  if (run.outIn !== null) {
    const at = rows.findIndex((f) => f.round === run.outIn)
    return at < 0 ? null : { at, still: false, round: run.outIn, next: null }
  }
  /* Every round cleared, the pass counting as the first. */
  const cleared = run.beat.length + (run.pass ? 1 : 0)
  if (cleared >= board.rounds) return { at: 0, still: false, round: board.rounds, next: null }
  const at = rows.findIndex((f) => f.round === cleared)
  if (at < 0) return null
  return { at, still: true, round: cleared, next: rows[at - 1] ?? null }
}

/** Legend Pass or Trial: which amounts the rows show. */
function TrialSwitch({ trial, onChange }: { trial: boolean; onChange: (trial: boolean) => void }) {
  return (
    <span className="ptour__trialsw" role="group" aria-label="Prizes for">
      <button type="button" className={trial ? '' : 'is-on'} aria-pressed={!trial} onClick={() => onChange(false)}>
        Legend Pass
      </button>
      <button type="button" className={trial ? 'is-on' : ''} aria-pressed={trial} onClick={() => onChange(true)}>
        Trial
      </button>
    </span>
  )
}

/** A finish's WAX, or "no WAX" past the sixteenth place. */
function WaxPay({ v }: { v: number }) {
  return v > 0 ? (
    <>
      {wax(v)}
      <img src={WAX_ICON} alt="" />
    </>
  ) : (
    <span className="is-none">no WAX</span>
  )
}

/**
 * Every way the tournament can end, and what each pays — WAX and TLM side
 * by side, champion first. Built from the rounds this field has, so a
 * tournament of three rounds shows four rows and one of six shows seven.
 */
function FinishRows({ board, rows, trial, me, compact = false }: {
  board: Board
  rows: Finish[]
  trial: boolean
  me: Standing | null
  /** The desktop's side card and the draw's prize card: one line a finish. */
  compact?: boolean
}) {
  return (
    <div className={`ptour__fins${compact ? ' ptour__fins--compact' : ''}`}>
      {rows.map((f, i) => {
        const w = waxFor(board.prizes, f.from, trial)
        const t = tlmFor(board.prizes, f.points, trial)
        const text = finishText(board, f)
        const mine = me?.at === i
        const cls = `ptour__fin${i === 0 ? ' is-top' : ''}${mine ? ' is-me' : ''}${me?.still && i > me.at ? ' is-past' : ''}`
        const you = mine && <i className="ptour__you">You</i>
        if (compact) {
          return (
            <div key={i} className={cls}>
              <b className="ptour__finplace">{placeBand(f)}</b>
              <small className="ptour__finshort">
                {text.short}
                {you}
              </small>
              <span className="ptour__finpay">
                <em className="mono">
                  <WaxPay v={w} />
                </em>
                <i className={`mono${t ? '' : ' is-none'}`}>{t ? `+${tlm(t)} TLM` : 'no TLM'}</i>
              </span>
            </div>
          )
        }
        return (
          <div key={i} className={cls}>
            <span className="ptour__finplace">{placeBand(f, true)}</span>
            <span className="ptour__finwhat">
              <b>
                {text.head}
                {you}
              </b>
              <small>{text.sub}</small>
            </span>
            <span className="ptour__finpay">
              <em className="ptour__finwax mono">
                <WaxPay v={w} />
              </em>
              <span className={`ptour__fintlm mono${t ? '' : ' is-none'}`}>
                {t ? (
                  <>
                    +{tlm(t)}
                    <img src={TLM_ICON} alt="" />
                  </>
                ) : (
                  'no TLM'
                )}
              </span>
            </span>
          </div>
        )
      })}
    </div>
  )
}

/** The desktop window's version of the rows: a table, one column a prize. */
function FinishTable({ board, rows, trial, me }: { board: Board; rows: Finish[]; trial: boolean; me: Standing | null }) {
  return (
    <table className="ptour__fintab">
      <thead>
        <tr>
          <th>Place</th>
          <th>Finish</th>
          <th className="is-r">WAX each</th>
          <th className="is-r">TLM each</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((f, i) => {
          const t = tlmFor(board.prizes, f.points, trial)
          const text = finishText(board, f)
          const mine = me?.at === i
          return (
            <tr key={i} className={`${i === 0 ? 'is-top' : ''}${mine ? ' is-me' : ''}${me?.still && i > me.at ? ' is-past' : ''}`}>
              <td className="ptour__ftplace">{placeBand(f)}</td>
              <td className="ptour__ftwhat">
                <b>
                  {text.head}
                  {mine && <i className="ptour__you">You</i>}
                </b>
                <small>{text.sub}</small>
              </td>
              <td className="is-r ptour__ftwax mono">
                <span>
                  <WaxPay v={waxFor(board.prizes, f.from, trial)} />
                </span>
              </td>
              <td className={`is-r ptour__fttlm mono${t ? '' : ' is-none'}`}>
                <span>
                  {t ? (
                    <>
                      {tlm(t)}
                      <img src={TLM_ICON} alt="" />
                    </>
                  ) : (
                    'no TLM'
                  )}
                </span>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

/** What a free pass is, when this field hands any out. */
function passLine(board: Board): string | null {
  if (!board.opening) return null
  const n = board.passes.length
  const who = n > 1 ? `The top ${formatNumber(n)} seeds skip` : 'The top seed skips'
  return `${who} the ${board.name(0).toLowerCase()}. A free pass counts as winning it: the same points and the same prizes.`
}

/** The points a win is worth, round by round, for the rounds this tournament has. */
function PointsPerWin({ board }: { board: Board }) {
  return (
    <div className="ptour__pts">
      {Array.from({ length: board.rounds }, (_, r) => (
        <span key={r}>
          <b className="mono">{winPoints(r)}</b>
          <small>{board.name(r, true)}</small>
        </span>
      ))}
    </div>
  )
}

/** While the player is still in: what is already theirs, and what the next win adds. */
function MineCard({ board, rows, me, trial }: { board: Board; rows: Finish[]; me: Standing; trial: boolean }) {
  const now = rows[me.at]
  const next = me.next
  const pay = (f: Finish) => (
    <>
      <b className="mono">
        <WaxPay v={waxFor(board.prizes, f.from, trial)} />
      </b>
      <em className="mono">
        <img src={TLM_ICON} alt="" />
        {tlm(tlmFor(board.prizes, f.points, trial))} TLM
      </em>
    </>
  )
  return (
    <div className="ptour__yours">
      <div className="ptour__yourstop">
        <b>You're in the {board.name(me.round).toLowerCase()}</b>
        <small>
          {formatNumber(now.points)} point{now.points === 1 ? '' : 's'} so far
        </small>
      </div>
      <div className="ptour__yourstwo">
        <div>
          <small>Already yours</small>
          {pay(now)}
        </div>
        {next && (
          <div className="is-up">
            <small>{next.round === null ? 'Win the final' : 'Win your next fight'}</small>
            {pay(next)}
          </div>
        )}
      </div>
    </div>
  )
}

/** The prizes in one card: the desktop's side column while fighting, and the draw's prize card. */
function PrizeCard({ board, wallet, trial, onPrizes }: { board: Board; wallet: string; trial: boolean; onPrizes: () => void }) {
  const rows = finishes(board.rounds, board.players, board.sizes)
  return (
    <section className="ptour__card ptour__card--gold">
      <div className="ptour__cardhead">
        <span className="ptour__kick ptour__kick--gold">Prizes</span>
        <button type="button" className="ptour__link" onClick={onPrizes}>
          All details ›
        </button>
      </div>
      <FinishRows board={board} rows={rows} trial={trial} me={standingOf(board, wallet, rows)} compact />
      <p className="ptour__fine">
        {trial ? 'Trial amounts · ' : ''}WAX each, TLM below ·{' '}
        {board.rounds > 0 && board.current >= board.rounds ? 'paid out after the final' : 'paid after the final'}
      </p>
    </section>
  )
}

function PrizeSheet({ board, wallet, trial: trialFirst, onClose }: {
  board: Board
  wallet: string
  /** Open on the trial amounts: the player has no Legend Pass. */
  trial: boolean
  onClose: () => void
}) {
  const desk = useContext(Desk)
  const [trial, setTrial] = useState(trialFirst)
  const rows = finishes(board.rounds, board.players, board.sizes)
  const me = standingOf(board, wallet, rows)
  const top = Math.min(16, board.players)
  const pass = passLine(board)
  /* Every round fought: the rows are what each finish was paid. */
  const over = board.rounds > 0 && board.current >= board.rounds
  return (
    <Sheet title="Prizes" onClose={onClose} narrow>
      <div className={`ptour__sheet ptour__prizes${desk ? ' is-desk' : ''}`}>
        <div className="ptour__potbar">
          <div>
            <b className="mono">
              <img src={WAX_ICON} alt="" />
              {wax(board.prizes.wax)}
              {desk && ' WAX'}
            </b>
            <small>{desk ? `Split over places 1–${top}` : `WAX · places 1–${top}`}</small>
          </div>
          <div>
            <b className="mono">
              <img src={TLM_ICON} alt="" />
              {tlm(board.prizes.tlm)}
              {desk && ' TLM'}
            </b>
            <small>
              {desk ? `Shared by wins, ${tlm(board.prizes.perPoint)} TLM a point` : 'TLM · shared by wins'}
            </small>
          </div>
        </div>
        {me?.still && <MineCard board={board} rows={rows} me={me} trial={trial} />}
        <div className="ptour__prizebar">
          <span className="ptour__kick ptour__kick--gold">
            {over ? 'What each finish paid' : me?.still ? 'All prizes' : 'You win, by how far you get'}
            {desk && !over && ' · paid after the final'}
          </span>
          {desk && <TrialSwitch trial={trial} onChange={setTrial} />}
        </div>
        {!desk && (
          <div className="ptour__prizebar">
            <span className="ptour__fine">{over ? 'Paid out after the final.' : 'Paid after the final.'}</span>
            <TrialSwitch trial={trial} onChange={setTrial} />
          </div>
        )}
        {desk ? (
          <FinishTable board={board} rows={rows} trial={trial} me={me} />
        ) : (
          <FinishRows board={board} rows={rows} trial={trial} me={me} />
        )}
        {desk ? (
          <div className="ptour__prizeinfo">
            {pass && (
              <div className="ptour__info">
                <p>
                  <b>Free pass</b>
                </p>
                <p>{pass}</p>
              </div>
            )}
            <div className="ptour__info">
              <p>
                <b>Points per win</b>. TLM is shared by points.
              </p>
              <PointsPerWin board={board} />
            </div>
          </div>
        ) : (
          <div className="ptour__info">
            {pass && (
              <p>
                <b>Free pass:</b> {pass.replace(/^The top/, 'the top')}
              </p>
            )}
            <p>
              <b>Points per win</b>. TLM is shared by points.
            </p>
            <PointsPerWin board={board} />
          </div>
        )}
      </div>
    </Sheet>
  )
}

function WithdrawSheet({ onClose }: { onClose: () => void }) {
  return (
    <Sheet title="Withdraw?" onClose={onClose}>
      <div className="ptour__sheet">
        <p className="ptour__sub">
          Withdrawing would take your team back out before signup closes, and you could enter again
          until then.
        </p>
        <div className="ptour__next">
          <span>The tournament contract has no withdraw action yet</span>
          <em>Not possible yet</em>
        </div>
        <div className="ptour__two">
          <button type="button" className="btn" onClick={onClose}>
            Stay in
          </button>
          <button type="button" className="btn ptour__btnred" disabled>
            Withdraw
          </button>
        </div>
      </div>
    </Sheet>
  )
}

function VsCard({ a, b, aSub, bSub }: { a: Entrant; b: Entrant | null; aSub?: string; bSub?: string }) {
  return (
    <div className="ptour__vs">
      <span className="ptour__corner">
        <PlayerAvatar id={a.avatar} name={a.tag} className="ptour__cornerav" size={56} />
        <b>{a.tag || a.wallet}</b>
        {aSub && <small>{aSub}</small>}
      </span>
      <span className="ptour__vsmark">VS</span>
      <span className="ptour__corner">
        {b ? (
          <>
            <PlayerAvatar id={b.avatar} name={b.tag} className="ptour__cornerav" size={56} />
            <b>{b.tag || b.wallet}</b>
            {bSub && <small>{bSub}</small>}
          </>
        ) : (
          <>
            <span className="ptour__cornerav ptour__cornerav--tbd">?</span>
            <b>Being drawn</b>
          </>
        )}
      </span>
    </div>
  )
}

/* ---------- before signup: the champion's spotlight ---------- */

/** One step of the next tournament, for the spotlight's schedule. */
export interface NextStep {
  key: 'preparing' | 'signup' | 'draw' | 'fights'
  startMs: number
  endMs: number
}

const NEXT_STEP_TEXT: Record<NextStep['key'], [string, string]> = {
  preparing: ['Preparing', 'weather rolled, pot collected'],
  signup: ['Signup opens', 'pick five fighters, a crew card and a weapon'],
  draw: ['Signup closes · the draw', 'seeds set, free passes handed out'],
  fights: ['The fights', 'every round live, every fight to watch'],
}

/**
 * The next tournament's four steps, from its schedule — the template's steps
 * laid out from its start, or a plan's own times.
 */
export function nextSteps(steps: { name: string; startMs: number; endMs: number }[]): NextStep[] {
  const at = (n: string) => steps.find((s) => s.name === n)
  const out: NextStep[] = []
  const prep = at('set_weather') ?? at('get_rewards')
  if (prep) out.push({ key: 'preparing', startMs: prep.startMs, endMs: at('get_rewards')?.endMs ?? prep.endMs })
  const signup = at('signup')
  if (signup) out.push({ key: 'signup', startMs: signup.startMs, endMs: signup.endMs })
  const draw = at('close_signup')
  if (draw) out.push({ key: 'draw', startMs: draw.startMs, endMs: at('create_matchups')?.endMs ?? draw.endMs })
  const fights = at('battle')
  if (fights) out.push({ key: 'fights', startMs: fights.startMs, endMs: fights.endMs })
  return out
}

/** A step's time, as the schedule shows it: "Tue 23:00", or a range for the fights. */
function stepTime(s: NextStep, now: number): string {
  if (s.key === 'fights') return `${when(s.startMs, now)} – ${timeOf(s.endMs)}`
  if (s.key === 'preparing') return `from ${when(s.startMs, now)}`
  return when(s.startMs, now)
}

/** The last tournament's champion, from its fights or, once they are gone, the Hall of Fame. */
interface Champion {
  who: Entrant
  /** Who they beat in the final, where the fights still say. */
  beat: Entrant | null
  day: number | null
  players: number
  /** What they were paid, where the tournament is still on chain to work it out. */
  wax: number | null
  tlm: number | null
  /** The five they brought, for the spotlight. */
  fighterIds: number[]
  final: { m: TournamentMatchup; round: number } | null
}

function useChampion(past: PastTournament | null, hof: TournamentHof[], finalAfterMs = 0): Champion | null {
  return useMemo(() => {
    if (past) {
      const rounds = Number(past.stage.rounds ?? 0)
      const last = past.history[rounds - 1] ?? past.history[past.history.length - 1] ?? []
      const final = last[0]
      const w = final ? winnerSide(final) : 0
      if (final && w) {
        const players = Number(past.stage.player_count ?? 0)
        const runs = replay(past.history, passesFrom(past.history, []))
        const who = sideOf(final, w as 1 | 2)
        const prizes = prizesOf(past.stage)
        const points = runs.get(who.wallet)?.points ?? 0
        return {
          who,
          beat: sideOf(final, w === 1 ? 2 : 1),
          day: chainTime(final.play_time),
          players,
          wax: waxFor(prizes, 1),
          tlm: tlmFor(prizes, points),
          fighterIds: w === 1 ? final.fighter_ids_player1 : final.fighter_ids_player2,
          final: { m: final, round: past.history.indexOf(last) },
        }
      }
    }
    const byName = new Map<string, TournamentHof[]>()
    for (const r of hof) byName.set(r.tournament_name, [...(byName.get(r.tournament_name) ?? []), r])
    const latest = [...byName.values()].sort(
      (a, b) => chainTime(b[0].tournament_date) - chainTime(a[0].tournament_date),
    )[0]
    const top = latest?.find((r) => r.rank === 1)
    if (!top) return null
    const second = latest.find((r) => r.rank === 2)
    return {
      who: { wallet: top.wallet, tag: top.gamertag, avatar: top.avatar },
      beat: second ? { wallet: second.wallet, tag: second.gamertag, avatar: second.avatar } : null,
      day: chainTime(top.tournament_date) + finalAfterMs,
      players: 0,
      wax: null,
      tlm: null,
      fighterIds: [],
      final: null,
    }
  }, [past, hof, finalAfterMs])
}

/** The champion's five, read back by id once — they are the spotlight's picture. */
function useChampionTeam(ids: number[]) {
  const [team, setTeam] = useState<RosterFighter[]>([])
  const key = ids.join(',')
  useEffect(() => {
    if (!ids.length) {
      setTeam([])
      return
    }
    let live = true
    fetchFightersByIds(ids)
      .then((rows) => live && setTeam(rows))
      .catch(() => live && setTeam([]))
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return team
}

/**
 * Between tournaments: the champion's spotlight.
 *
 * The screen belongs to whoever won the last tournament — their own five in
 * a gold spotlight, their name and what they took home — beside the
 * countdown, the next tournament's schedule, the Hall of Fame, the final to
 * watch again and the full results. With no champion to show, the gate hall.
 */
function BeforeSignup(
  p: PhoneTournamentProps & { onHof: () => void; onWatch: (m: TournamentMatchup, round: number) => void },
) {
  const desk = useContext(Desk)
  const champ = useChampion(p.past, p.hof, p.finalAfterMs)
  const team = useChampionTeam(champ?.fighterIds ?? [])
  const opens = p.signupAt
  const steps = p.schedule ?? []
  /*
     The step running now, by the schedule's own times. Between tournaments
     nothing is running yet, so nothing is lit: lighting "Signup opens" there
     read as if signup were already open.
  */
  const nowKey: NextStep['key'] | null =
    steps.find((s) => p.now >= s.startMs && p.now < s.endMs)?.key ?? (p.phase === 'preparing' ? 'preparing' : null)

  const countdown = (
    <div className="ptour__spotclock">
      <div className="ptour__board">
        <small>{Number.isFinite(opens) ? 'Signup opens in' : 'Next tournament'}</small>
        <b className="mono">{Number.isFinite(opens) ? boardClock(opens - p.now) : 'Not scheduled'}</b>
        {Number.isFinite(opens) && <span>{dayTime(opens)}</span>}
      </div>
    </div>
  )

  if (!champ) {
    /* No tournament has finished yet: the gate hall, as before. */
    const crowd = p.ringFighters.slice(0, 5)
    return (
      <>
        <Head sub={Number.isFinite(opens) ? `Next one opens ${dayLabel(opens)}` : 'Between tournaments'} chip={<HofChip onClick={p.onHof} />} />
        <div className="ptour__hero">
          <div className="ptour__board">
            <small>{Number.isFinite(opens) ? 'Signup opens in' : 'Next tournament'}</small>
            <b className="mono">{Number.isFinite(opens) ? boardClock(opens - p.now) : 'Not scheduled'}</b>
            {Number.isFinite(opens) && <span>{dayTime(opens)}</span>}
          </div>
          <div className="ptour__crowd" aria-hidden="true">
            {crowd.map((f) => (
              <GameImg key={f.fighter_id} src={fighterSilhouette(f)} fallback={fighterSilhouetteFallback()} alt="" />
            ))}
          </div>
        </div>
        {p.phase === 'preparing' && p.stage && <PotCard stage={p.stage} field={null} weather={p.weather} />}
      </>
    )
  }

  const shown = team.length ? team : p.ringFighters.slice(0, 5)
  const silhouettes = !team.length
  const figures = desk ? shown : shown.slice(0, 3)
  const watchFinal = champ.final ? () => p.onWatch(champ.final!.m, champ.final!.round) : undefined

  const nameBlock = (
    <div className="ptour__spotname">
      <PlayerAvatar id={champ.who.avatar} name={champ.who.tag} className="ptour__spotav" size={desk ? 96 : 52} />
      <span className="ptour__kick ptour__kick--gold">
        Reigning champion{champ.day && desk ? ` · ${dayLabel(champ.day)}` : ''}
      </span>
      <h1 className="ptour__spottag">{champ.who.tag || champ.who.wallet}</h1>
      {champ.beat && (
        <p className="ptour__sub">
          Beat <b>{champ.beat.tag || champ.beat.wallet}</b> in the final
          {champ.players ? ` · ${formatNumber(champ.players)} players` : ''}
        </p>
      )}
      {champ.wax !== null && (
        <span className="ptour__spotpaid mono">
          <span>
            <img src={WAX_ICON} alt="" />
            {wax(champ.wax)}
          </span>
          <span>
            <img src={TLM_ICON} alt="" />
            {tlm(champ.tlm ?? 0)}
          </span>
        </span>
      )}
    </div>
  )

  const stage = (
    <div className="ptour__spotstage" aria-hidden="true">
      <span className="ptour__spotlight" />
      {silhouettes ? (
        <div className="ptour__spotteam is-sil">
          {figures.map((f, i) => (
            <GameImg key={i} src={fighterSilhouette(f)} fallback={fighterSilhouetteFallback()} alt="" />
          ))}
        </div>
      ) : (
        /*
           The winning hand: the champion's five as their cards (the face My
           Fighters and the pickers show), fanned in gold under the trophy,
           light turning behind them and sparks rising.
        */
        <div className="ptour__spotteam is-cards">
          <span className="ptour__spotrays" />
          <span className="ptour__spotwin">
            <img src={TROPHY} alt="" />
            <b>Winning team</b>
          </span>
          {team.map((f) => (
            <span className="rocard" key={f.fighter_id}>
              <RosterCardFace f={f} ribbon={null} xp={1} max={Number(f.stats?.level) >= 10} />
            </span>
          ))}
          <span className="ptour__spotsparks">
            {SPARKS.map(([x, d, t], i) => (
              <i key={i} style={{ left: `${x}%`, animationDelay: `${d}s`, animationDuration: `${t}s` }} />
            ))}
          </span>
        </div>
      )}
    </div>
  )

  const buttons = (
    <div className="ptour__two">
      <button type="button" className="btn btn--gold" disabled={!watchFinal} onClick={watchFinal}>
        <span className="ptour__playicon" />
        {desk ? 'Watch the final' : 'The final'}
      </button>
      <button type="button" className="btn" disabled={!p.onOpenPast} onClick={p.onOpenPast}>
        {desk ? 'Full results' : 'Results'}
      </button>
    </div>
  )

  if (!desk) {
    return (
      <>
        {/* The whole screen: the champion at the top, the countdown and the
            buttons docked at the foot, all over the one arena. */}
        <section className="ptour__spot ptour__spot--phone">
          <div className="ptour__spottop">
            <span className="ptour__kick ptour__kick--gold">Reigning champion</span>
            <button type="button" className="ptour__pill ptour__pill--hof" onClick={p.onHof}>
              <img src={TROPHY} alt="" />
              Hall of Fame
            </button>
          </div>
          {nameBlock}
          {stage}
          <div className="ptour__spotdock">
            <section className="ptour__spotcard ptour__spotglass">{countdown}</section>
            {p.phase === 'preparing' && p.stage && <PotCard stage={p.stage} field={null} weather={p.weather} />}
            {buttons}
          </div>
        </section>
      </>
    )
  }

  return (
    <section className="ptour__spot">
      <div className="ptour__spotleft">
        {nameBlock}
        {stage}
      </div>
      <div className="ptour__spotright">
        <section className="ptour__card ptour__spotcard">{countdown}</section>
        {steps.length > 0 && (
          <section className="ptour__card ptour__spotcard">
            <span className="ptour__kick">The next tournament</span>
            <div className="ptour__sched">
              {steps.map((s) => (
                <div key={s.key} className={`ptour__schedstep${s.key === nowKey ? ' is-now' : ''}`}>
                  <i />
                  <span>
                    <b>{NEXT_STEP_TEXT[s.key][0]}</b>
                    <small>{NEXT_STEP_TEXT[s.key][1]}</small>
                  </span>
                  <em className="mono">{stepTime(s, p.now)}</em>
                </div>
              ))}
            </div>
          </section>
        )}
        {p.phase === 'preparing' && p.stage && <PotCard stage={p.stage} field={null} weather={p.weather} />}
        <span className="ptour__spotgap" />
        <button type="button" className="ptour__card ptour__spothof" onClick={p.onHof}>
          <img src={TROPHY} alt="" className="ptour__spotcup" />
          <span>
            <span className="ptour__kick ptour__kick--gold">Hall of Fame</span>
            <b>Every tournament's top four</b>
            <span className="ptour__faces">
              {hofFaces(p.hof).map((r) => (
                <PlayerAvatar key={r.index} id={r.avatar} name={r.gamertag} className="ptour__face" size={26} />
              ))}
              <span>{hofCount(p.hof)}</span>
            </span>
          </span>
          <span className="btn btn--sm">Open ›</span>
        </button>
        {buttons}
      </div>
    </section>
  )
}

/** "3 tournaments so far", or what happens when there are none yet. */
function hofCount(rows: TournamentHof[]): string {
  const n = new Set(rows.map((r) => r.tournament_name)).size
  return n ? `${formatNumber(n)} tournament${n === 1 ? '' : 's'} so far` : 'The first top four is written after a final'
}

/** The newest tournament's four, for the Hall of Fame card. */
function hofFaces(rows: TournamentHof[]): TournamentHof[] {
  const newest = [...rows].sort((a, b) => chainTime(b.tournament_date) - chainTime(a.tournament_date))[0]
  if (!newest) return []
  return rows
    .filter((r) => r.tournament_name === newest.tournament_name)
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
}

/* ---------- signup on a desktop, not entered: the line-up stage ---------- */

/** The same spread every render, so particles do not jump about when the screen redraws. */
function spread(n: number, seed: number): number[] {
  const out: number[] = []
  let x = seed
  for (let i = 0; i < n; i++) {
    x = (x * 9301 + 49297) % 233280
    out.push(x / 233280)
  }
  return out
}

/**
 * A fighter's element, as a hearth on its pedestal.
 *
 * A soft glow in the element's colour breathes under the feet (drawn by the
 * stylesheet, behind the art) and a few specks rise slowly from it: embers,
 * motes, pollen, facets, glints or dust. CSS only, moved by transform and
 * opacity, and gone for anyone who asks for less motion.
 */
function ElementFx({ element, seed }: { element: string; seed: number }) {
  if (!['fire', 'air', 'nature', 'gem', 'metal', 'neutral'].includes(element)) return null
  const r = spread(16, seed + 7)
  const at = (i: number, a: number, b: number) => (a + r[i % r.length] * (b - a)).toFixed(2)
  return (
    <span className={`ptour__fx ptour__fx--${element}`} aria-hidden="true">
      {Array.from({ length: 4 }, (_, i) => (
        <i
          key={i}
          style={
            {
              '--x': `${at(i, 22, 78)}%`,
              '--dx': `${at(i + 4, -22, 22)}px`,
              '--dur': `${at(i + 8, 8, 11)}s`,
              '--del': `-${at(i + 12, 0, 11)}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  )
}


/**
 * The team about to be fielded, on a stage.
 *
 * Five pedestals across the arena, each pick standing on the next one at full
 * height with its level and a way off, and the card pair at the end of the
 * line. An empty pedestal or card opens that tab of the roster below it.
 */
function LineupStage({ team, crew, weapon, onSlot, onRemove, onClear }: {
  team: (RosterFighter | null)[]
  crew: CardTemplate | null
  weapon: CardTemplate | null
  onSlot: (tab: 'fighters' | 'crew' | 'weapon') => void
  onRemove?: (f: RosterFighter) => void
  onClear?: () => void
}) {
  const picked = team.filter(Boolean).length
  const nextAt = team.findIndex((f) => !f)
  const card = (kind: 'crew' | 'weapon', label: string, c: CardTemplate | null) =>
    c ? (
      <button type="button" className="ptour__lucard" onClick={() => onSlot(kind)}>
        <GameImg
          src={asset(`/assets/cards/${c.template_id}.webp`)}
          fallback={[ipfsImage(c.img), asset('/assets/default-card.png')].filter((x): x is string => !!x)}
          alt=""
        />
        <span>
          <small>{label}</small>
          <b>{c.name}</b>
        </span>
      </button>
    ) : (
      <button type="button" className="ptour__luslot ptour__luslot--card" onClick={() => onSlot(kind)}>
        <i>+</i>
        <small>{label}</small>
      </button>
    )
  return (
    <section className="ptour__lineup">
      <div className="ptour__lutop">
        <span className="ptour__kick ptour__kick--gold">Your team · {picked} of 5</span>
        {picked > 0 && onClear && (
          <button type="button" className="ptour__pill" onClick={onClear}>
            Clear team
          </button>
        )}
      </div>
      <div className="ptour__lurow">
        {team.map((f, i) => (
          <div
            key={i}
            className={`ptour__ped${f ? ' is-full' : i === nextAt ? ' is-next' : ''}`}
            data-el={f?.element || undefined}
          >
            {f ? (
              <div className="ptour__pedfig">
                <span className="ptour__pedlv mono">L{f.stats?.level ?? 1}</span>
                {onRemove && (
                  <button type="button" className="ptour__pedx" aria-label="Take off the team" onClick={() => onRemove(f)}>
                    ×
                  </button>
                )}
                <GameImg src={fighterArt(f)} fallback={fighterArtFallback()} alt={f.classname} />
                <ElementFx element={f.element} seed={f.fighter_id} />
              </div>
            ) : (
              <button type="button" className="ptour__luslot" onClick={() => onSlot('fighters')}>
                <i>+</i>
                <small>Fighter {i + 1}</small>
              </button>
            )}
            <span className="ptour__pedglow" />
            <b className="ptour__pedname">
              {f?.element && (
                <img className="ptour__pedel" src={elementIcon(f.element)} alt={f.element} title={f.element} />
              )}
              {f ? f.classname : ' '}
            </b>
          </div>
        ))}
        <div className="ptour__lucards">
          {card('crew', 'Crew card', crew)}
          {card('weapon', 'Weapon', weapon)}
        </div>
      </div>
    </section>
  )
}

/**
 * The two card designs an entry went in with, named.
 *
 * The signup row keeps only the template ids; the name and the artwork come
 * from the schema catalogues, which every player shares and which cache hard.
 */
function useEntryCards(crewId?: number, armsId?: number) {
  const [cards, setCards] = useState<{ crew: CardTemplate | null; weapon: CardTemplate | null }>({ crew: null, weapon: null })
  useEffect(() => {
    if (!crewId && !armsId) return
    let live = true
    Promise.all([fetchSchemaTemplates('crew.worlds'), fetchSchemaTemplates('arms.worlds')])
      .then(([crew, arms]) => {
        if (live) setCards({ crew: (crewId && crew.get(crewId)) || null, weapon: (armsId && arms.get(armsId)) || null })
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [crewId, armsId])
  return cards
}

/** The same five pedestals, for a team already entered: nothing on it can be changed. */
function EnteredStage({ faces, crewId, armsId }: { faces: CrewFace[]; crewId?: number; armsId?: number }) {
  const { crew, weapon } = useEntryCards(crewId, armsId)
  const card = (label: string, id: number | undefined, c: CardTemplate | null) =>
    id ? (
      <div className="ptour__lucard">
        <GameImg
          src={asset(`/assets/cards/${id}.webp`)}
          fallback={[ipfsImage(c?.img), asset('/assets/default-card.png')].filter((x): x is string => !!x)}
          alt=""
        />
        <span>
          <small>{label}</small>
          <b>{c?.name ?? ' '}</b>
        </span>
      </div>
    ) : null
  return (
    <section className="ptour__lineup ptour__lineup--in">
      <div className="ptour__lutop">
        <span className="ptour__kick ptour__kick--teal">Your team · entered</span>
        <small className="ptour__luhint">Held until the tournament is done</small>
      </div>
      <div className="ptour__lurow">
        {Array.from({ length: 5 }, (_, i) => faces[i] ?? null).map((f, i) => (
          <div key={i} className={`ptour__ped${f ? ' is-full' : ''}`} data-el={f?.element || undefined}>
            {f ? (
              <div className="ptour__pedfig">
                <GameImg src={fighterArt(f)} fallback={fighterArtFallback()} alt={f.classname} />
                <ElementFx element={f.element} seed={i * 97 + f.classname.length * 13 + f.racename.length} />
              </div>
            ) : (
              <div className="ptour__pedfig" />
            )}
            <span className="ptour__pedglow" />
            <b className="ptour__pedname">
              {f?.element && (
                <img className="ptour__pedel" src={elementIcon(f.element)} alt={f.element} title={f.element} />
              )}
              {f ? f.classname : ' '}
            </b>
          </div>
        ))}
        <div className="ptour__lucards">
          {card('Crew card', crewId, crew)}
          {card('Weapon', armsId, weapon)}
        </div>
      </div>
    </section>
  )
}

function SignupClock({ closes, now }: { closes: number; now: number }) {
  return (
    <section className="ptour__card ptour__spotcard">
      <div className="ptour__spotclock">
        <div className="ptour__board">
          <small>Signup closes in</small>
          <b className="mono">{Number.isFinite(closes) ? boardClock(closes - now) : '—'}</b>
          {Number.isFinite(closes) && <span>{dayTime(closes)}</span>}
        </div>
      </div>
    </section>
  )
}

/**
 * Signup on a desktop, entered: the team on its stage as it went in, where
 * it stands in the field so far, and the way back out.
 */
function DeskEntered(
  p: PhoneTournamentProps & { board: Board; onHof: () => void; onWithdraw: () => void; closes: number; passesNow: number },
) {
  const mine = p.mine!
  const seed = p.field.findIndex((s) => s.wallet === mine.wallet) + 1
  return (
    <>
      <Head
        sub={`You're in · signup closes ${Number.isFinite(p.closes) ? when(p.closes, p.now) : 'soon'}`}
        chip={<HofChip onClick={p.onHof} />}
      />
      <Strip items={preDrawItems(p.timeline, p.now)} focus={0} />
      <Cols
        items={[
          [<EnteredStage faces={crewFaces(mine)} crewId={mine.crew_template_id} armsId={mine.arms_template_id} />, 'main'],
          [
            <section className="ptour__card ptour__card--teal ptour__inrow">
              <div className="ptour__status">
                <PlayerAvatar id={mine.avatar} name={mine.playertag} className="ptour__statusav ptour__statusav--me" size={56} />
                <div>
                  <h2 className="ptour__state is-in">You're in</h2>
                  <p className="ptour__sub">
                    Entered {when(chainTime(mine.signup_timestamp), p.now)} · fights start{' '}
                    {when(p.timeline.find((s) => s.name === 'battle')?.startMs ?? NaN, p.now)}
                  </p>
                </div>
              </div>
              <div className="ptour__stats">
                <div>
                  <small>Score</small>
                  <b className="mono">{formatNumber(mine.score)}</b>
                </div>
                <div>
                  <small>Seed now</small>
                  <b className="mono">
                    {seed} / {p.field.length}
                  </b>
                </div>
                <div>
                  <small>Free pass</small>
                  <b className={seed <= p.passesNow ? 'is-gold' : ''}>
                    {p.passesNow > 0 ? (seed <= p.passesNow ? 'For now' : 'Not now') : 'None'}
                  </b>
                </div>
              </div>
              <p className="ptour__fine">
                {p.passesNow > 0
                  ? `Right now the top ${p.passesNow} skip the opening round, which counts as winning it. Seeds are fixed when signup closes.`
                  : 'Right now the field is a power of two, so nobody skips the opening round.'}
              </p>
              <button type="button" className="btn btn--sm ptour__btnred ptour__withdraw" onClick={p.onWithdraw}>
                Withdraw
              </button>
            </section>,
            'main',
          ],
          [<SignupClock closes={p.closes} now={p.now} />, 'side'],
          [<PotCard stage={p.stage} field={p.field} />, 'side'],
          [<Conditions weather={p.weather} />, 'side'],
          [<Entrants field={p.field} wallet={p.wallet} />, 'side'],
        ]}
      />
    </>
  )
}

function DeskLineup(
  p: PhoneTournamentProps & { board: Board; onHof: () => void; closes: number; passesNow: number },
) {
  const pickerAt = useRef<HTMLDivElement>(null)
  const open = (tab: 'fighters' | 'crew' | 'weapon') => {
    p.onPick(tab)
    pickerAt.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const picked = p.team.filter(Boolean).length
  /* Where this team would seed, among those already in. */
  const seed = p.field.filter((s) => s.score >= p.score).length + 1
  const you = {
    wallet: p.wallet,
    playertag: p.me?.tag || 'You',
    avatar: p.me?.avatar ?? 0,
    score: p.score,
  }
  return (
    <>
      <Head
        sub={`Build your team · signup closes ${Number.isFinite(p.closes) ? when(p.closes, p.now) : 'soon'}`}
        chip={<HofChip onClick={p.onHof} />}
      />
      {/* The whole tournament ahead, as on every other screen of it. */}
      <Strip items={preDrawItems(p.timeline, p.now)} focus={0} />
      <Cols
        items={[
          [
            <LineupStage
              team={p.team}
              crew={p.crew}
              weapon={p.weapon}
              onSlot={open}
              onRemove={p.onRemove}
              onClear={p.onClearTeam}
            />,
            'main',
          ],
          [<div ref={pickerAt} className="ptour__lupicker">{p.picker}</div>, 'main'],
          [
            <SignupClock closes={p.closes} now={p.now} />,
            'side',
          ],
          [<PotCard stage={p.stage} field={null} />, 'side'],
          [<Conditions weather={p.weather} />, 'side'],
          [<Entrants field={p.field} wallet={p.wallet} you={picked > 0 ? { ...you, seed } : { ...you, seed: 0 }} />, 'side'],
          [
            <div className="ptour__dock ptour__dock--side">
              <button
                type="button"
                className="btn btn--gold"
                disabled={!p.block.ready || p.busy || !p.canSign}
                onClick={p.onEnter}
              >
                {p.busy ? <span className="spinner" /> : <img src={ENERGY} alt="" />}
                Enter · {formatNumber(p.energyCost)} energy
              </button>
              <small className={p.block.ready ? 'is-ok' : 'is-short'}>
                {p.block.ready
                  ? `Team score ${formatNumber(p.score)} · you would seed ${seed} of ${p.field.length + 1}`
                  : p.block.reason}
              </small>
            </div>,
            'side',
          ],
        ]}
      />
    </>
  )
}

/* ---------- signup ---------- */

function Signup(
  p: PhoneTournamentProps & { board: Board; onHof: () => void; onWithdraw: () => void },
) {
  const signupStep = p.timeline.find((s) => s.name === 'signup')
  const closes = signupStep?.endMs ?? NaN
  const items = preDrawItems(p.timeline, p.now)
  const count = p.field.length
  /* Seeds that would skip the opening round if signup closed now. */
  const passesNow = bracketOf(Math.max(2, count + (p.mine ? 0 : 1))).freePasses
  const seedIfEntered = p.mine
    ? p.field.findIndex((s) => s.wallet === p.mine!.wallet) + 1
    : p.field.filter((s) => s.score >= p.score).length + 1
  const desk = useContext(Desk)
  if (desk && !p.mine) return <DeskLineup {...p} closes={closes} passesNow={passesNow} />
  if (desk) return <DeskEntered {...p} closes={closes} passesNow={passesNow} />

  return (
    <>
      <Head sub={Number.isFinite(closes) ? `Signup closes ${when(closes, p.now)}` : 'Signup open'} chip={<HofChip onClick={p.onHof} />} />
      <Strip items={items} focus={0} />

      <Cols
        items={[
          [
      p.mine && (
        <section className="ptour__card ptour__card--teal">
          <div className="ptour__status">
            <PlayerAvatar id={p.mine.avatar} name={p.mine.playertag} className="ptour__statusav ptour__statusav--me" size={56} />
            <div>
              <h2 className="ptour__state is-in">You're in</h2>
              <p className="ptour__sub">
                Entered {when(chainTime(p.mine.signup_timestamp), p.now)} · fights start{' '}
                {when(p.timeline.find((s) => s.name === 'battle')?.startMs ?? NaN, p.now)}
              </p>
            </div>
          </div>
          <TeamSquares faces={crewFaces(p.mine)} />
          <div className="ptour__stats">
            <div>
              <small>Score</small>
              <b className="mono">{formatNumber(p.mine.score)}</b>
            </div>
            <div>
              <small>Seed now</small>
              <b className="mono">
                {seedIfEntered} / {count}
              </b>
            </div>
            <div>
              <small>Free pass</small>
              <b className={seedIfEntered <= passesNow ? 'is-gold' : ''}>
                {passesNow > 0 ? (seedIfEntered <= passesNow ? 'For now' : 'Not now') : 'None'}
              </b>
            </div>
          </div>
          <p className="ptour__fine">
            {passesNow > 0
              ? `Right now the top ${passesNow} skip the opening round, which counts as winning it. Seeds are fixed when signup closes.`
              : 'Right now the field is a power of two, so nobody skips the opening round.'}
          </p>
          <button type="button" className="btn btn--sm ptour__btnred ptour__withdraw" onClick={p.onWithdraw}>
            Withdraw
          </button>
        </section>
      ),
            'main',
          ],
          [<PotCard stage={p.stage} field={p.field} />, 'side'],
          [<Conditions weather={p.weather} />, 'side'],
          [
      !p.mine && (
        <>
          <section className="ptour__card">
            <div className="ptour__cardhead">
              <span className="ptour__kick">Your team</span>
              <button type="button" className="ptour__link" onClick={() => p.onPick('fighters')}>
                Change
              </button>
            </div>
            <TeamSquares
              faces={p.team.map((f) => (f ? { classname: f.classname, racename: f.racename, level: f.stats?.level } : null))}
              crew={p.crew}
              weapon={p.weapon}
              onSlot={p.onPick}
            />
            <div className="ptour__stats">
              <div>
                <small>Score</small>
                <b className="mono">{formatNumber(p.score)}</b>
              </div>
              <div>
                <small>Seed now</small>
                <b className="mono">
                  {seedIfEntered} / {count + 1}
                </b>
              </div>
              <div>
                <small>Free pass</small>
                <b className="is-gold">{passesNow > 0 ? `Top ${passesNow}` : 'None'}</b>
              </div>
            </div>
            <p className="ptour__fine">
              Seeding is by score: a point a fighter level, ten an ascension. Entering holds your five
              fighters until the tournament is done.
            </p>
          </section>

          <div className="ptour__dock">
            <button
              type="button"
              className="btn btn--gold"
              disabled={!p.block.ready || p.busy || !p.canSign}
              onClick={p.onEnter}
            >
              {p.busy ? <span className="spinner" /> : <img src={ENERGY} alt="" />}
              Enter · {formatNumber(p.energyCost)} energy
            </button>
            <small className={p.block.ready ? '' : 'is-short'}>
              {p.block.ready ? `Team score ${formatNumber(p.score)}` : p.block.reason}
            </small>
          </div>

        </>
      ),
            'main',
          ],
          [desk && <Entrants field={p.field} wallet={p.wallet} />, 'side'],
        ]}
      />
    </>
  )
}

/** Before the draw: signup, the draw, the fights, the results. */
function preDrawItems(timeline: TimelineStep[], now: number): StripItem[] {
  const find = (n: string) => timeline.find((s) => s.name === n)
  const signup = find('signup')
  const draw = find('close_signup')
  const battle = find('battle')
  const result = find('hall_of_fame') ?? find('reward_payout')
  const open = signup?.state === 'running'
  return [
    {
      key: 'signup',
      label: 'Signup',
      sub: open
        ? (signup?.endMs ?? NaN) > now
          ? `${inText((signup?.endMs ?? NaN) - now)} left`
          : 'closing'
        : when(signup?.startMs ?? NaN, now),
      state: open ? 'now' : signup?.state === 'done' ? 'done' : 'next',
    },
    { key: 'draw', label: 'Draw', sub: when(draw?.startMs ?? NaN, now), state: 'next' },
    { key: 'fights', label: 'Fights', sub: when(battle?.startMs ?? NaN, now), state: 'next' },
    { key: 'results', label: 'Results', sub: when(result?.startMs ?? battle?.endMs ?? NaN, now), state: 'next' },
  ]
}

/* ---------- the draw ---------- */

function Draw(p: PhoneTournamentProps & { board: Board; onPrizes: () => void }) {
  const { board } = p
  const items = drawnItems(board, p.history, p.phase, p.now)
  const opening = p.history[0] ?? []
  const drawing = board.drawing(0)
  const myFight = opening.find((m) => isIn(m, p.wallet))
  const myPass = board.passes.some((e) => e.wallet === p.wallet)
  const sizes = board.sizes
  const drawnCount = opening.length

  return (
    <>
      <Head
        sub={`${formatNumber(board.players)} players · ${board.rounds} rounds`}
        chip={<PrizesChip onClick={p.onPrizes} />}
      />
      <Strip items={items} focus={1} />

      <Cols
        items={[
          [
      drawing && (
        <section className="ptour__card">
          <div className="ptour__cardhead">
            <span className="ptour__kick ptour__kick--cyan">The draw is being made</span>
            <span className="ptour__tag ptour__tag--slot mono">
              {drawnCount} / {sizes[0] ?? 0}
            </span>
          </div>
          <p className="ptour__sub">
            Signup is closed and the seeds are set. The {board.name(0).toLowerCase()}'s matches are
            being drawn.
          </p>
        </section>
      ),
            'main',
          ],
          [
      p.mine && (myFight || myPass) && (
        <section className="ptour__card ptour__card--teal">
          <div className="ptour__cardhead">
            <span className="ptour__kick ptour__kick--teal">Your draw</span>
            {myFight && (
              <span className="ptour__tag ptour__tag--next">
                {fightName(0, board.rounds, board.opening)} {myFight.index + 1} ·{' '}
                {when(chainTime(myFight.play_time), p.now)}
              </span>
            )}
          </div>
          {myFight ? (
            <>
              <VsCard
                a={sideOf(myFight, myFight.wallet_player1 === p.wallet ? 1 : 2)}
                b={myFight.wallet_player2 ? sideOf(myFight, myFight.wallet_player1 === p.wallet ? 2 : 1) : null}
              />
              <p className="ptour__fine ptour__center">
                Win and you go through to the {board.name(1).toLowerCase()}.
              </p>
            </>
          ) : (
            <p className="ptour__sub">
              <b>Free pass.</b> Your seed puts you straight into the {board.name(1).toLowerCase()}. It counts
              as winning the {board.name(0).toLowerCase()}: {PASS_POINTS} point and the same prizes.
            </p>
          )}
        </section>
      ),
            'main',
          ],
          [
      p.mine && !myFight && !myPass && drawing && (
        <section className="ptour__card ptour__card--teal">
          <span className="ptour__kick ptour__kick--teal">Your draw</span>
          <p className="ptour__sub">Not drawn yet — your opponent and your slot appear here.</p>
        </section>
      ),
            'main',
          ],
          [
      <PrizeCard board={board} wallet={p.wallet} trial={p.legend.get(p.wallet) === false} onPrizes={p.onPrizes} />,
            'side',
          ],
          [
      <>
      <div className="ptour__rhead">
        <b>{board.name(0)}</b>
        <small>
          {sizes[0] ?? 0} fight{(sizes[0] ?? 0) === 1 ? '' : 's'}
          {board.opening ? ` · the top ${board.passes.length || freePassCount(p.stage, board.players)} skip it` : ''}
        </small>
      </div>
      <RoundList
        board={board}
        round={0}
        rows={opening}
        wallet={p.wallet}
        now={p.now}
        mineOnly={false}
        current
        locked
        onWatch={() => {}}
      />
      {board.passes.length > 0 && (
        <div className="ptour__byes">
          <span className="ptour__faces">
            {board.passes.slice(0, 6).map((e) => (
              <PlayerAvatar key={e.wallet} id={e.avatar} name={e.tag} className="ptour__face" size={26} />
            ))}
          </span>
          <span>
            Through on seed · <b>+{PASS_POINTS} point{PASS_POINTS === 1 ? '' : 's'}</b> each
          </span>
        </div>
      )}
      <div className="ptour__rhead">
        <b>After that</b>
        <small>each round is drawn when the one before ends</small>
      </div>
      <LaterRounds board={board} from={1} now={p.now} onSelect={() => {}} />
      </>,
            'main',
          ],
        ]}
      />
    </>
  )
}

/* ---------- fighting ---------- */

function StatusCard({ board, mine, wallet, history, now, onSeeFights }: {
  board: Board
  mine: TournamentSignup | undefined
  wallet: string
  history: TournamentMatchup[][]
  now: number
  onSeeFights?: () => void
}) {
  const run = board.runs.get(wallet)
  if (!run && !mine) return null
  const points = run?.points ?? Number(mine?.reward_points ?? 0)
  const rank = board.rankOf(wallet)
  const out = run?.outIn ?? null
  const round = board.current
  const rows = history[round] ?? []
  const next = rows.find((m) => isIn(m, wallet) && !winnerSide(m))
  const wonThis = rows.some((m) => isIn(m, wallet) && winnerSide(m) && sideOf(m, winnerSide(m) as 1 | 2).wallet === wallet)
  const avatar = mine?.avatar ?? run?.avatar ?? 0
  const tag = mine?.playertag ?? run?.tag ?? ''

  if (out !== null) {
    return (
      <section className="ptour__card ptour__card--out">
        <div className="ptour__status">
          <PlayerAvatar id={avatar} name={tag} className="ptour__statusav" size={56} />
          <div>
            <h2 className="ptour__state is-out">You're out</h2>
            <p className="ptour__sub">
              Beaten by <b>{run?.lostTo?.tag || run?.lostTo?.wallet}</b> in the {board.name(out).toLowerCase()}
            </p>
          </div>
        </div>
        <div className="ptour__stats">
          <div>
            <small>Points</small>
            <b className="mono">{points}</b>
          </div>
          <div>
            <small>Place now</small>
            <b className="mono">{rank ? board.placeOf(wallet) : '—'}</b>
          </div>
          {/* What this place pays: the WAX when it pays any, and the TLM either way. */}
          <div className="ptour__rewards">
            <small>Rewards</small>
            {waxFor(board.prizes, rank) > 0 && (
              <b className="mono">
                <img src={WAX_ICON} alt="" />
                {wax(waxFor(board.prizes, rank))}
              </b>
            )}
            <b className="mono">
              <img src={TLM_ICON} alt="" />
              {tlm(tlmFor(board.prizes, points))}
            </b>
          </div>
        </div>
      </section>
    )
  }

  const nextAt = next ? chainTime(next.play_time) : NaN
  const foe = next ? sideOf(next, next.wallet_player1 === wallet ? 2 : 1) : null
  return (
    <section className="ptour__card ptour__card--teal">
      <div className="ptour__status">
        <PlayerAvatar id={avatar} name={tag} className="ptour__statusav ptour__statusav--me" size={56} />
        <div>
          <h2 className="ptour__state is-in">You're still in</h2>
          <p className="ptour__sub">
            <b>{points}</b> point{points === 1 ? '' : 's'} · {rank ? `${board.placeOf(wallet)} right now` : 'unranked'}
            {' · '}
            {wax(waxFor(board.prizes, rank))} WAX
          </p>
        </div>
      </div>
      {next ? (
        <button type="button" className="ptour__next" onClick={onSeeFights}>
          <span>
            {fightName(round, board.rounds, board.opening)} vs <b>{foe?.tag || 'being drawn'}</b> · {when(nextAt, now)}
          </span>
          <em className="mono">{nextAt > now ? `in ${inText(nextAt - now)}` : 'due now'}</em>
        </button>
      ) : (
        <div className="ptour__next">
          <span>
            {wonThis || board.drawing(round)
              ? round + (wonThis ? 1 : 0) < board.rounds
                ? `Through to the ${board.name(round + (wonThis ? 1 : 0)).toLowerCase()} — drawn when this round ends`
                : 'Through'
              : `In the ${board.name(round).toLowerCase()} — being drawn`}
          </span>
        </div>
      )}
    </section>
  )
}

function LiveCard({ board, round, rows, now, onWatch }: {
  board: Board
  round: number
  rows: TournamentMatchup[]
  now: number
  onWatch: (m: TournamentMatchup) => void
}) {
  const live = liveFight(rows, now)
  const upcoming = [...rows]
    .sort((a, b) => a.index - b.index)
    .find((m) => !winnerSide(m) && m.wallet_player2 && chainTime(m.play_time) > now)
  const m = live ?? upcoming
  if (!m) {
    if (!board.drawing(round)) return null
    return (
      <section className="ptour__card">
        <span className="ptour__kick ptour__kick--cyan">{board.name(round)} · being drawn</span>
        <p className="ptour__sub">
          This round is drawn from whoever is left once the last one ends. The pairings appear here
          as the chain writes them; the first fight is at{' '}
          <b>{when(board.slots[round]?.[0] ?? NaN, now)}</b>.
        </p>
      </section>
    )
  }
  const at = chainTime(m.play_time)
  return (
    <section className="ptour__live">
      <span className="ptour__kick ptour__kick--gold">
        {live ? <i className="ptour__livedot" /> : null}
        {live ? 'On now' : `Next · in ${inText(at - now)}`} · {fightName(round, board.rounds, board.opening)}{' '}
        {board.sizes[round] > 1 ? m.index + 1 : ''}
      </span>
      <VsCard a={sideOf(m, 1)} b={sideOf(m, 2)} />
      <button type="button" className="btn btn--gold" onClick={() => onWatch(m)}>
        <span className="ptour__playicon" />
        {live ? 'Watch' : `Starts ${when(at, now)}`}
      </button>
    </section>
  )
}

/** Your run, top to bottom: the pass, each fight, and what is still to come. */
function MyRun({ board, wallet, history, now, onWatch }: {
  board: Board
  wallet: string
  history: TournamentMatchup[][]
  now: number
  onWatch: (m: TournamentMatchup, round: number) => void
}) {
  const run = board.runs.get(wallet)
  if (!run) return <p className="ptour__note">You are not in this tournament.</p>
  const legs: ReactNode[] = []
  if (run.pass) {
    legs.push(
      <Leg key="pass" kind="pass" mark="★" head={`${board.name(0)}`} verdict="Free pass">
        <span>
          Through on seed<small>+{PASS_POINTS} point{PASS_POINTS === 1 ? '' : 's'}</small>
        </span>
      </Leg>,
    )
  }
  let points = run.pass ? PASS_POINTS : 0
  let stillIn = true
  for (let r = 0; r < board.rounds; r++) {
    const m = (history[r] ?? []).find((x) => isIn(x, wallet))
    if (!m) continue
    const w = winnerSide(m)
    const meSide = m.wallet_player1 === wallet ? 1 : 2
    const foe = m.wallet_player2 ? sideOf(m, meSide === 1 ? 2 : 1) : null
    const at = chainTime(m.play_time)
    if (w) {
      const won = w === meSide
      if (won) points += winPoints(r)
      legs.push(
        <Leg
          key={r}
          kind={won ? 'won' : 'lost'}
          mark={won ? '✓' : '✕'}
          head={`${fightName(r, board.rounds, board.opening)} · ${when(at, now)}`}
          verdict={won ? 'Knocked out' : 'Beaten by'}
        >
          {foe && <PlayerAvatar id={foe.avatar} name={foe.tag} className="ptour__sideav" size={28} />}
          <span>
            <b>{foe?.tag || foe?.wallet}</b>
            <small>{won ? `${points} point${points === 1 ? '' : 's'} after it` : 'Your tournament ended here'}</small>
          </span>
          <button type="button" className="ptour__play" onClick={() => onWatch(m, r)} aria-label="Watch" />
        </Leg>,
      )
      if (!won) {
        stillIn = false
        break
      }
    } else {
      const ahead = winsAhead(points, r, board.rounds)[0]
      legs.push(
        <Leg key={r} kind="next" mark={String(r + 1)} head={`${fightName(r, board.rounds, board.opening)} · ${when(at, now)}`} verdict={at > now ? `in ${inText(at - now)}` : 'due now'}>
          {foe && <PlayerAvatar id={foe.avatar} name={foe.tag} className="ptour__sideav" size={28} />}
          <span>
            <b>{foe?.tag || 'Being drawn'}</b>
            <small>A win makes {ahead?.points ?? points} points</small>
          </span>
          {Number.isFinite(at) && at <= now ? (
            <button type="button" className="ptour__play" onClick={() => onWatch(m, r)} aria-label="Watch" />
          ) : (
            <span className="ptour__play is-off" aria-hidden="true" />
          )}
        </Leg>,
      )
      stillIn = false
      /* What would follow it. */
      winsAhead(ahead?.points ?? points, r + 1, board.rounds).forEach((s) =>
        legs.push(
          <Leg key={`if-${s.round}`} kind="if" mark={String(s.round + 1)} head={`${fightName(s.round, board.rounds, board.opening)} · ${when(board.slots[s.round]?.[0] ?? NaN, now)}`} verdict="if you win">
            <span>
              {s.round === board.rounds - 1 ? "The champion's fight" : 'Drawn after the round before'}
              <small>A win makes {s.points} points</small>
            </span>
          </Leg>,
        ),
      )
      break
    }
  }
  if (stillIn && run.outIn === null && board.current < board.rounds) {
    winsAhead(points, board.current, board.rounds).forEach((s) =>
      legs.push(
        <Leg key={`if-${s.round}`} kind="if" mark={String(s.round + 1)} head={`${fightName(s.round, board.rounds, board.opening)} · ${when(board.slots[s.round]?.[0] ?? NaN, now)}`} verdict={s.round === board.current ? 'being drawn' : 'if you win'}>
          <span>
            {s.round === board.current ? 'Your opponent is being drawn' : 'Drawn after the round before'}
            <small>A win makes {s.points} points</small>
          </span>
        </Leg>,
      ),
    )
  }
  return <div className="ptour__list ptour__run">{legs}</div>
}

function Leg({ kind, mark, head, verdict, children }: {
  kind: 'pass' | 'won' | 'lost' | 'next' | 'if'
  mark: string
  head: string
  verdict: string
  children: ReactNode
}) {
  return (
    <div className={`ptour__leg is-${kind}`}>
      <span className="ptour__node">{mark}</span>
      <div className="ptour__legbody">
        <div className="ptour__leghead">
          <b>{head}</b>
          <span className={`ptour__verdict is-${kind}`}>{verdict}</span>
        </div>
        <div className="ptour__legline">{children}</div>
      </div>
    </div>
  )
}

function Fighting(p: PhoneTournamentProps & {
  board: Board
  onPrizes: () => void
  onWatch: (m: TournamentMatchup, round: number) => void
}) {
  const { board } = p
  const [picked, setPicked] = useState<number | null>(null)
  const [mineOnly, setMineOnly] = useState(false)
  const round = Math.min(picked ?? board.current, Math.max(0, board.rounds - 1))
  const items = drawnItems(board, p.history, p.phase, p.now)
  const focus = items.findIndex((i) => i.round === round)
  const entered = !!p.mine || board.runs.has(p.wallet)
  const myCount = p.history.flat().filter((m) => isIn(m, p.wallet)).length + (board.runs.get(p.wallet)?.pass ? 1 : 0)
  const current = round === board.current
  const desk = useContext(Desk)

  return (
    <>
      <Head sub={`${board.name(board.current)} · ${formatNumber(board.players)} players`} chip={<PrizesChip onClick={p.onPrizes} />} />
      <Strip items={items} focus={focus} selected={round} onSelect={(r) => { setPicked(r); setMineOnly(false) }} />

      <Cols
        items={[
          [
      entered && (
        <StatusCard
          board={board}
          mine={p.mine}
          wallet={p.wallet}
          history={p.history}
          now={p.now}
          onSeeFights={() => setMineOnly(true)}
        />
      ),
            'side',
          ],
          [
      current && !mineOnly && (
        <LiveCard board={board} round={board.current} rows={p.history[board.current] ?? []} now={p.now} onWatch={(m) => p.onWatch(m, board.current)} />
      ),
            'main',
          ],
          [desk && <PrizeCard board={board} wallet={p.wallet} trial={p.legend.get(p.wallet) === false} onPrizes={p.onPrizes} />, 'side'],
          [desk && <Conditions weather={p.weather} />, 'side'],
          [
      <>
      {entered && (
        <div className="prew__tabs ptour__seg" role="tablist">
          <button type="button" role="tab" className="prew__tab" aria-selected={!mineOnly} onClick={() => setMineOnly(false)}>
            All fights
          </button>
          <button type="button" role="tab" className="prew__tab" aria-selected={mineOnly} onClick={() => setMineOnly(true)}>
            My fights <i className="ptour__segcount">{myCount}</i>
          </button>
        </div>
      )}

      {mineOnly ? (
        <MyRun board={board} wallet={p.wallet} history={p.history} now={p.now} onWatch={p.onWatch} />
      ) : (
        <>
          <div className="ptour__rhead">
            <b>{board.name(round)}</b>
            <small>
              {round < board.current
                ? `${board.sizes[round]} fought`
                : round === board.current
                  ? board.drawing(round)
                    ? 'being drawn'
                    : `${(p.history[round] ?? []).filter((m) => winnerSide(m)).length} of ${board.sizes[round]} fought`
                  : `drawn after the ${board.name(round - 1).toLowerCase()}`}
            </small>
          </div>
          <RoundList
            board={board}
            round={round}
            rows={round <= board.current ? (p.history[round] ?? []) : []}
            wallet={p.wallet}
            now={p.now}
            mineOnly={false}
            current={current}
            onWatch={(m) => p.onWatch(m, round)}
          />
          {round === 0 && board.passes.length > 0 && (
            <div className="ptour__byes">
              <span className="ptour__faces">
                {board.passes.slice(0, 6).map((e) => (
                  <PlayerAvatar key={e.wallet} id={e.avatar} name={e.tag} className="ptour__face" size={26} />
                ))}
              </span>
              <span>
                Through on seed · <b>+{PASS_POINTS} point{PASS_POINTS === 1 ? '' : 's'}</b> each
              </span>
            </div>
          )}
          {round >= board.current && round + 1 < board.rounds && (
            <>
              <div className="ptour__rhead">
                <b>Still to come</b>
                <small>pairings drawn each round</small>
              </div>
              <LaterRounds board={board} from={round + 1} now={p.now} onSelect={(r) => setPicked(r)} />
            </>
          )}
        </>
      )}
      </>,
            'main',
          ],
        ]}
      />
    </>
  )
}

/* ---------- results ---------- */

function Results(p: PhoneTournamentProps & {
  board: Board
  onPrizes: () => void
  onHof: () => void
  onWatch: (m: TournamentMatchup, round: number) => void
}) {
  const { board } = p
  const [picked, setPicked] = useState<number | null>(null)
  /* Every fight of the tournament, on a page of its own (a phone's; a desktop has its own). */
  const [all, setAll] = useState(false)
  const desk = useContext(Desk)
  const last = board.rounds - 1
  const final = (p.history[last] ?? [])[0]
  const fw = final ? winnerSide(final) : 0
  const champion = fw ? sideOf(final!, fw as 1 | 2) : null
  const runnerUp = fw ? sideOf(final!, fw === 1 ? 2 : 1) : null
  const semis = last >= 1
    ? (p.history[last - 1] ?? [])
        .map((m) => (winnerSide(m) ? sideOf(m, winnerSide(m) === 1 ? 2 : 1) : null))
        .filter((e): e is Entrant => !!e)
    : []
  const paid = (w: string) => {
    const r = board.runs.get(w)
    const rank = board.rankOf(w)
    const cut = p.legend.get(w) === false ? 10 : 1
    return {
      rank,
      points: r?.points ?? 0,
      wax: waxFor(board.prizes, rank, cut === 10),
      tlm: tlmFor(board.prizes, r?.points ?? 0, cut === 10),
      tenth: cut === 10,
    }
  }
  const items = drawnItems(board, p.history, 'finish', p.now)
  const round = picked ?? last
  const reached = (w: string) => {
    const r = board.runs.get(w)
    if (!r) return ''
    if (r.outIn === null) return 'Champion'
    if (r.outIn === last) return 'Runner-up'
    return board.name(r.outIn)
  }
  /* A desktop tells it as a road, the player's own first. */
  if (desk)
    return (
      <RoadResults
        p={p}
        champion={champion}
        runnerUp={runnerUp}
        semis={semis}
        final={final}
        paid={paid}
        round={round}
        onRound={setPicked}
        items={items}
      />
    )
  const started = Number(p.stage?.player_count ?? 0)
  if (all) return <PhoneAllFights p={p} champion={champion} onBack={() => setAll(false)} />

  return (
    <>
      <Head sub={`Finished · ${formatNumber(started)} players`} chip={<PrizesChip onClick={p.onPrizes} />} />
      <Strip items={items} focus={items.findIndex((i) => i.round === round)} selected={round} onSelect={setPicked} />

      <Cols
        items={[
          [
            <PhoneRun
              board={board}
              history={p.history}
              wallet={p.wallet}
              champion={champion}
              runnerUp={runnerUp}
              semis={semis}
              paid={paid}
              onWatch={p.onWatch}
            />,
            'main',
          ],
          [
            <button type="button" className="btn ptour__allbtn" onClick={() => setAll(true)}>
              All fights
            </button>,
            'main',
          ],
          [
      <>
      <div className="ptour__rhead">
        <b>Everyone</b>
        <small>by points · as paid</small>
      </div>
      <div className="ptour__table">
        {board.order.map((r) => {
          const x = paid(r.wallet)
          return (
            <div key={r.wallet} className={`ptour__tr${r.wallet === p.wallet ? ' is-me' : ''}`}>
              <b className="mono">{board.levelOf(r.wallet) || x.rank}</b>
              <PlayerAvatar id={r.avatar} name={r.tag} className="ptour__sideav" size={30} />
              <span className="ptour__who">
                <span>{r.tag || r.wallet}</span>
                <small className={x.tenth ? 'is-tenth' : ''}>
                  {reached(r.wallet)} · {r.points} pt{r.points === 1 ? '' : 's'}
                  {x.tenth ? ' · no Legend, ÷10' : ''}
                </small>
              </span>
              <span className="ptour__amt mono">
                {wax(x.wax)} WAX
                <small>{tlm(x.tlm)} TLM</small>
              </span>
            </div>
          )
        })}
      </div>
      </>,
            'main',
          ],
          [
      <>
      <div className="ptour__rhead">
        <b>{board.name(round)}</b>
        <small>
          {(p.history[round] ?? []).length} fight{(p.history[round] ?? []).length === 1 ? '' : 's'} · tap the strip for another round
        </small>
      </div>
      <RoundList
        board={board}
        round={round}
        rows={p.history[round] ?? []}
        wallet={p.wallet}
        now={p.now}
        mineOnly={false}
        current={false}
        onWatch={(m) => p.onWatch(m, round)}
      />

      <button type="button" className="ptour__pill ptour__center" onClick={p.onHof}>
        <img src={TROPHY} alt="" />
        Hall of Fame
      </button>
      </>,
            'side',
          ],
        ]}
      />
    </>
  )
}

/* ---------- results on a desktop: the road to the crown ---------- */

type Fought = { kind: 'win' | 'loss'; round: number; m: TournamentMatchup; opp: Entrant }
type Stop =
  | Fought
  | { kind: 'pass'; round: number }
  | { kind: 'ahead'; round: number }

/** One player's way through the bracket: a stop a round, the rounds after their exit left ahead. */
function roadOf(wallet: string, history: TournamentMatchup[][], rounds: number, pass: boolean): Stop[] {
  let out = false
  return Array.from({ length: rounds }, (_, round): Stop => {
    if (out) return { kind: 'ahead', round }
    const m = (history[round] ?? []).find((x) => isIn(x, wallet))
    if (!m) return round === 0 && pass ? { kind: 'pass', round } : { kind: 'ahead', round }
    const mine = m.wallet_player1 === wallet ? 1 : 2
    const won = winnerSide(m) === mine
    if (!won) out = true
    return { kind: won ? 'win' : 'loss', round, m, opp: sideOf(m, mine === 1 ? 2 : 1) }
  })
}

/** A run's road across the box: a stop a round, gently waving, then the champion's crown. */
function RoadMap({ board, stops, champion, crowned, out, onStop }: {
  board: Board
  stops: Stop[]
  champion: Entrant | null
  crowned: boolean
  /** The label over the stop where the run ended. */
  out: string
  onStop: (s: Fought) => void
}) {
  const n = Math.max(1, board.rounds)
  const xAt = (i: number) => 5 + (i * 80) / n
  const yAt = (i: number) => (i % 2 ? 60 : 44)
  const crownX = 92
  const reachedAt = stops.reduce((at, s, i) => (s.kind === 'ahead' ? at : i), -1)
  const points = (to: number) =>
    [...stops.slice(0, to + 1).map((_, i) => `${xAt(i)},${yAt(i)}`), ...(to >= n ? [`${crownX},52`] : [])].join(' ')
  return (
    <div className="ptour__roadmap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={points(n)} className="ptour__roadline" />
        {reachedAt >= 0 && <polyline points={points(crowned ? n : reachedAt)} className="ptour__roadlit" />}
      </svg>
      {stops.map((s, i) => (
        <div key={i} className={`ptour__stop is-${s.kind}`} style={{ left: `${xAt(i)}%`, top: `${yAt(i)}%` }}>
          {s.kind === 'loss' && <span className="ptour__stopout">{out}</span>}
          <small>{board.name(i, true)}</small>
          {s.kind === 'win' || s.kind === 'loss' ? (
            <button
              type="button"
              className="ptour__stopring"
              title={`${board.name(s.round)} against ${s.opp.tag || s.opp.wallet}`}
              onClick={() => onStop(s)}
            >
              <PlayerAvatar id={s.opp.avatar} name={s.opp.tag} className="ptour__stopav" size={46} />
            </button>
          ) : (
            <span className="ptour__stopring">{s.kind === 'pass' ? 'PASS' : ''}</span>
          )}
          <b>{s.kind === 'win' ? 'Won' : s.kind === 'loss' ? 'Lost' : s.kind === 'pass' ? 'Free pass' : '—'}</b>
        </div>
      ))}
      {champion && (
        <div className={`ptour__roadcrown${crowned ? '' : ' is-dim'}`} style={{ left: `${crownX}%` }}>
          <span className="ptour__roadmedal">
            <img className="ptour__roadtro" src={TROPHY} alt="" />
            <PlayerAvatar id={champion.avatar} name={champion.tag} className="ptour__roadchav" size={78} />
          </span>
          <b>{champion.tag || champion.wallet}</b>
          <small>Champion</small>
        </div>
      )}
    </div>
  )
}

/** The fights of a run as cards, a free pass included, each one to watch again. */
function RoadFights({ board, stops, color, onWatch }: {
  board: Board
  stops: Stop[]
  color: string
  onWatch: (m: TournamentMatchup, round: number) => void
}) {
  return (
    <div className="ptour__roadfights" style={{ '--road': color } as React.CSSProperties}>
      {stops.map((s) =>
        s.kind === 'pass' ? (
          <div key={s.round} className="ptour__rf is-win">
            <small>{board.name(s.round)}</small>
            <div className="ptour__rfvs">
              <span className="ptour__rfpass mono">★</span>
              <span>
                <small>a top seed</small>
                <b>Free pass</b>
              </span>
              <em className="mono">+{PASS_POINTS}</em>
            </div>
          </div>
        ) : s.kind === 'win' || s.kind === 'loss' ? (
          <button key={s.round} type="button" className={`ptour__rf is-${s.kind}`} onClick={() => onWatch(s.m, s.round)}>
            <small>
              {board.name(s.round)} · {timeOf(chainTime(s.m.play_time))}
              <span className="ptour__rfplay" />
            </small>
            <div className="ptour__rfvs">
              <PlayerAvatar id={s.opp.avatar} name={s.opp.tag} className="ptour__rfav" size={38} />
              <span>
                <small>against</small>
                <b>{s.opp.tag || s.opp.wallet}</b>
              </span>
              <em>{s.kind === 'win' ? 'Won' : 'Lost'}</em>
            </div>
          </button>
        ) : null,
      )}
    </div>
  )
}

/* ---------- every fight: anyone's road, or a whole round ---------- */

type AllView = { mode: 'players' | 'rounds'; who: string }

/**
 * The whole finished tournament on a desktop, from the results.
 *
 * It opens on Rounds: every fight in one long list, the final first, a fight
 * a line, with a rail of the rounds beside it that follows the scroll. The
 * switch puts Players there instead, to pick anyone and see their road and
 * fights. The two lead into each other — a stop on a road jumps to its
 * round, a player in a fight opens their road — and every fight plays from
 * where it is listed.
 */
function AllFights({ p, champion, onBack }: {
  p: PhoneTournamentProps & { board: Board; onWatch: (m: TournamentMatchup, round: number) => void }
  champion: Entrant | null
  onBack: () => void
}) {
  const { board } = p
  const me = board.runs.get(p.wallet)
  const [view, setView] = useState<AllView>({
    mode: 'rounds',
    who: me?.wallet ?? champion?.wallet ?? board.order[0]?.wallet ?? '',
  })
  const [query, setQuery] = useState('')
  const top = useRef<HTMLDivElement>(null)
  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [])

  /* Everyone's road, worked out once: the list draws a meter from each. */
  const roads = useMemo(
    () => new Map(board.order.map((r) => [r.wallet, roadOf(r.wallet, p.history, board.rounds, r.pass)])),
    [board, p.history],
  )
  const openPlayer = (who: string) => setView((v) => ({ ...v, mode: 'players', who }))

  /*
     Rounds is one long list, the final first. The rail beside it marks the
     round in view as the page scrolls and jumps to one on a click; a stop on
     someone's road jumps there too, once the list is back on screen.
  */
  const sections = useRef<(HTMLElement | null)[]>([])
  const jumpTo = useRef<number | null>(null)
  const [inView, setInView] = useState(Math.max(0, board.rounds - 1))
  useEffect(() => {
    if (view.mode !== 'rounds') return
    if (jumpTo.current !== null) {
      sections.current[jumpTo.current]?.scrollIntoView({ block: 'start' })
      jumpTo.current = null
    }
    const spy = () => {
      let at = board.rounds - 1
      for (let r = board.rounds - 1; r >= 0; r--) {
        const el = sections.current[r]
        if (el && el.getBoundingClientRect().top <= 140) at = r
      }
      setInView(at)
    }
    spy()
    document.addEventListener('scroll', spy, { passive: true, capture: true })
    return () => document.removeEventListener('scroll', spy, { capture: true })
  }, [view.mode, board.rounds])
  const openRound = (round: number) => {
    if (view.mode === 'rounds') {
      sections.current[round]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    jumpTo.current = round
    setView((v) => ({ ...v, mode: 'rounds' }))
  }
  const longest = Array.from({ length: board.rounds }, (_, i) => board.rounds - 1 - i)

  const q = query.trim().toLowerCase()
  const people = q
    ? board.order.filter((r) => (r.tag || '').toLowerCase().includes(q) || r.wallet.includes(q))
    : board.order
  const shown = board.runs.get(view.who)
  const stops = roads.get(view.who) ?? []
  const isChamp = !!shown && shown.wallet === champion?.wallet
  const mine = roads.get(p.wallet) ?? []
  const started = Number(p.stage?.player_count ?? board.players)

  const span = (r: number) => {
    const times = (p.history[r] ?? []).map((m) => chainTime(m.play_time)).filter(Number.isFinite)
    if (!times.length) return ''
    const a = timeOf(Math.min(...times))
    const b = timeOf(Math.max(...times))
    return a === b ? a : `${a}–${b}`
  }
  const side = (m: TournamentMatchup, s: 1 | 2) => {
    const e = sideOf(m, s)
    const won = winnerSide(m) === s
    return (
      <button
        type="button"
        className={`ptour__afside${s === 2 ? ' is-right' : ''}${won ? ' is-won' : ' is-lost'}`}
        onClick={() => openPlayer(e.wallet)}
        title={`See ${e.tag || e.wallet}'s road`}
      >
        <PlayerAvatar id={e.avatar} name={e.tag} className="ptour__afav" size={28} />
        <span>
          <b>{e.tag || e.wallet}</b>
          {e.wallet === p.wallet ? ' · you' : ''}
          <small>{board.seedOf(e.wallet) ? `Seed ${board.seedOf(e.wallet)}` : ''}</small>
        </span>
      </button>
    )
  }

  return (
    <div ref={top} className="ptour__af">
      <div className="ptour__afhead">
        <button type="button" className="ptour__pill" onClick={onBack}>
          ‹ Results
        </button>
        <div>
          <h2>Every fight</h2>
          <small>
            {view.mode === 'players' ? "Anyone's road — pick a player" : 'Every fight, the final first'}
          </small>
        </div>
        <input
          className="ptour__afsearch"
          type="search"
          placeholder="Find a player…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setView((v) => ({ ...v, mode: 'players' }))
          }}
        />
      </div>

      <div className="ptour__afgrid">
        <aside className="ptour__card ptour__afleft">
          <div className="ptour__afmode" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={view.mode === 'players'}
              className={view.mode === 'players' ? 'is-on' : ''}
              onClick={() => setView((v) => ({ ...v, mode: 'players' }))}
            >
              Players
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view.mode === 'rounds'}
              className={view.mode === 'rounds' ? 'is-on' : ''}
              onClick={() => setView((v) => ({ ...v, mode: 'rounds' }))}
            >
              Rounds
            </button>
          </div>

          {view.mode === 'players' ? (
            <div className="ptour__aflist">
              {people.map((r) => (
                <button
                  key={r.wallet}
                  type="button"
                  className={`ptour__afpl${r.wallet === view.who ? ' is-sel' : ''}${r.wallet === p.wallet ? ' is-me' : ''}`}
                  onClick={() => openPlayer(r.wallet)}
                >
                  <b className="mono">{board.placeOf(r.wallet)}</b>
                  <PlayerAvatar id={r.avatar} name={r.tag} className="ptour__afav" size={30} />
                  <span>
                    {r.tag || r.wallet}
                    {r.wallet === p.wallet ? ' · you' : ''}
                    <small>
                      {r.points} pt{r.points === 1 ? '' : 's'}
                    </small>
                  </span>
                  <span
                    className="ptour__afmeter"
                    style={{
                      '--meter':
                        r.wallet === champion?.wallet ? '#ffd979' : r.wallet === p.wallet ? '#00baff' : 'var(--teal)',
                    } as React.CSSProperties}
                  >
                    {(roads.get(r.wallet) ?? []).map((s, i) => (
                      <i key={i} className={`is-${s.kind}`} />
                    ))}
                  </span>
                </button>
              ))}
              {!people.length && <p className="ptour__fine">Nobody by that name in this tournament.</p>}
            </div>
          ) : (
            <div className="ptour__aflist">
              {longest.map((r) => {
                const s = mine[r]
                const count = (p.history[r] ?? []).length
                return (
                  <button
                    key={r}
                    type="button"
                    className={`ptour__afrd${r === inView ? ' is-sel' : ''}`}
                    onClick={() => openRound(r)}
                  >
                    <span>
                      <b>{board.name(r)}</b>
                      <small>
                        {count} fight{count === 1 ? '' : 's'}
                        {span(r) ? ` · ${span(r)}` : ''}
                      </small>
                    </span>
                    {s?.kind === 'win' ? (
                      <em className="is-won">You won</em>
                    ) : s?.kind === 'loss' ? (
                      <em className="is-lost">You lost</em>
                    ) : s?.kind === 'pass' ? (
                      <em className="is-pass">Your pass</em>
                    ) : null}
                  </button>
                )
              })}
            </div>
          )}
        </aside>

        {view.mode === 'players' ? (
          <section
            className="ptour__card ptour__afright"
            style={{ '--road': isChamp ? '#ffd979' : '#00baff' } as React.CSSProperties}
          >
            {shown ? (
              <>
                <span className="ptour__kick ptour__kick--gold">Road to the crown</span>
                <h3>
                  {shown.wallet === p.wallet ? 'Your road' : `${shown.tag || shown.wallet}'s road`} ·{' '}
                  {board.placeOf(shown.wallet)} of {formatNumber(started)}
                </h3>
                <RoadMap
                  board={board}
                  stops={stops}
                  champion={champion}
                  crowned={isChamp}
                  out={shown.wallet === p.wallet ? 'You went out' : 'Out'}
                  onStop={(s) => openRound(s.round)}
                />
                <RoadFights board={board} stops={stops} color={isChamp ? '#ffd979' : '#00baff'} onWatch={p.onWatch} />
                <p className="ptour__fine ptour__center">Tap a stop on the road to see every fight of that round.</p>
              </>
            ) : (
              <p className="ptour__fine">Pick a player on the left.</p>
            )}
          </section>
        ) : (
          <div className="ptour__aflong">
            {longest.map((r) => {
              const rows = p.history[r] ?? []
              const s = mine[r]
              return (
                <section
                  key={r}
                  ref={(el) => {
                    sections.current[r] = el
                  }}
                  className="ptour__aflsec"
                >
                  <div className="ptour__aflstick">
                    <span>
                      <b>{board.name(r)}</b>
                      {s?.kind === 'win' ? (
                        <em className="is-won">You won</em>
                      ) : s?.kind === 'loss' ? (
                        <em className="is-lost">You lost</em>
                      ) : s?.kind === 'pass' ? (
                        <em className="is-pass">Your pass</em>
                      ) : null}
                    </span>
                    <small>
                      {rows.length} fight{rows.length === 1 ? '' : 's'}
                      {span(r) ? ` · ${span(r)}` : ''}
                    </small>
                  </div>
                  {rows.map((m) => (
                    <div
                      key={m.index}
                      className={`ptour__affx${isIn(m, p.wallet) ? ' is-me' : champion && isIn(m, champion.wallet) ? ' is-champ' : ''}`}
                    >
                      <small className="mono">{timeOf(chainTime(m.play_time))}</small>
                      {side(m, 1)}
                      <i>VS</i>
                      {side(m, 2)}
                      <button
                        type="button"
                        className="ptour__rfplay"
                        aria-label={`Watch ${m.gamertag_player1 || m.wallet_player1} against ${m.gamertag_player2 || m.wallet_player2}`}
                        onClick={() => p.onWatch(m, r)}
                      />
                    </div>
                  ))}
                </section>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * The finished tournament on a desktop, told as a road.
 *
 * The player's own way through the bracket comes first: a stop a round, lit
 * up to where they went out, with the champion's crown at the end of it, and
 * their fights underneath to watch again. A switch puts the champion's road
 * there instead. Their own result and the podium stay on the right whichever
 * road is shown.
 */
function RoadResults({ p, champion, runnerUp, semis, final, paid, round, onRound, items }: {
  p: PhoneTournamentProps & {
    board: Board
    onPrizes: () => void
    onHof: () => void
    onWatch: (m: TournamentMatchup, round: number) => void
  }
  champion: Entrant | null
  runnerUp: Entrant | null
  semis: Entrant[]
  final: TournamentMatchup | undefined
  paid: (w: string) => { rank: number; points: number; wax: number; tlm: number; tenth: boolean }
  round: number
  onRound: (r: number) => void
  items: StripItem[]
}) {
  const { board } = p
  const me = board.runs.get(p.wallet)
  const meChamp = !!me && champion?.wallet === p.wallet
  const [mode, setMode] = useState<'me' | 'champion'>(me && !meChamp ? 'me' : 'champion')
  /* Every fight of the tournament, on a page of its own. */
  const [all, setAll] = useState(false)
  const shown = mode === 'me' && me ? me : champion ? board.runs.get(champion.wallet) : undefined
  const gold = !shown || shown.wallet === champion?.wallet
  const road = { '--road': gold ? '#ffd979' : '#00baff' } as React.CSSProperties
  const stops = shown ? roadOf(shown.wallet, p.history, board.rounds, shown.pass) : []
  const crowned = !!shown && shown.wallet === champion?.wallet
  const mePaid = me ? paid(p.wallet) : null
  const started = Number(p.stage?.player_count ?? board.players)
  if (all) return <AllFights p={p} champion={champion} onBack={() => setAll(false)} />

  const podium: [Entrant, 'gold' | 'silver' | 'bronze', string][] = []
  if (champion) podium.push([champion, 'gold', 'Champion'])
  if (runnerUp) podium.push([runnerUp, 'silver', 'Runner-up'])
  for (const e of semis) podium.push([e, 'bronze', board.name(board.rounds - 2)])

  return (
    <>
      <Head
        sub={`Finished · ${formatNumber(started)} players · ${board.rounds} rounds`}
        chip={<PrizesChip onClick={p.onPrizes} />}
      />
      <Strip items={items} focus={items.findIndex((i) => i.round === round)} selected={round} onSelect={onRound} />
      <Cols
        items={[
          [
            <section className="ptour__road" style={road}>
              <div className="ptour__roadhead">
                <div>
                  <span className="ptour__kick ptour__kick--gold">Road to the crown</span>
                  <h3>
                    {meChamp
                      ? 'Your road to the crown'
                      : gold
                        ? `${champion?.tag || 'The champion'}'s road to the crown`
                        : 'Your road'}
                  </h3>
                </div>
                {meChamp ? (
                  <span className="ptour__roadsolo">
                    <PlayerAvatar id={me.avatar} name={me.tag} className="ptour__roadswav" size={22} />
                    Your run · Champion
                  </span>
                ) : me ? (
                  <div className="ptour__roadswitch" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'me'}
                      className={mode === 'me' ? 'is-on is-me' : ''}
                      onClick={() => setMode('me')}
                    >
                      <PlayerAvatar id={me.avatar} name={me.tag} className="ptour__roadswav" size={22} />
                      Your run
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'champion'}
                      className={mode === 'champion' ? 'is-on is-champ' : ''}
                      onClick={() => setMode('champion')}
                    >
                      <img src={TROPHY} alt="" />
                      Champion's run
                    </button>
                  </div>
                ) : null}
              </div>

              <RoadMap
                board={board}
                stops={stops}
                champion={champion}
                crowned={crowned}
                out={shown?.wallet === p.wallet ? 'You went out' : 'Out'}
                onStop={(s) => p.onWatch(s.m, s.round)}
              />
            </section>,
            'main',
          ],
          [
            <RoadFights board={board} stops={stops} color={gold ? '#ffd979' : '#00baff'} onWatch={p.onWatch} />,
            'main',
          ],
          [
            <>
              <div className="ptour__rhead">
                <b>Every fight · {board.name(round)}</b>
                <small>pick a round on the strip</small>
              </div>
              <RoundList
                board={board}
                round={round}
                rows={p.history[round] ?? []}
                wallet={p.wallet}
                now={p.now}
                mineOnly={false}
                current={false}
                onWatch={(m) => p.onWatch(m, round)}
              />
            </>,
            'main',
          ],
          [
            me && mePaid ? (
              <section className={`ptour__card ptour__roadyou${meChamp ? ' is-champ' : ''}`}>
                <span className={`ptour__kick ${meChamp ? 'ptour__kick--gold' : 'ptour__kick--cyan'}`}>
                  {meChamp ? 'You are the champion' : 'Your result'}
                </span>
                <div className="ptour__roadplace">
                  <b className="mono">{board.placeOf(p.wallet)}</b>
                  <small>
                    of {formatNumber(started)} · {mePaid.points} point{mePaid.points === 1 ? '' : 's'}
                  </small>
                </div>
                <div className="ptour__roadrew">
                  <div className={mePaid.wax > 0 ? '' : 'is-none'}>
                    <small>WAX · Top 16</small>
                    <b className="mono">
                      {mePaid.wax > 0 ? (
                        <>
                          <img src={WAX_ICON} alt="" />
                          {wax(mePaid.wax)}
                        </>
                      ) : (
                        'Not this time'
                      )}
                    </b>
                  </div>
                  <div>
                    <small>TLM</small>
                    <b className="mono">
                      <img src={TLM_ICON} alt="" />
                      {tlm(mePaid.tlm)}
                    </b>
                  </div>
                </div>
                {mePaid.tenth && <p className="ptour__fine">A tenth, without the Legend Pass</p>}
              </section>
            ) : null,
            'side',
          ],
          [
            podium.length > 0 && (
              <section className="ptour__card">
                <span className="ptour__kick ptour__kick--gold">The podium</span>
                <div className="ptour__roadpod">
                  {podium.map(([e, t, role]) => {
                    const x = paid(e.wallet)
                    return (
                      <div key={e.wallet} className={`ptour__rp${e.wallet === p.wallet ? ' is-me' : ''}`}>
                        <img src={asset(`/assets/icons/trophy-${t}.svg`)} alt="" />
                        <PlayerAvatar id={e.avatar} name={e.tag} className="ptour__sideav" size={32} />
                        <span>
                          {e.tag || e.wallet}
                          {e.wallet === p.wallet ? ' · you' : ''}
                          <small>{role}</small>
                        </span>
                        <span className="mono">
                          {wax(x.wax)} WAX
                          <small>{tlm(x.tlm)} TLM</small>
                        </span>
                      </div>
                    )
                  })}
                </div>
              </section>
            ),
            'side',
          ],
          [
            <div className="ptour__roadacts">
              {final && (
                <button type="button" className="btn btn--gold" onClick={() => p.onWatch(final, board.rounds - 1)}>
                  <span className="ptour__playicon" />
                  Watch the final
                </button>
              )}
              <button type="button" className="btn ptour__allbtn" onClick={() => setAll(true)}>
                All fights
              </button>
            </div>,
            'side',
          ],
        ]}
      />
    </>
  )
}

/* ---------- results on a phone: the podium on top, a run as a stepper ---------- */

/**
 * The top of a finished tournament on a phone, for whoever is looking.
 *
 * A small podium first — the champion on the gold step, the runner-up on
 * silver, both semi-finalists sharing bronze — then the player's own place
 * and pay as a ribbon, then a run a round at a time: their own, or with the
 * switch the champion's. Everything a run fought can be watched again.
 */
function PhoneRun({ board, history, wallet, champion, runnerUp, semis, paid, onWatch }: {
  board: Board
  history: TournamentMatchup[][]
  wallet: string
  champion: Entrant | null
  runnerUp: Entrant | null
  semis: Entrant[]
  paid: (w: string) => { rank: number; points: number; wax: number; tlm: number; tenth: boolean }
  onWatch: (m: TournamentMatchup, round: number) => void
}) {
  const me = board.runs.get(wallet)
  const meChamp = !!me && champion?.wallet === wallet
  const [mode, setMode] = useState<'me' | 'champion'>(me && !meChamp ? 'me' : 'champion')
  const shown = mode === 'me' && me ? me : champion ? board.runs.get(champion.wallet) : undefined
  const gold = !shown || shown.wallet === champion?.wallet
  const stops = shown ? roadOf(shown.wallet, history, board.rounds, shown.pass) : []
  const mine = me ? paid(wallet) : null
  const thirds = semis.map((e) => ({ e, x: paid(e.wallet) }))
  const sameThird = thirds.length > 1 && thirds.every((t) => t.x.wax === thirds[0].x.wax)

  return (
    <>
      {champion && (
        <section className="ptour__mpod">
          <div className="ptour__mpodcol">
            {runnerUp && (
              <>
                <PlayerAvatar id={runnerUp.avatar} name={runnerUp.tag} className="ptour__mpodav" size={40} />
                <b>{runnerUp.tag || runnerUp.wallet}</b>
                <small className="mono">{wax(paid(runnerUp.wallet).wax)}</small>
              </>
            )}
            <span className="ptour__mpodstep is-2">2</span>
          </div>
          <div className="ptour__mpodcol">
            <span className="ptour__mpodcrown">
              <img src={TROPHY} alt="" />
              <PlayerAvatar id={champion.avatar} name={champion.tag} className="ptour__mpodchamp" size={50} />
            </span>
            <b className="is-gold">{champion.tag || champion.wallet}</b>
            <small className="mono">{wax(paid(champion.wallet).wax)} WAX</small>
            <span className="ptour__mpodstep is-1">1</span>
          </div>
          <div className="ptour__mpodcol">
            {thirds.length > 0 && (
              <>
                <span className="ptour__mpodthirds">
                  {thirds.map(({ e }) => (
                    <PlayerAvatar key={e.wallet} id={e.avatar} name={e.tag} className="ptour__mpodav is-small" size={30} />
                  ))}
                </span>
                <b>{thirds.map(({ e }) => e.tag || e.wallet).join(' · ')}</b>
                {sameThird ? (
                  <small className="mono">{wax(thirds[0].x.wax)} each</small>
                ) : thirds.length === 1 ? (
                  <small className="mono">{wax(thirds[0].x.wax)}</small>
                ) : null}
              </>
            )}
            <span className="ptour__mpodstep is-3">3</span>
          </div>
        </section>
      )}

      {me && mine && (
        <section className={`ptour__ribbon${meChamp ? ' is-champ' : ''}`}>
          <PlayerAvatar id={me.avatar} name={me.tag} className="ptour__ribbonav" size={36} />
          <div>
            <span className={`ptour__kick ${meChamp ? 'ptour__kick--gold' : 'ptour__kick--cyan'}`}>
              {meChamp ? 'You are the champion' : 'You'}
            </span>
            <b className="mono">{board.placeOf(wallet)}</b>
          </div>
          <div className="ptour__ribbonpay">
            <span className="mono">
              <img src={TLM_ICON} alt="" />
              {tlm(mine.tlm)}
            </span>
            <small>
              {mine.wax > 0 ? `${wax(mine.wax)} WAX` : 'no WAX'} · {mine.points} pt{mine.points === 1 ? '' : 's'}
              {mine.tenth ? ' · a tenth' : ''}
            </small>
          </div>
        </section>
      )}

      {me && !meChamp && (
        <div className="ptour__runsw" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'me'}
            className={mode === 'me' ? 'is-on is-me' : ''}
            onClick={() => setMode('me')}
          >
            <PlayerAvatar id={me.avatar} name={me.tag} className="ptour__runswav" size={20} />
            Your run
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'champion'}
            className={mode === 'champion' ? 'is-on is-champ' : ''}
            onClick={() => setMode('champion')}
          >
            <img src={TROPHY} alt="" />
            Champion
          </button>
        </div>
      )}

      {shown && <RunStepper board={board} stops={stops} gold={gold} onWatch={onWatch} />}
    </>
  )
}

/** A run a round at a time, as a phone draws it: a ring a round, lit up to where it ended. */
function RunStepper({ board, stops, gold, onWatch }: {
  board: Board
  stops: Stop[]
  gold: boolean
  onWatch: (m: TournamentMatchup, round: number) => void
}) {
  return (
    <section className="ptour__stepper" style={{ '--run': gold ? '#ffd979' : '#00baff' } as React.CSSProperties}>
      {stops.map((s) => {
        const fought = s.kind === 'win' || s.kind === 'loss'
        return (
          <div key={s.round} className={`ptour__sr is-${s.kind}`}>
            <span className="ptour__srring">
              {fought ? (
                <PlayerAvatar id={s.opp.avatar} name={s.opp.tag} className="ptour__srav" size={38} />
              ) : s.kind === 'pass' ? (
                'PASS'
              ) : null}
            </span>
            <span className="ptour__srwho">
              <small>
                {board.name(s.round)}
                {fought ? ` · ${timeOf(chainTime(s.m.play_time))}` : ''}
              </small>
              <b>{fought ? s.opp.tag || s.opp.wallet : s.kind === 'pass' ? 'Free pass' : 'Not reached'}</b>
            </span>
            <em className="mono">
              {s.kind === 'win' ? 'Won' : s.kind === 'loss' ? 'Lost' : s.kind === 'pass' ? `+${PASS_POINTS}` : ''}
            </em>
            {fought ? (
              <button
                type="button"
                className="ptour__srplay"
                aria-label={`Watch the ${board.name(s.round)} against ${s.opp.tag || s.opp.wallet}`}
                onClick={() => onWatch(s.m, s.round)}
              />
            ) : (
              <span />
            )}
          </div>
        )
      })}
    </section>
  )
}

/* ---------- every fight, on a phone ---------- */

/**
 * The whole finished tournament on a phone, from the results.
 *
 * Rounds is one long scroll of every fight, the final first, each round
 * under a header that stays put while you are in it, with a row of chips to
 * jump between rounds. Players lists everyone by place; tapping one, here or
 * in any fight, shows their run a round at a time.
 */
function PhoneAllFights({ p, champion, onBack }: {
  p: PhoneTournamentProps & { board: Board; onWatch: (m: TournamentMatchup, round: number) => void }
  champion: Entrant | null
  onBack: () => void
}) {
  const { board } = p
  const [mode, setMode] = useState<'rounds' | 'players'>('rounds')
  const [who, setWho] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const top = useRef<HTMLDivElement>(null)
  const sections = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [mode, who])

  const roads = useMemo(
    () => new Map(board.order.map((r) => [r.wallet, roadOf(r.wallet, p.history, board.rounds, r.pass)])),
    [board, p.history],
  )
  const mine = roads.get(p.wallet) ?? []
  const order = Array.from({ length: board.rounds }, (_, i) => board.rounds - 1 - i)
  const openPlayer = (wallet: string) => {
    setMode('players')
    setWho(wallet)
  }
  const q = query.trim().toLowerCase()
  const people = q
    ? board.order.filter((r) => (r.tag || '').toLowerCase().includes(q) || r.wallet.includes(q))
    : board.order
  const shown = who ? board.runs.get(who) : undefined

  const side = (m: TournamentMatchup, s: 1 | 2) => {
    const e = sideOf(m, s)
    return (
      <button
        type="button"
        className={`ptour__pafside${s === 2 ? ' is-right' : ''}${winnerSide(m) === s ? ' is-won' : ' is-lost'}`}
        onClick={() => openPlayer(e.wallet)}
      >
        <PlayerAvatar id={e.avatar} name={e.tag} className="ptour__pafav" size={26} />
        <span>
          <b>{e.tag || e.wallet}</b>
          {e.wallet === p.wallet ? ' · you' : ''}
          <small>{board.seedOf(e.wallet) ? `Seed ${board.seedOf(e.wallet)}` : ''}</small>
        </span>
      </button>
    )
  }

  return (
    <div ref={top} className="ptour__paf">
      <div className="ptour__pafhead">
        <button
          type="button"
          className="ptour__pill"
          onClick={() => (mode === 'players' && who ? setWho(null) : onBack())}
        >
          ‹ {mode === 'players' && who ? 'Everyone' : 'Results'}
        </button>
        <div>
          <h2>Every fight</h2>
          <small>
            {formatNumber(Number(p.stage?.player_count ?? board.players))} players · {board.rounds} rounds
          </small>
        </div>
      </div>

      <div className="ptour__runsw" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'players'}
          className={mode === 'players' ? 'is-on is-champ' : ''}
          onClick={() => {
            setMode('players')
            setWho(null)
          }}
        >
          Players
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'rounds'}
          className={mode === 'rounds' ? 'is-on is-champ' : ''}
          onClick={() => setMode('rounds')}
        >
          Rounds
        </button>
      </div>

      {mode === 'rounds' ? (
        <>
          <div className="ptour__pafjump">
            {order.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => sections.current[r]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              >
                {board.name(r, true)}
              </button>
            ))}
          </div>
          {order.map((r) => {
            const rows = p.history[r] ?? []
            const s = mine[r]
            return (
              <section
                key={r}
                ref={(el) => {
                  sections.current[r] = el
                }}
                className="ptour__pafsec"
              >
                <div className="ptour__pafstick">
                  <b>{board.name(r)}</b>
                  <small>
                    {rows.length} fight{rows.length === 1 ? '' : 's'}
                    {s?.kind === 'win' ? ' · you won' : s?.kind === 'loss' ? ' · you lost' : s?.kind === 'pass' ? ' · your pass' : ''}
                  </small>
                </div>
                {rows.map((m) => (
                  <div
                    key={m.index}
                    className={`ptour__pafx${isIn(m, p.wallet) ? ' is-me' : champion && isIn(m, champion.wallet) ? ' is-champ' : ''}`}
                  >
                    {side(m, 1)}
                    <i>VS</i>
                    {side(m, 2)}
                    <button
                      type="button"
                      className="ptour__srplay"
                      aria-label={`Watch ${m.gamertag_player1 || m.wallet_player1} against ${m.gamertag_player2 || m.wallet_player2}`}
                      onClick={() => p.onWatch(m, r)}
                    />
                  </div>
                ))}
              </section>
            )
          })}
        </>
      ) : shown ? (
        <>
          <section className="ptour__pafwho">
            <PlayerAvatar id={shown.avatar} name={shown.tag} className="ptour__ribbonav" size={44} />
            <div>
              <b>{shown.wallet === p.wallet ? 'Your road' : `${shown.tag || shown.wallet}'s road`}</b>
              <small>
                {board.placeOf(shown.wallet)} · {shown.points} pt{shown.points === 1 ? '' : 's'}
              </small>
            </div>
          </section>
          <RunStepper
            board={board}
            stops={roads.get(shown.wallet) ?? []}
            gold={shown.wallet === champion?.wallet}
            onWatch={p.onWatch}
          />
        </>
      ) : (
        <>
          <input
            className="ptour__pafsearch"
            type="search"
            placeholder="Find a player…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <section className="ptour__paflist">
            {people.map((r) => (
              <button
                key={r.wallet}
                type="button"
                className={`ptour__pafpl${r.wallet === p.wallet ? ' is-me' : ''}${r.wallet === champion?.wallet ? ' is-champ' : ''}`}
                onClick={() => setWho(r.wallet)}
              >
                <b className="mono">{board.placeOf(r.wallet)}</b>
                <PlayerAvatar id={r.avatar} name={r.tag} className="ptour__pafav" size={30} />
                <span>
                  {r.tag || r.wallet}
                  {r.wallet === p.wallet ? ' · you' : ''}
                  <small>
                    {r.points} pt{r.points === 1 ? '' : 's'}
                  </small>
                </span>
                <span
                  className="ptour__afmeter"
                  style={{
                    '--meter':
                      r.wallet === champion?.wallet ? '#ffd979' : r.wallet === p.wallet ? '#00baff' : 'var(--teal)',
                  } as React.CSSProperties}
                >
                  {(roads.get(r.wallet) ?? []).map((s, i) => (
                    <i key={i} className={`is-${s.kind}`} />
                  ))}
                </span>
              </button>
            ))}
            {!people.length && <p className="ptour__fine">Nobody by that name in this tournament.</p>}
          </section>
        </>
      )}
    </div>
  )
}

/* ---------- hall of fame on a desktop: the wall of banners ---------- */

/**
 * Every tournament's champion as a banner on one rail, the newest first.
 *
 * The reigning champion's hangs in red and gold, every week before it in
 * silver; a champion with three titles or more keeps a gold edge and hangs
 * longer. A banner opens its week's top four in the panel underneath, the
 * reigning week to begin with, beside the most-titled players.
 */
function BannerHall({ cups, ranking, wallet, finalAfterMs, onBack, phone = false }: {
  cups: TournamentHof[][]
  ranking: [string, { tag: string; avatar: number; titles: number; podiums: number }][]
  wallet: string
  finalAfterMs: number
  onBack: () => void
  /** A phone's narrower hall: smaller banners on a rail you swipe. */
  phone?: boolean
}) {
  const [sel, setSel] = useState(0)
  const titlesOf = (w: string) => ranking.find(([x]) => x === w)?.[1].titles ?? 0
  const dateOf = (four: TournamentHof[]) => chainTime(four[0].tournament_date) + finalAfterMs
  const short = (ms: number) =>
    Number.isFinite(ms) ? new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : ''
  const week = cups[Math.min(sel, cups.length - 1)]
  const roman = ['I', 'II', 'III', 'IV', 'V']
  const semis = phone ? 'Semis' : 'Semi-finals'
  const role = ['Champion', 'Runner-up', semis, semis]
  const cup = ['gold', 'silver', 'bronze', 'bronze']

  return (
    <div className={`ptour__hall${phone ? ' is-phone' : ''}`}>
      <div className="ptour__hallhead">
        <div>
          <span className="ptour__kick ptour__kick--gold">
            {phone ? "Every champion's banner" : "Every champion's banner, hung in the hall"}
          </span>
          <h1>Hall of Legends</h1>
        </div>
        <button type="button" className="ptour__pill" onClick={onBack}>
          ‹ Back
        </button>
      </div>

      <div className="ptour__hallwall">
        <div className="ptour__hallrail" />
        <div className="ptour__hallbanners">
          {cups.map((four, i) => {
            const champ = four[0]
            const titles = titlesOf(champ.wallet)
            return (
              <button
                key={champ.tournament_name}
                type="button"
                className={`ptour__banner${i === 0 ? ' is-reign' : ' is-past'}${titles >= 3 ? ' is-legend' : ''}${i === sel ? ' is-sel' : ''}`}
                style={{ '--sway': `${6 + (i % 4)}s`, '--sheen': `-${(i * 1.3).toFixed(1)}s` } as React.CSSProperties}
                onClick={() => setSel(i)}
                aria-pressed={i === sel}
              >
                <span className="ptour__bannercloth">
                  <PlayerAvatar id={champ.avatar} name={champ.gamertag} className="ptour__bannerav" size={54} />
                  <b>{champ.gamertag || champ.wallet}</b>
                  <small>{short(dateOf(four))}</small>
                  <span className="ptour__bannerstars">{'★'.repeat(Math.min(titles, 10))}</span>
                  {i === 0 && <small>Reigning</small>}
                </span>
                <span className="ptour__bannertassel" />
              </button>
            )
          })}
        </div>
      </div>

      <div className="ptour__hallfoot">
        {week && (
          <section className="ptour__card ptour__hallweek">
            <div className="ptour__hallwk">
              <span className="ptour__kick ptour__kick--gold">Week of</span>
              <b>{short(dateOf(week))}</b>
              <small>{sel === 0 ? 'The latest tournament' : `${sel} week${sel === 1 ? '' : 's'} before`}</small>
              {sel === 0 && <span className="ptour__hallreign">Reigning champion</span>}
            </div>
            {week.map((r, i) => (
              <div
                key={r.index}
                className={`ptour__hallpl${i === 0 ? ' is-first' : ''}${r.wallet === wallet ? ' is-me' : ''}`}
              >
                <img className="ptour__halltro" src={asset(`/assets/icons/trophy-${cup[i] ?? 'bronze'}.svg`)} alt="" />
                <PlayerAvatar id={r.avatar} name={r.gamertag} className="ptour__hallav" size={52} />
                <b>
                  {r.gamertag || r.wallet}
                  {r.wallet === wallet ? ' · you' : ''}
                </b>
                <small>{role[i] ?? semis}</small>
              </div>
            ))}
          </section>
        )}
        <section className="ptour__card ptour__halllegends">
          <span className="ptour__kick ptour__kick--gold">The Legends</span>
          {ranking.slice(0, 3).map(([w, t], i) => (
            <div key={w} className={`ptour__halllg${w === wallet ? ' is-me' : ''}`}>
              <b>{roman[i]}</b>
              <PlayerAvatar id={t.avatar} name={t.tag} className="ptour__sideav" size={34} />
              <span>
                {t.tag || w}
                <small>
                  {t.podiums} podium{t.podiums === 1 ? '' : 's'}
                </small>
              </span>
              <em>{'★'.repeat(Math.min(t.titles, 10))}</em>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

/* ---------- hall of fame ---------- */

function HallOfFame({ rows, wallet, finalAfterMs = 0, onBack }: {
  rows: TournamentHof[]
  wallet: string
  finalAfterMs?: number
  /** When the next champion is decided, for the empty slot at the top. */
  nextFinal?: number
  onBack: () => void
}) {
  const desk = useContext(Desk)
  const cups = useMemo(() => {
    const byName = new Map<string, TournamentHof[]>()
    for (const r of rows) byName.set(r.tournament_name, [...(byName.get(r.tournament_name) ?? []), r])
    return [...byName.values()]
      .map((four) => [...four].sort((a, b) => a.rank - b.rank || a.index - b.index))
      .sort((a, b) => chainTime(b[0].tournament_date) - chainTime(a[0].tournament_date))
  }, [rows])
  /* Titles first, then podiums: the order a hall of fame is read in. */
  const ranking = useMemo(() => {
    const tally = new Map<string, { tag: string; avatar: number; titles: number; podiums: number }>()
    for (const r of rows) {
      const t = tally.get(r.wallet) ?? { tag: r.gamertag, avatar: r.avatar, titles: 0, podiums: 0 }
      t.podiums++
      if (r.rank === 1) t.titles++
      tally.set(r.wallet, t)
    }
    return [...tally.entries()].sort((a, b) => b[1].titles - a[1].titles || b[1].podiums - a[1].podiums)
  }, [rows])

  const head = (
    <div className="ptour__head">
      <h1 className="ptour__title">
        Hall of Fame
        <small>Every tournament's top four</small>
      </h1>
      <button type="button" className="ptour__pill" onClick={onBack}>
        ‹ Back
      </button>
    </div>
  )

  if (!cups.length) {
    return (
      <>
        {head}
        <section className="ptour__card ptour__hofempty">
          <img src={TROPHY} alt="" />
          <span className="ptour__kick ptour__kick--gold">Nobody yet</span>
          <p className="ptour__sub">The first tournament's top four are written here as soon as its final is fought.</p>
        </section>
      </>
    )
  }

  /* Every champion's banner on one rail: across a desktop, swiped on a phone. */
  return (
    <BannerHall cups={cups} ranking={ranking} wallet={wallet} finalAfterMs={finalAfterMs} onBack={onBack} phone={!desk} />
  )
}
