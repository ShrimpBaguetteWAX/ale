/**
 * Measures tiers off the main thread, one fighter at a time.
 *
 * The bench lives here and only here, so the page never downloads or parses
 * it; the main thread sends a fighter's stats and its age in days and gets
 * the tier back. The main thread hands each worker one fighter at a time, so
 * a change of page or priority takes effect as soon as the current fighter
 * is done (a tenth of a second or so).
 */
import benchJson from './bench.json'
import { measure, openArena, withAbilityRows, type Bench, type TierStats } from './measure'

const bench = benchJson as unknown as Bench
const arena = openArena(bench)

export interface TierJob {
  key: string
  stats: TierStats
  days: number
}

export interface TierDone {
  key: string
  tier: string
  score: number
  fights: number
  version: string
}

self.onmessage = (e: MessageEvent<TierJob>) => {
  const { key, stats, days } = e.data
  const r = measure(arena, withAbilityRows(stats, bench), days)
  const done: TierDone = { key, tier: r.tier, score: r.score, fights: r.fights, version: bench.version }
  ;(self as unknown as Worker).postMessage(done)
}
