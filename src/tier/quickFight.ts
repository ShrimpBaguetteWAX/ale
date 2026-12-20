/**
 * The fight, without the replay: who wins, nothing else.
 *
 * The same rules as `simulate` in dungeon/sim.ts, blow for blow, but none of
 * what the fight viewer needs - no turn log, no snapshot of eleven fighters
 * after every blow, no effect events, no tallies. Measuring a tier fights
 * hundreds of thousands of these, and the log is most of the cost.
 *
 * It must never disagree with `simulate`. tierQuickFight.test.ts fights both
 * on the same line-ups and fails on any difference in winner or length, so a
 * change to the rules in sim.ts that is not made here as well shows at once.
 */
import { DEFAULT_CAPS, addValue, capped, type StatCaps } from '@/dungeon/sim'
import type { AbilityEffectRow, BattleAbility } from '@/dungeon/types'

/** A fighter as it steps into the ring: levelled, aged and cut, before the opening buffs. */
export interface Combatant {
  classname: string
  racename: string
  element: string
  target: string
  abilities: BattleAbility[]
  health: number
  max_health: number
  damage: number
  taunt: number
  initiative: number
  attackspeed: number
  res_gem: number
  res_metal: number
  res_air: number
  res_fire: number
  res_nature: number
  res_neutral: number
}

/** One fighter during the fight. The lists are worked out once, not on every blow. */
interface Live extends Combatant {
  onAttack: BattleAbility[]
  onDefense: BattleAbility[]
  /** Share of resistance this fighter's blows ignore, 0-100. */
  ignoreRes: number
  /** Whether an ability of its own reads the attacker as the pass began. */
  readsSnapshot: boolean
}

const RESIST = ['res_gem', 'res_metal', 'res_air', 'res_fire', 'res_nature', 'res_neutral']
const SELECTABLE = new Set<string>(['taunt', 'damage', 'health', 'initiative', 'attackspeed', ...RESIST])
const IF_STATS = new Set<string>(['damage', 'attackspeed', 'health', 'health_atk', 'initiative', 'taunt', ...RESIST])
const BF_STATS = new Set<string>(['damage', 'attackspeed', 'health', 'initiative', 'taunt', ...RESIST])

type Selector = { key: string; max: boolean } | null

/* Selectors are a handful of strings; parse each once instead of a regex per blow. */
const selectors = new Map<string, Selector>()
function selector(target: string): Selector {
  let s = selectors.get(target)
  if (s === undefined) {
    const m = /^(?:ally|enemy)_(.+)_(min|max)$/.exec(target)
    s = m && SELECTABLE.has(m[1]) ? { key: m[1], max: m[2] === 'max' } : null
    selectors.set(target, s)
  }
  return s
}

/* `pickDefender`: only `enemy_<stat>_<min|max>` names a stat, anything else is highest taunt. */
const TAUNT: Selector = { key: 'taunt', max: true }
const defenders = new Map<string, NonNullable<Selector>>()
function defenderRule(target: string): NonNullable<Selector> {
  let s = defenders.get(target)
  if (s === undefined) {
    s = (target.startsWith('enemy_') ? selector(target) : null) ?? TAUNT!
    defenders.set(target, s)
  }
  return s
}

const stat = (f: Combatant, key: string) => (f as unknown as Record<string, number>)[key]

/* First of equal values wins, as std::min_element / max_element do. */
function firstBy(team: Live[], key: string, max: boolean): Live {
  let best = team[0]
  let b = stat(best, key)
  for (let i = 1; i < team.length; i++) {
    const a = stat(team[i], key)
    if (max ? a > b : a < b) {
      best = team[i]
      b = a
    }
  }
  return best
}

function resistanceTo(d: Combatant, element: string): number {
  switch (element) {
    case 'gem':
      return d.res_gem
    case 'air':
      return d.res_air
    case 'fire':
      return d.res_fire
    case 'neutral':
      return d.res_neutral
    case 'metal':
      return d.res_metal
    case 'nature':
      return d.res_nature
    default:
      return 0
  }
}

function matches(f: Combatant, a: BattleAbility): boolean {
  switch (a.condition_group) {
    case 'class':
    case 'classname':
      return a.condition_name === f.classname
    case 'race':
      return a.condition_name === f.racename || (a.condition_name === 'altans' && f.racename === 'altan')
    case 'element':
      return a.condition_name === f.element
    case 'stats': {
      const isMin = a.condition_minmax === 'min'
      const isMax = a.condition_minmax === 'max'
      if (!isMin && !isMax) return false
      const name = String(a.condition_name ?? '')
      if (!SELECTABLE.has(name)) return false
      const value = Number(a.condition_value ?? 0)
      const v = stat(f, name)
      return (isMin && v >= value) || (isMax && v <= value)
    }
    default:
      return false
  }
}

function pick(team: Live[], target: string): Live | null {
  if (!team.length) return null
  const s = selector(target)
  return s ? firstBy(team, s.key, s.max) : null
}

/* How many times an ability fires: 1 when it carries no condition. */
function timesFired(source: Combatant, a: BattleAbility, own: Live[], foes: Live[], building: string): number {
  if (!a.check_condition || !a.condition_group) return 1
  const target = String(a.condition_target ?? '')
  if (a.condition_group === 'building') return a.condition_name === building ? 1 : 0
  if (target === 'self') return matches(source, a) ? 1 : 0
  if (target === 'ally_group' || target === 'enemy_group') {
    let n = 0
    for (const f of target === 'ally_group' ? own : foes) if (matches(f, a)) n++
    return n
  }
  const picked = target.startsWith('ally_') ? pick(own, target) : target.startsWith('enemy_') ? pick(foes, target) : null
  return picked && matches(picked, a) ? 1 : 0
}

const passes = (f: Combatant, a: BattleAbility) => (a.check_condition || !a.condition_group ? true : matches(f, a))
const isAlly = (t: string) => t === 'ally_group' || t === 'self' || t.startsWith('ally_')
const isEnemy = (t: string) => t === 'enemy_group' || t.startsWith('enemy_')

function inFightEffect(target: Live, effects: AbilityEffectRow[], dealt: number, caps: StatCaps): void {
  const rec = target as unknown as Record<string, number>
  for (const e of effects) {
    const name = String(e.stat_name ?? '')
    if (!IF_STATS.has(name)) continue
    const field = name === 'health_atk' ? 'health' : name
    const before = rec[field]
    if (name === 'health' || name === 'health_atk') {
      const raw =
        name === 'health_atk'
          ? before + (e.percentflat === 'percent' ? Math.trunc((dealt * e.value) / 100) : e.value)
          : e.percentflat === 'percent'
            ? Math.trunc((before * (100 + e.value)) / 100)
            : before + e.value
      rec[field] = Math.min(Math.max(raw, 0), target.max_health)
    } else if (e.percentflat === 'percent') {
      rec[field] = capped(name, Math.trunc((before * (100 + e.value)) / 100), caps)
    } else {
      rec[field] = addValue(before, e.value, name, caps)
    }
  }
}

function inFightPass(owner: Live, abilities: BattleAbility[], snapshot: Combatant, attacker: Live, allies: Live[], foes: Live[], building: string, caps: StatCaps, dealt: number) {
  for (const a of abilities) {
    const target = String(a.bf_target ?? '')
    const effects = a.if_effects!
    const team = isAlly(target) ? allies : foes
    let count = timesFired(snapshot, a, allies, foes, building)
    if (!a.effect_on_condition_count && count > 0) count = 1
    for (let n = 0; n < count; n++) {
      if (target === 'ally_group' || target === 'enemy_group') {
        for (const f of team) if (passes(f, a)) inFightEffect(f, effects, dealt, caps)
      } else if (target === 'self') inFightEffect(owner, effects, dealt, caps)
      else if (target === 'enemy_attacker') inFightEffect(attacker, effects, dealt, caps)
      else {
        const picked = pick(team, target)
        if (picked) inFightEffect(picked, effects, dealt, caps)
      }
    }
  }
}

function openingEffect(target: Live, effects: AbilityEffectRow[], caps: StatCaps): void {
  const rec = target as unknown as Record<string, number>
  for (const e of effects) {
    const name = String(e.stat_name ?? '')
    if (!BF_STATS.has(name)) continue
    const before = rec[name]
    const next = e.percentflat === 'percent' ? capped(name, Math.trunc((before * (100 + e.value)) / 100), caps) : addValue(before, e.value, name, caps)
    rec[name] = next
    if (name === 'health') target.max_health = next
  }
}

function openingPass(side: Live[], other: Live[], phase: 'buff' | 'debuff', building: string, caps: StatCaps) {
  for (const source of side) {
    for (const a of source.abilities) {
      const target = String(a.bf_target ?? '')
      if (!target || a.locked || !a.on_fight_start) continue
      const effects = a.bf_effects ?? []
      if (!effects.length) continue
      if (phase === 'buff' ? !isAlly(target) : !isEnemy(target)) continue
      const team = phase === 'buff' ? side : other
      let count = timesFired(source, a, side, other, building)
      if (!a.effect_on_condition_count && count > 0) count = 1
      for (let n = 0; n < count; n++) {
        if (target === 'ally_group' || target === 'enemy_group') {
          for (const f of team) if (passes(f, a)) openingEffect(f, effects, caps)
        } else if (target === 'self') openingEffect(source, effects, caps)
        else {
          const picked = pick(team, target)
          if (picked) openingEffect(picked, effects, caps)
        }
      }
    }
  }
}

function inFight(a: BattleAbility, onAttack: boolean): boolean {
  const target = String(a.bf_target ?? '')
  if (!target || a.locked || a.on_fight_start) return false
  if (onAttack ? !a.on_attack : !a.on_defense) return false
  if (!(a.if_effects ?? []).length) return false
  return isAlly(target) || isEnemy(target)
}

const live = (f: Combatant): Live => ({ ...f, onAttack: [], onDefense: [], ignoreRes: 0, readsSnapshot: false })

export interface QuickOptions {
  tauntDeduction: number
  caps?: StatCaps
  building?: string
}

/* sim.ts's safety stop; never reached by a real fight. */
const MAX_TURNS = 20_000

/**
 * Fight two line-ups. The fighters are copied, never changed.
 *
 * Returns 1 or 2 for the side that won, 0 if the safety stop was reached,
 * and the number of blows, which the parity test compares with `simulate`.
 */
export function quickFight(side1: Combatant[], side2: Combatant[], options: QuickOptions): { winner: 0 | 1 | 2; turns: number } {
  const caps = options.caps ?? DEFAULT_CAPS
  const building = options.building ?? 'dungeon'
  const team1 = side1.map(live)
  const team2 = side2.map(live)

  openingPass(team1, team2, 'buff', building, caps)
  openingPass(team2, team1, 'buff', building, caps)
  openingPass(team1, team2, 'debuff', building, caps)
  openingPass(team2, team1, 'debuff', building, caps)

  for (const f of [...team1, ...team2]) {
    /* `remove_used_abilities`: the whole ability goes once its opening effects have fired. */
    f.abilities = f.abilities.filter((a) => !(a.bf_effects ?? []).length)
    let ignore = 0
    for (const a of f.abilities) if (a.on_attack && !a.locked) ignore += Number(a.ignore_res_percent ?? 0)
    f.ignoreRes = Math.min(ignore, 100)
    f.onAttack = f.abilities.filter((a) => inFight(a, true))
    f.onDefense = f.abilities.filter((a) => inFight(a, false))
    f.readsSnapshot = f.onAttack.some((a) => a.check_condition && a.condition_group)
  }

  const living1 = [...team1]
  const living2 = [...team2]
  const td = options.tauntDeduction
  let turns = 0
  while (living1.length && living2.length && turns < MAX_TURNS) {
    turns++
    const first1 = firstBy(living1, 'initiative', false)
    const first2 = firstBy(living2, 'initiative', false)
    const team1Moves = first1.initiative <= first2.initiative
    const attacker = team1Moves ? first1 : first2
    const own = team1Moves ? living1 : living2
    const foes = team1Moves ? living2 : living1
    const rule = defenderRule(attacker.target)
    const defender = firstBy(foes, rule.key, rule.max)

    const resistance = Math.floor((resistanceTo(defender, attacker.element) * (100 - attacker.ignoreRes)) / 100)
    const damagePct = Math.max(0, 100 - Math.trunc(resistance / 10))
    const damage = Math.min(Math.trunc((attacker.damage * damagePct) / 100), defender.health)
    const killed = damage >= defender.health
    if (defender.health > damage) {
      defender.taunt = defender.taunt > td ? defender.taunt - td : 0
      defender.health -= damage
    } else {
      defender.health = 0
    }
    attacker.initiative += attacker.attackspeed

    if (attacker.onAttack.length || defender.onDefense.length) {
      /* Conditions read the attacker as the pass began; copy only when one will look. */
      const snapshot = attacker.readsSnapshot || defender.onDefense.length ? { ...attacker } : attacker
      inFightPass(attacker, attacker.onAttack, snapshot, attacker, own, foes, building, caps, damage)
      inFightPass(defender, defender.onDefense, snapshot, attacker, foes, own, building, caps, damage)
    }
    if (killed) defender.health = 0
    for (let i = living1.length - 1; i >= 0; i--) if (living1[i].health === 0) living1.splice(i, 1)
    for (let i = living2.length - 1; i >= 0; i--) if (living2[i].health === 0) living2.splice(i, 1)
  }
  return { winner: living2.length === 0 ? 1 : living1.length === 0 ? 2 : 0, turns }
}
