/**
 * The tier's fight against the real one.
 *
 * quickFight drops the replay to be fast; it must still be the same fight.
 * Every stored fight on the bench is fought both ways - quickFight from the
 * bench's own fielding, and `simulate` with `fieldInRing` exactly as the
 * fight screens set a dungeon fight up - and they must agree on the winner
 * and the number of blows, every time.
 */
import { describe, expect, it } from 'vitest'
import benchJson from '@/tier/bench.json'
import { simulate, type SimFighter } from '@/dungeon/sim'
import type { BattleFighter, FightRow, RosterFighter } from '@/dungeon/types'
import { fieldInRing, rollFighter, type Fielding } from '@/fight/odds'
import { ageDays, lineUp, measure, openArena, rolls, type Bench } from '@/tier/measure'
import { quickFight } from '@/tier/quickFight'

const bench = benchJson as unknown as Bench
const arena = openArena(bench)
const DAY = 86_400_000
const NOW = Date.parse('2026-12-20T12:00:00Z')

function stockWinner(fighter: RosterFighter, line: Bench['lines'][number]) {
  const [m1, m2, m3, m4, slot, dungeon, seed] = line
  const mates = [m1, m2, m3, m4]
  const members: RosterFighter[] = []
  for (let i = 0, m = 0; i < 5; i++) {
    members.push(i === slot ? fighter : ({ fighter_id: 0, creation_date: '', stats: { ...bench.mates[mates[m++]], level: 10 } } as unknown as RosterFighter))
  }
  const side: BattleFighter[] = members.map((f, i) => rollFighter(f, seed, i))
  const enemies = bench.dungeons[dungeon]
  const fielding: Fielding = { weather: null, caps: bench.caps, levelMod: bench.levelMod, ageDecay: bench.ageDecay }
  const cut = bench.percentPower / 100
  const prepare = (team1: SimFighter[], team2: SimFighter[]) => {
    team1.forEach((f, i) => fieldInRing(f, members[i].creation_date, 0, fielding, NOW))
    team2.forEach((f) => fieldInRing(f, '', bench.difficulty, fielding, NOW))
    if (cut === 1) return
    for (const f of team2) {
      f.health = Math.trunc(f.health * cut)
      f.max_health = Math.trunc(f.max_health * cut)
      f.damage = Math.trunc(f.damage * cut)
    }
  }
  const row: FightRow = {
    history_id: '',
    wallet: '',
    team1_fighters: side,
    team2_fighters: enemies,
    log: '',
    turns: 0,
    reward_power_added: [],
    reward_power_total: [],
    timestamp: '',
  }
  const r = simulate(row, { tauntDeduction: bench.tauntDeduction, caps: bench.caps, building: 'dungeon', prepare })
  return { winner: r.winner ?? 0, turns: r.turns.length }
}

describe('tier fights', () => {
  it('agree with simulate on every stored fight, young and old', () => {
    let fights = 0
    /* Three teammates in the measured slot, at three ages: new, a month, four months. */
    for (const [k, days] of [
      [0, 0],
      [7, 30],
      [19, 120],
    ] as const) {
      const stats = bench.mates[k]
      const made = new Date(NOW - days * DAY - DAY / 2).toISOString().slice(0, 19)
      expect(ageDays(made, NOW)).toBe(days)
      const fighter = { fighter_id: 1, creation_date: made, stats: { ...stats, level: 10 } } as unknown as RosterFighter
      const roll = rolls(stats, bench.levelFactor * Math.pow(bench.ageDecay, days * days))
      for (const line of bench.lines) {
        const quick = quickFight(lineUp(arena, line, roll), arena.dungeon[line[5]], {
          tauntDeduction: bench.tauntDeduction,
          caps: bench.caps,
        })
        const stock = stockWinner(fighter, line)
        expect({ ...quick, line: fights }).toEqual({ ...stock, line: fights })
        fights++
      }
    }
    expect(fights).toBe(bench.lines.length * 3)
  }, 120_000)

  it('give the same fighter the same tier every time', () => {
    const a = measure(arena, bench.mates[3], 40)
    const b = measure(openArena(bench), bench.mates[3], 40)
    expect(b).toEqual(a)
  })

  it('stop early only when the full run would give the same letter', () => {
    for (let k = 0; k < 12; k++) {
      expect(measure(arena, bench.mates[k], 60).tier).toBe(measure(arena, bench.mates[k], 60, true).tier)
    }
  })

  it('count age in whole days to the end of the UTC day', () => {
    expect(ageDays('2026-12-20T23:00:00', NOW)).toBe(0)
    expect(ageDays('2026-12-19T23:00:00', NOW)).toBe(1)
    expect(ageDays('2026-12-19T00:00:00', NOW)).toBe(1)
    expect(ageDays('', NOW)).toBe(0)
  })
})
