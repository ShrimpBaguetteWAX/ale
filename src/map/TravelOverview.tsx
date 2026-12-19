import { useMemo, useState } from 'react'
import { PLANETS, type Planet } from '@/chain/config'
import { landId, travelCost } from '@/chain/landId'
import type { Land, Player } from '@/chain/types'
import type { CapturedArena } from '@/arena/queries'
import { arenaMaintained } from '@/arena/rules'
import { dungeonMaintained } from '@/dungeon/rules'
import { playedDungeonsToday } from '@/map/planetStatus'
import { planetRoute } from '@/map/route'
import { BUILDING_SRC, RANKED_SRC, boostRank, boostShown, liveBoostPercent } from '@/map/terrain'
import { unrevealedTavernHere } from '@/tavern/rules'
import { asset } from '@/assets'

export type TravelKind = 'tavern' | 'arena' | 'dungeon'

interface Spot {
  key: string
  planet: Planet
  x: number
  y: number
  cost: number
  here: boolean
  rank: number | null
  note: string
}

type CostConfig = Parameters<typeof travelCost>[2]

const planetName = (p: string) => p.charAt(0).toUpperCase() + p.slice(1)
const n = (v: number) => v.toLocaleString('en-US')
const KINDS: TravelKind[] = ['tavern', 'arena', 'dungeon']
const TITLE: Record<TravelKind, string> = {
  tavern: 'Tavern',
  arena: 'Arena',
  dungeon: 'Dungeon',
}
/* Why a row is empty: everything there is yours or used up, or there is nothing at all. */
const NONE: Record<TravelKind, [string, string]> = {
  tavern: ['No tavern to go to', 'No tavern to go to'],
  arena: ['You defend every arena on the map', 'No arena on the map'],
  dungeon: ['Every dungeon on the map is run today', 'No dungeon on the map'],
}

/* Whether to open the place once the trip lands, in this browser. */
const ENTER_KEY = 'al.travel.enter'

/**
 * The map rail's Travel panel: the nearest tavern, arena and dungeon, one row
 * each, with arrows that step outward from the player one place at a time
 * (the map follows) and a Travel button priced like every other trip.
 *
 * Taverns are the player's own, the one they are in included (`setreveal`
 * moves it out of `active_taverns`). Arenas the player holds are left out,
 * since `playarena` will not let them fight their own fighters, and so are
 * dungeons already run today. Both leave out buildings decayed off the map.
 */
export function TravelOverview({
  player,
  landsByPlanet,
  config,
  held,
  boostDecayPerHour,
  onShow,
  onTravel,
  onEnter,
}: {
  player: Player
  landsByPlanet: Partial<Record<Planet, Land[]>>
  config: CostConfig | null | undefined
  held: CapturedArena[]
  boostDecayPerHour: number
  onShow: (p: Planet, x: number, y: number) => void
  onTravel: (p: Planet, x: number, y: number, enter: TravelKind | null) => void
  onEnter: (kind: TravelKind) => void
}) {
  const [pick, setPick] = useState<Record<TravelKind, string | null>>({
    tavern: null,
    arena: null,
    dungeon: null,
  })
  const [enter, setEnterState] = useState(() => localStorage.getItem(ENTER_KEY) !== '0')
  const setEnter = (v: boolean) => {
    setEnterState(v)
    localStorage.setItem(ENTER_KEY, v ? '1' : '0')
  }
  const energy = Number(player.activestats.action_points ?? 0)

  const spots = useMemo(() => {
    const out: Record<TravelKind, Spot[]> = {
      tavern: [],
      arena: [],
      dungeon: [],
    }
    const taken: Record<TravelKind, number> = {
      tavern: 0,
      arena: 0,
      dungeon: 0,
    }
    if (!config) return { out, taken }
    const home = landsByPlanet[player.planet]
    const costTo = (p: Planet, x: number, y: number, land: Land | undefined): number | null => {
      if (p === player.planet && x === player.x && y === player.y) return 0
      if (p === player.planet) return travelCost(player, { x, y }, config, !!land?.special_effect)
      return planetRoute(player, { x, y }, p, home, land, config)?.cost ?? null
    }
    const add = (
      kind: TravelKind,
      p: Planet,
      x: number,
      y: number,
      land: Land | undefined,
      rank: number | null,
      note = '',
    ) => {
      const cost = costTo(p, x, y, land)
      if (cost === null) return
      const here = cost === 0
      out[kind].push({
        key: `${p}:${x},${y}`,
        planet: p,
        x,
        y,
        cost,
        here,
        rank,
        note,
      })
    }

    /* Taverns: the player's own list, plus the one they are using. */
    const seen = new Set<string>()
    const last = player.last_tavern
    const taverns = [...(last?.planet && last.land_id ? [last] : []), ...(player.active_taverns ?? [])]
    for (const t of taverns) {
      if (!t.planet || !t.land_id) continue
      const id = `${t.planet}:${t.land_id}`
      if (seen.has(id)) continue
      seen.add(id)
      const p = t.planet as Planet
      const land = landsByPlanet[p]?.find((l) => l.land_id === t.land_id)
      add('tavern', p, land?.x ?? t.x, land?.y ?? t.y, land, null, t === last ? 'your tavern now' : 'your tavern')
    }

    const heldIds = new Set(held.map((a) => `${a.planet}:${a.land_id}`))
    const played = playedDungeonsToday(player)
    for (const p of PLANETS) {
      for (const land of landsByPlanet[p] ?? []) {
        const b = land.buildings[0]
        if (!b) continue
        const name = String(b.building_name)
        if (name !== 'arena' && name !== 'dungeon') continue
        /* Decayed off the map: the map no longer draws it, so it is no place to send anyone. */
        const boost = liveBoostPercent(
          Number(b.boost_score ?? 0),
          String(b.boost_score_update ?? ''),
          boostDecayPerHour,
        )
        if (!boostShown(boost)) continue
        const rank = boostRank(boost)
        if (name === 'arena') {
          if (!arenaMaintained(land)) continue
          if (heldIds.has(`${p}:${land.land_id}`)) {
            taken.arena++
            continue
          }
          add('arena', p, land.x, land.y, land, rank)
        } else {
          if (!dungeonMaintained(land)) continue
          if (played.has(`${p}.${land.land_id}`)) {
            taken.dungeon++
            continue
          }
          add('dungeon', p, land.x, land.y, land, rank)
        }
      }
    }
    for (const k of KINDS) out[k].sort((a, b) => a.cost - b.cost || a.key.localeCompare(b.key))
    return { out, taken }
  }, [config, landsByPlanet, player, held, boostDecayPerHour])

  /*
     The building under the player is never a trip: Travel always goes to
     the next one, and the one they stand on gets a chip to go in.
  */
  const tavernOpenHere =
    (!!player.last_tavern?.land_id &&
      player.last_tavern.planet === player.planet &&
      player.last_tavern.land_id === landId(player.x, player.y)) ||
    !!unrevealedTavernHere(player)
  const at = (kind: TravelKind) => {
    const all = spots.out[kind]
    const under = all.find((s) => s.here)
    /* A tavern opens only as the tavern screen allows: the one in use, or one still to reveal. */
    const here = kind === 'tavern' && under && !tavernOpenHere ? undefined : under
    const list = under ? all.filter((s) => s !== under) : all
    const i = Math.max(
      0,
      list.findIndex((s) => s.key === pick[kind]),
    )
    return { list, i, spot: list[i] as Spot | undefined, here }
  }
  const step = (kind: TravelKind, by: number) => {
    const { list, i } = at(kind)
    const next = list[Math.min(list.length - 1, Math.max(0, i + by))]
    if (!next) return
    setPick((p) => ({ ...p, [kind]: next.key }))
    onShow(next.planet, next.x, next.y)
  }
  const art = (kind: TravelKind, s: Spot | undefined) =>
    kind === 'tavern' || !s?.rank
      ? kind === 'tavern'
        ? BUILDING_SRC.tavern.lit
        : RANKED_SRC[kind][0].muted
      : RANKED_SRC[kind][s.rank - 1].lit

  return (
    <div className="pls">
      <div className="pls__head">
        <span className="arenas__title">Travel</span>
        <span className="tv-have" title="Your energy">
          <img src={asset('/assets/icons/energy.svg')} alt="energy" />
          {n(energy)}
        </span>
      </div>
      <ul className="tv-list">
        {KINDS.map((kind) => {
          const { list, i, spot, here } = at(kind)
          const short = !!spot && spot.cost > energy
          const where = spot
            ? [`${planetName(spot.planet)} ${spot.x}·${spot.y}`, spot.note, spot.rank ? `rank ${spot.rank}` : '']
                .filter(Boolean)
                .join(' · ')
            : here
              ? `No other ${kind} to go to`
              : NONE[kind][spots.taken[kind] > 0 ? 0 : 1]
          return (
            <li
              key={kind}
              className={`tv${spot ? '' : ' tv--none'}`}
              onClick={() => spot && onShow(spot.planet, spot.x, spot.y)}
            >
              <img className="tv__art" src={art(kind, spot)} alt="" />
              <span className="tv__name">
                <b>{TITLE[kind]}</b>
                <small>{where}</small>
                {here && (
                  <button
                    type="button"
                    className="tv-chip"
                    onClick={(e) => {
                      e.stopPropagation()
                      onEnter(kind)
                    }}
                  >
                    <span className="tv-chip__on">You are on one · </span>
                    <u>{kind === 'arena' ? 'Fight here' : 'Enter here'}</u>
                  </button>
                )}
              </span>
              {spot && (
                <span className="tv__step" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    aria-label={`A closer ${kind}`}
                    disabled={i === 0}
                    onClick={() => step(kind, -1)}
                  >
                    ‹
                  </button>
                  <b>{list.length ? `${i + 1} / ${list.length}` : '0'}</b>
                  <button
                    type="button"
                    aria-label={`A further ${kind}`}
                    disabled={i >= list.length - 1}
                    onClick={() => step(kind, 1)}
                  >
                    ›
                  </button>
                </span>
              )}
              {!spot ? null : (
                <button
                  type="button"
                  className={`ar__go${short ? ' ar__go--short' : ''}`}
                  disabled={short}
                  onClick={(e) => {
                    e.stopPropagation()
                    onTravel(spot.planet, spot.x, spot.y, enter ? kind : null)
                  }}
                  title={
                    short
                      ? `The trip costs ${n(spot.cost)} energy; you have ${n(energy)}`
                      : `Travel to ${planetName(spot.planet)} ${spot.x}·${spot.y}`
                  }
                >
                  Travel
                  <span className="ar__cost">
                    <img src={asset('/assets/icons/energy.svg')} alt="energy" />
                    {n(spot.cost)}
                  </span>
                </button>
              )}
            </li>
          )
        })}
      </ul>
      <label className="tv-auto">
        <input type="checkbox" checked={enter} onChange={(e) => setEnter(e.target.checked)} />
        <span className="tv-switch" aria-hidden="true">
          <i />
        </span>
        Go in when I arrive
        <small>opens the tavern, arena or dungeon after the trip</small>
      </label>
    </div>
  )
}
