import type { Planet } from '@/chain/config'
import { travelCost } from '@/chain/landId'
import type { GameConfig, Land, Player } from '@/chain/types'
import { planetRoute } from '@/map/route'

export interface NextTavern {
  planet: Planet
  x: number
  y: number
  name: string
  /** Energy for the whole trip, portal hop included. */
  cost: number
  /** The travels to sign, in order: one on this planet, the portal and the walk to another. */
  hops: { x: number; y: number }[]
}

/**
 * The cheapest tavern the player can still go to, from where they stand.
 *
 * Their own list (`active_taverns`), minus the one under them. Priced the way
 * the map's Travel panel prices it: a straight walk on this planet, the
 * cheapest portal route to another. A tavern on another planet with no
 * portal to it from here is left out.
 */
export function nextTavern(
  player: Player,
  homeLands: Land[] | undefined,
  config: GameConfig | null | undefined,
): NextTavern | null {
  if (!config) return null
  let best: NextTavern | null = null
  for (const t of player.active_taverns ?? []) {
    if (!t.planet || !t.land_id) continue
    const p = t.planet as Planet
    if (p === player.planet && t.x === player.x && t.y === player.y) continue
    let cost: number
    let hops: { x: number; y: number }[]
    if (p === player.planet) {
      cost = travelCost(player, { x: t.x, y: t.y }, config, false)
      hops = [{ x: t.x, y: t.y }]
    } else {
      const route = planetRoute(player, { x: t.x, y: t.y }, p, homeLands, undefined, config)
      if (!route) continue
      cost = route.cost
      hops = route.legs.map((l) => ({ x: l.x, y: l.y }))
    }
    if (!best || cost < best.cost) best = { planet: p, x: t.x, y: t.y, name: t.displayname || 'Tavern', cost, hops }
  }
  return best
}
