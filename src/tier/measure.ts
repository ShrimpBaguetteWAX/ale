/**
 * A fighter's tier, measured by fighting.
 *
 * Every fighter fights the same stored fights, the bench (bench.json): it
 * joins four strong teammates against a real dungeon team, at a difficulty
 * where strong teams win about half. Each stored fight fixes the teammates,
 * the slot the fighter takes, the dungeon team and the roll, so two fighters
 * differ only by themselves: their rolls, element, abilities, ascensions and
 * age. Everything else is frozen into the bench - the teammates and the
 * dungeon teams never age, and the contract's numbers are the ones it was
 * calibrated with - so the same fighter on the same day gets the same tier in
 * every browser.
 *
 * The fighter fights at level 10 whatever its level, and at its real age:
 * days counted to the end of today, UTC, so the age is one number all day.
 *
 * The tier is the wins against four lines (bench `cuts`), set when the bench
 * was calibrated: the win counts of the top 5%, 15%, 35% and 60% of every
 * live fighter that day. S stays rare; below it each tier is 60-70 wins wide,
 * about four times what a score wobbles by, so a letter apart is a real gap. Fighters are not ranked live against each other;
 * that would need every browser to fight the whole game.
 *
 * Plain data in, plain data out, so it runs the same in a worker, a test and
 * the calibration script.
 */
import type { StatCaps } from '@/dungeon/sim'
import type { BattleAbility, BattleFighter, RosterStats } from '@/dungeon/types'
import { rollFighter } from '@/fight/odds'
import { quickFight, type Combatant } from './quickFight'

export type Tier = 'S' | 'A' | 'B' | 'C' | 'D'

/** The stats a fight reads off a fighter: its bands, resistances, class, race, element, target and abilities. */
export type TierStats = Pick<
  RosterStats,
  | 'health_min'
  | 'health_max'
  | 'damage_min'
  | 'damage_max'
  | 'taunt_min'
  | 'taunt_max'
  | 'initiative_min'
  | 'initiative_max'
  | 'attackspeed_min'
  | 'attackspeed_max'
  | 'res_gem'
  | 'res_metal'
  | 'res_air'
  | 'res_fire'
  | 'res_nature'
  | 'res_neutral'
  | 'classname'
  | 'racename'
  | 'element'
  | 'target'
  | 'abilities'
>

/** One stored fight: four teammates (bench `mates`), the fighter's slot, a dungeon team, a roll (0-99). */
export type Line = [m1: number, m2: number, m3: number, m4: number, slot: number, dungeon: number, seed: number]

export interface Bench {
  /** Changes whenever anything below does; part of every cached tier's key. */
  version: string
  /** The UTC day the cuts were measured on. */
  calibrated: string
  /** `battle.ale` as it stood then. */
  levelMod: number
  ageDecay: number
  tauntDeduction: number
  caps: StatCaps
  /** levelMod ^ 10, worked out once so every browser multiplies by the same number. */
  levelFactor: number
  difficulty: number
  /** levelMod ^ difficulty, for the dungeon side. */
  enemyFactor: number
  /** `difmod` at that difficulty: the share of its power the dungeon team keeps. */
  percentPower: number
  /** The strong teammates, brand new, their stat bands as stored. */
  mates: TierStats[]
  /** Every dungeon team, as the chain stores it, at this difficulty (NFT fighter last). */
  dungeons: BattleFighter[][]
  lines: Line[]
  /** Where the fight may stop early: once the fighter is clearly inside one tier. */
  checkpoints: number[]
  /** Wins out of `lines.length` needed for each tier. */
  cuts: Record<'S' | 'A' | 'B' | 'C', number>
  /** Every live fighter's wins that day, lowest first, at every 1%: 101 values. */
  curve: number[]
  /** Full ability rows by name, for a recruit whose row names an ability without its effects. */
  abilities: Record<string, BattleAbility>
}

export interface Measured {
  tier: Tier
  /** Wins, scaled to the full set of stored fights. */
  score: number
  /** Fights actually fought before the tier was certain. */
  fights: number
}

/** How sure a stop has to be: the estimate this many spreads clear of every cut. */
const SURE = 3

/** Whole days old at the end of today, UTC, as the contract counts them. */
export function ageDays(creationDate: string | undefined, now = Date.now()): number {
  if (!creationDate) return 0
  const made = Date.parse(creationDate + 'Z')
  if (!Number.isFinite(made)) return 0
  const endOfDay = Math.floor(now / 86_400_000) * 86_400_000 + 86_400_000 - 1
  return Math.max(0, Math.floor((endOfDay - made) / 86_400_000))
}

export function tierOf(score: number, cuts: Bench['cuts']): Tier {
  return score >= cuts.S ? 'S' : score >= cuts.A ? 'A' : score >= cuts.B ? 'B' : score >= cuts.C ? 'C' : 'D'
}

/** The top share of live fighters (at calibration) this score reaches, in whole percent, at least 1. */
export function topShare(score: number, curve: number[]): number {
  let at = 0
  for (let i = 0; i < curve.length; i++) if (curve[i] <= score) at = i
  return Math.max(1, 100 - at)
}

/** A fighter rolled and fielded at one roll position, before the opening buffs. */
function field(stats: TierStats, factor: number, position: number): Combatant {
  /* rollFighter reads only `stats` and starts at seed + 10 x slot: the position itself. */
  const b = rollFighter({ fighter_id: 0, creation_date: '', stats: { ...stats, level: 10 } } as never, position, 0)
  const health = Math.trunc(b.health * factor)
  return {
    classname: String(b.classname ?? ''),
    racename: String(b.racename ?? ''),
    element: String(b.element ?? ''),
    target: String(b.target ?? ''),
    abilities: b.specialAbility ?? [],
    health,
    max_health: health,
    damage: Math.trunc(b.damage * factor),
    taunt: b.taunt,
    initiative: b.initiative,
    attackspeed: b.attackspeed,
    res_gem: b.res_gem,
    res_metal: b.res_metal,
    res_air: b.res_air,
    res_fire: b.res_fire,
    res_nature: b.res_nature,
    res_neutral: b.res_neutral,
  }
}

/** A fighter's rolls at a fielding factor, made only as needed; it has at most 140. */
export function rolls(stats: TierStats, factor: number) {
  const done: Combatant[] = []
  return (position: number) => (done[position] ??= field(stats, factor, position))
}

/** The dungeon side as it enters the ring: levelled to the difficulty, then cut by `difmod`. */
function dungeonSide(team: BattleFighter[], bench: Bench): Combatant[] {
  const cut = bench.percentPower / 100
  const scale = (v: number) => {
    const levelled = Math.trunc(v * bench.enemyFactor)
    return cut === 1 ? levelled : Math.trunc(levelled * cut)
  }
  return team.map((f) => ({
    classname: String(f.classname ?? ''),
    racename: String(f.racename ?? ''),
    element: String(f.element ?? ''),
    target: String(f.target ?? ''),
    abilities: f.specialAbility ?? [],
    health: scale(f.health),
    max_health: scale(f.max_health),
    damage: scale(f.damage),
    taunt: f.taunt,
    initiative: f.initiative,
    attackspeed: f.attackspeed,
    res_gem: f.res_gem,
    res_metal: f.res_metal,
    res_air: f.res_air,
    res_fire: f.res_fire,
    res_nature: f.res_nature,
    res_neutral: f.res_neutral,
  }))
}

/** What a bench needs once, however many fighters it measures. */
export interface Arena {
  bench: Bench
  mate: ((position: number) => Combatant)[]
  dungeon: Combatant[][]
}

export function openArena(bench: Bench): Arena {
  return {
    bench,
    mate: bench.mates.map((m) => rolls(m, bench.levelFactor)),
    dungeon: bench.dungeons.map((t) => dungeonSide(t, bench)),
  }
}

/** The fighter's side for one stored fight, the fighter in its slot. */
export function lineUp(arena: Arena, line: Line, fighter: (position: number) => Combatant): Combatant[] {
  const [m1, m2, m3, m4, slot, , seed] = line
  const mates = [m1, m2, m3, m4]
  const side: Combatant[] = []
  for (let i = 0, m = 0; i < 5; i++) side.push(i === slot ? fighter(seed + 10 * i) : arena.mate[mates[m++]](seed + 10 * i))
  return side
}

/**
 * Fight the stored fights in order, stopping at a checkpoint once the tier
 * is certain. The order and the rule are fixed, so the same fighter always
 * stops at the same place with the same letter.
 *
 * `full` fights every stored fight regardless (calibration).
 */
export function measure(arena: Arena, stats: TierStats, days: number, full = false): Measured {
  const { bench } = arena
  const total = bench.lines.length
  const factor = bench.levelFactor * Math.pow(bench.ageDecay, days * days)
  const fighter = rolls(stats, factor)
  const options = { tauntDeduction: bench.tauntDeduction, caps: bench.caps, building: 'dungeon' }
  const stops = full ? [total] : [...bench.checkpoints.filter((c) => c < total), total]
  let wins = 0
  let n = 0
  for (const stop of stops) {
    for (; n < stop; n++) {
      const line = bench.lines[n]
      if (quickFight(lineUp(arena, line, fighter), arena.dungeon[line[5]], options).winner === 1) wins++
    }
    const score = (wins / n) * total
    if (n === total) return { tier: tierOf(score, bench.cuts), score, fights: n }
    /* The spread of the estimate, never zero: an unbeaten start is not certainty. */
    const p = (wins + 1) / (n + 2)
    const spread = Math.sqrt((p * (1 - p)) / n) * total
    const clear = Object.values(bench.cuts).every((c) => Math.abs(score - c) > SURE * spread)
    if (clear) return { tier: tierOf(score, bench.cuts), score, fights: n }
  }
  throw new Error('unreachable')
}

/**
 * A tavern recruit, or any row whose abilities are named but not spelled
 * out, with the full rows filled in from the bench's catalogue.
 */
export function withAbilityRows(stats: TierStats, bench: Bench): TierStats {
  const abilities = (stats.abilities ?? []).map((a) => {
    if (a.bf_effects || a.if_effects || a.eof_effects) return a
    const full = bench.abilities[a.ability]
    return full ? { ...full, locked: a.locked } : a
  })
  return { ...stats, abilities }
}
