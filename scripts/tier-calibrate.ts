/**
 * Build the tier bench: src/tier/bench.json.
 *
 *   npx vite build --ssr scripts/tier-calibrate.ts --outDir .ssr
 *   node .ssr/tier-calibrate.js            fresh chain data
 *   node .ssr/tier-calibrate.js --cached   last fetch again (node_modules/.cache/tier-live.json;
 *                                          not .ssr, which every build empties)
 *
 * Run by hand when the balance or battle.ale's config changes, or about once
 * a month - never by players, never on a timer. Players' browsers only read
 * the result and fight it.
 *
 *   1. Every live fighter (active, not sold, no Sacrifice) and every dungeon
 *      team on every planet.
 *   2. 240 live fighters tried brand new with random teammates; the best
 *      quarter become the bench's strong teammates.
 *   3. The difficulty where five strong teammates win closest to half.
 *   4. 2,600 candidate fights, cycling through every dungeon team. 600 live
 *      fighters fight them all; fights that nearly every fighter wins, or
 *      nearly every fighter loses, tell no one apart and are dropped. The
 *      first 1,000 that remain are the bench.
 *   5. 8,000 live fighters fight all 1,000 at their real age: the cut-offs for
 *      S (top 5%), A (15%), B (35%) and C (60%), and the curve.
 *   6. 2,000 of them again the way a browser does it, stopping early:
 *      any tier that differs from the full run is reported.
 */
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs'
import { DEFAULT_CAPS, type StatCaps } from '../src/dungeon/sim'
import type { BattleAbility, BattleFighter, RosterFighter } from '../src/dungeon/types'
import { enemiesAt, withNumericIds } from '../src/dungeon/rules'
import { PLANETS } from '../src/chain/config'
import { ageDays, lineUp, measure, openArena, rolls, tierOf, type Bench, type Line, type TierStats } from '../src/tier/measure'
import { quickFight } from '../src/tier/quickFight'

const NODES = [
  'https://wax.greymass.com',
  'https://api.hivebp.io',
  'https://wax.eosdac.io',
  'https://api.waxsweden.org',
  'https://wax.eosusa.io',
  'https://wax.eosphere.io',
  'https://wax.api.eosnation.io',
  'https://api.wax.alohaeos.com',
  'https://wax.cryptolions.io',
]
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
let node = 0

/* Nodes answer empty rather than failing when busy: retry on another, unless empty is allowed. */
async function table(q: Record<string, unknown>, emptyOk = false): Promise<{ rows: any[]; more: boolean; next_key?: string }> {
  for (let attempt = 0; attempt < 14; attempt++) {
    const url = NODES[node++ % NODES.length]
    try {
      const res = await fetch(url + '/v1/chain/get_table_rows', {
        method: 'POST',
        body: JSON.stringify({ json: true, limit: 100, ...q }),
        signal: AbortSignal.timeout(15000),
      })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const j = await res.json()
      if (!emptyOk && !j.rows?.length) throw new Error('empty')
      return j
    } catch {
      await sleep(400)
    }
  }
  if (emptyOk) return { rows: [], more: false }
  throw new Error('No node answered ' + JSON.stringify(q))
}

async function everyRow(q: Record<string, unknown>, emptyOk = false): Promise<any[]> {
  const out: any[] = []
  let lower: string | undefined
  for (let page = 0; page < 60; page++) {
    const j = await table({ ...q, limit: 1000, lower_bound: lower }, emptyOk || page > 0)
    out.push(...j.rows)
    if (!j.more || !j.next_key || j.next_key === lower) break
    lower = j.next_key
    await sleep(150)
  }
  return out
}

interface Live {
  fetched: number
  battle: any
  tauntDeduction: number
  difmod: { dungeon_difficulty: number; percentage_power: number }[]
  dungeons: BattleFighter[][]
  fighters: RosterFighter[]
}

async function fetchLive(): Promise<Live> {
  const battle = (await table({ code: 'battle.ale', scope: 'battle.ale', table: 'config', limit: 1 })).rows[0]
  const fgt = (await table({ code: 'battle.ale', scope: 'battle.ale', table: 'fgtconfig', limit: 1 })).rows[0]
  const difmod = await everyRow({ code: 'battle.ale', scope: 'battle.ale', table: 'difmod' })
  console.log('config read; difmod rows', difmod.length)
  const dungeons: BattleFighter[][] = []
  for (const planet of PLANETS) {
    const lands = await everyRow({ code: 'lands.ale', scope: planet, table: 'lands' })
    const ids = lands.filter((l) => l.buildings?.[0]?.building_name === 'dungeon').map((l) => String(l.land_id))
    for (const id of ids) {
      const row = (await table({ code: 'dungeons.ale', scope: planet, table: 'dungeons', lower_bound: id, upper_bound: id, limit: 1 }, true)).rows[0]
      if (row?.fighters?.length) dungeons.push(withNumericIds(row.fighters))
      await sleep(100)
    }
    console.log(planet, 'dungeons so far', dungeons.length)
  }
  const fighters = await everyRow({ code: 'fighters.ale', scope: 'fighters.ale', table: 'fighters' })
  console.log('fighters', fighters.length)
  return { fetched: Date.now(), battle, tauntDeduction: fgt?.taunt_deduction ?? 0, difmod, dungeons, fighters }
}

/** mulberry32: integer only, so the same seed draws the same numbers everywhere. */
function stream(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function shuffled<T>(list: T[], random: () => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

const STAT_KEYS = [
  'health_min', 'health_max', 'damage_min', 'damage_max', 'taunt_min', 'taunt_max', 'initiative_min', 'initiative_max',
  'attackspeed_min', 'attackspeed_max', 'res_gem', 'res_metal', 'res_air', 'res_fire', 'res_nature', 'res_neutral',
  'classname', 'racename', 'element', 'target', 'abilities',
] as const
const statsOf = (f: RosterFighter): TierStats => Object.fromEntries(STAT_KEYS.map((k) => [k, f.stats[k]])) as unknown as TierStats

const ENEMY_KEYS = [
  'fighter_id', 'classname', 'racename', 'element', 'target', 'specialAbility', 'health', 'max_health', 'damage', 'taunt',
  'initiative', 'attackspeed', 'res_gem', 'res_metal', 'res_air', 'res_fire', 'res_nature', 'res_neutral',
] as const
const trimEnemy = (f: BattleFighter) => Object.fromEntries(ENEMY_KEYS.map((k) => [k, (f as any)[k]])) as unknown as BattleFighter

const isSacrifice = (f: RosterFighter) => (f.stats.abilities ?? []).some((a) => a.ability === 'sacrifice')
const isLive = (f: RosterFighter) =>
  Number(f.active) === 1 && f.owner !== 'sold' && f.stats?.health_max > 0 && Array.isArray(f.stats?.abilities) && !isSacrifice(f)

const TRIAL = 240
const TRIAL_FIGHTS = 200
const MATES = 60
const CANDIDATES = 2600
const SAMPLE = 600
const LINES = 1000
const DEAD = 0.02
/* Enough live fighters for the cut-offs to sit within a win or two of the whole population. */
const CURVE = 8000
const CHECK = 2000
const CHECKPOINTS = [100, 200, 400, 700]

async function main() {
  mkdirSync('node_modules/.cache', { recursive: true })
  const cachePath = 'node_modules/.cache/tier-live.json'
  const live: Live = process.argv.includes('--cached') && existsSync(cachePath) ? JSON.parse(readFileSync(cachePath, 'utf8')) : await fetchLive()
  writeFileSync(cachePath, JSON.stringify(live))

  const now = live.fetched
  const day = new Date(now).toISOString().slice(0, 10)
  const levelMod = Number(live.battle.level_mod) || 1
  const ageDecay = Number(live.battle.age_decay) || 1
  const caps: StatCaps = live.battle.battle_stat_caps ?? DEFAULT_CAPS
  const nftMin = Number(live.battle.dungeon_nft_fighter_min_difficulty ?? 5)
  const difMods = new Map(live.difmod.map((r) => [r.dungeon_difficulty, r.percentage_power]))
  const pool = live.fighters.filter(isLive)
  console.log(`${live.fighters.length} fighters, ${pool.length} live; ${live.dungeons.length} dungeon teams; level_mod ${levelMod}, age_decay ${ageDecay}`)

  const catalogue: Record<string, BattleAbility> = {}
  for (const f of pool) for (const a of f.stats.abilities) if (!catalogue[a.ability]) catalogue[a.ability] = { ...a, locked: 0 }

  const random = stream(0x7e1e2026)
  const benchAt = (d: number, mates: TierStats[], lines: Line[], cuts = { S: 0, A: 0, B: 0, C: 0 }): Bench => ({
    version: '',
    calibrated: day,
    levelMod,
    ageDecay,
    tauntDeduction: live.tauntDeduction,
    caps,
    levelFactor: Math.pow(levelMod, 10),
    difficulty: d,
    enemyFactor: Math.pow(levelMod, d),
    percentPower: difMods.get(d) ?? 100,
    mates,
    dungeons: live.dungeons.map((t) => enemiesAt(t, d, nftMin).map(trimEnemy)),
    lines,
    checkpoints: CHECKPOINTS,
    cuts,
    curve: [],
    abilities: catalogue,
  })
  const D = live.dungeons.length

  /* 2. Strong teammates: brand new, random live teammates, a middling difficulty. */
  const order = shuffled(pool, random)
  const trial = order.slice(0, TRIAL)
  const others = order.slice(TRIAL)
  const tried: { f: RosterFighter; wins: number }[] = []
  for (const [i, f] of trial.entries()) {
    const mates = shuffled(others, random).slice(0, 40).map(statsOf)
    const lines: Line[] = Array.from({ length: TRIAL_FIGHTS }, () => {
      const m = shuffled([...mates.keys()], random).slice(0, 4)
      return [m[0], m[1], m[2], m[3], Math.floor(random() * 5), Math.floor(random() * D), Math.floor(random() * 100)]
    })
    tried.push({ f, wins: measure(openArena(benchAt(8, mates, lines)), statsOf(f), 0, true).score })
    if (i % 40 === 39) console.log(`strong teammates: ${i + 1} of ${TRIAL}`)
  }
  const strong = tried.sort((a, b) => b.wins - a.wins).slice(0, MATES).map((x) => statsOf(x.f))

  /* 3. The difficulty where five strong teammates win closest to half. */
  let d = 8
  let closest = 1
  for (let at = 5; at <= 13; at++) {
    const arena = openArena(benchAt(at, strong, []))
    let wins = 0
    const n = 600
    for (let i = 0; i < n; i++) {
      const team = shuffled([...strong.keys()], random).slice(0, 5)
      const seed = Math.floor(random() * 100)
      const side = team.map((m, slot) => arena.mate[m](seed + 10 * slot))
      if (quickFight(side, arena.dungeon[Math.floor(random() * D)], { tauntDeduction: live.tauntDeduction, caps }).winner === 1) wins++
    }
    console.log(`difficulty ${at}: strong teams win ${((wins / n) * 100).toFixed(1)}%`)
    if (Math.abs(wins / n - 0.5) < closest) {
      closest = Math.abs(wins / n - 0.5)
      d = at
    }
  }
  console.log('difficulty', d)

  /* 4. Candidate fights, cycling through every dungeon team; drop those that tell no one apart. */
  const dungeonOrder = shuffled([...Array(D).keys()], random)
  const candidates: Line[] = Array.from({ length: CANDIDATES }, (_, i) => {
    const m = shuffled([...strong.keys()], random).slice(0, 4)
    return [m[0], m[1], m[2], m[3], Math.floor(random() * 5), dungeonOrder[i % D], Math.floor(random() * 100)]
  })
  const candidateArena = openArena(benchAt(d, strong, candidates))
  const sample = shuffled(pool, random).slice(0, SAMPLE)
  const wonBy = new Array(CANDIDATES).fill(0)
  for (const [i, f] of sample.entries()) {
    const days = ageDays(f.creation_date, now)
    const factor = candidateArena.bench.levelFactor * Math.pow(ageDecay, days * days)
    const roll = rolls(statsOf(f), factor)
    candidates.forEach((line, k) => {
      if (quickFight(lineUp(candidateArena, line, roll), candidateArena.dungeon[line[5]], { tauntDeduction: live.tauntDeduction, caps }).winner === 1) wonBy[k]++
    })
    if (i % 100 === 99) console.log(`sorting fights: ${i + 1} of ${SAMPLE} fighters`)
  }
  const kept = candidates.filter((_, k) => wonBy[k] / SAMPLE > DEAD && wonBy[k] / SAMPLE < 1 - DEAD)
  console.log(`${kept.length} of ${CANDIDATES} fights tell fighters apart`)
  if (kept.length < LINES) throw new Error('Not enough informative fights; raise CANDIDATES')
  const lines = kept.slice(0, LINES)

  /* 5. Every live fighter, every stored fight, at its real age. */
  const full = openArena(benchAt(d, strong, lines))
  const scored: { f: RosterFighter; score: number; days: number }[] = []
  const t0 = Date.now()
  const ranked = shuffled(pool, random).slice(0, CURVE)
  for (const [i, f] of ranked.entries()) {
    const days = ageDays(f.creation_date, now)
    scored.push({ f, days, score: measure(full, statsOf(f), days, true).score })
    if (i % 1000 === 999) console.log(`measuring live fighters: ${i + 1} of ${ranked.length} (${((Date.now() - t0) / 1000).toFixed(0)} s)`)
  }
  const sorted = scored.map((s) => s.score).sort((a, b) => a - b)
  const at = (q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]
  const cuts = { S: at(0.95), A: at(0.85), B: at(0.65), C: at(0.4) }
  const curve = Array.from({ length: 101 }, (_, i) => at(i / 100))
  console.log('cuts', cuts, `(${((Date.now() - t0) / 1000).toFixed(0)} s for ${ranked.length} x ${LINES} fights)`)

  const bench: Bench = { ...benchAt(d, strong, lines, cuts), curve, version: `${day}.${d}.${lines.length}.5-15-35-60` }

  /* 6. The way a browser does it: early stops must not change a letter. */
  const arena = openArena(bench)
  let fights = 0
  let differ = 0
  const t1 = Date.now()
  const byClass = new Map<string, Record<string, number>>()
  const checked = scored.slice(0, CHECK)
  for (const s of checked) {
    const quick = measure(arena, statsOf(s.f), s.days)
    fights += quick.fights
    if (quick.tier !== tierOf(s.score, cuts)) differ++
    const c = byClass.get(s.f.classname) ?? { S: 0, A: 0, B: 0, C: 0, D: 0 }
    c[quick.tier]++
    byClass.set(s.f.classname, c)
  }
  const ms = (Date.now() - t1) / checked.length
  console.log(`early stop: ${(fights / checked.length).toFixed(0)} fights a fighter on average, ${ms.toFixed(1)} ms each; ${differ} of ${checked.length} tiers differ from the full run`)
  for (const [c, n] of [...byClass].sort()) console.log(c.padEnd(14), JSON.stringify(n))

  writeFileSync('src/tier/bench.json', JSON.stringify(slim(bench)))
  /* The page keys its cache by this without loading the bench itself. */
  writeFileSync('src/tier/benchVersion.json', JSON.stringify({ version: bench.version }) + '\n')
  console.log('wrote src/tier/bench.json', bench.version, `${(JSON.stringify(bench).length / 1024).toFixed(0)} KB`)
}

/* Ability fields a fight reads; names, descriptions and roll ranges stay off the bench. */
const ABILITY_KEYS = [
  'ability', 'locked', 'on_fight_start', 'on_attack', 'on_defense', 'bf_target', 'bf_effects', 'if_effects', 'check_condition',
  'condition_target', 'condition_group', 'condition_name', 'condition_minmax', 'condition_value', 'effect_on_condition_count',
  'ignore_res_percent',
]
const EFFECT_KEYS = ['percentflat', 'stat_name', 'value']
const pickKeys = (o: any, keys: string[]) => Object.fromEntries(keys.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]))
const slimAbility = (a: any) => {
  const out = pickKeys(a, ABILITY_KEYS)
  for (const k of ['bf_effects', 'if_effects']) if (Array.isArray(a[k])) out[k] = a[k].map((e: any) => pickKeys(e, EFFECT_KEYS))
  return out
}
export function slim(bench: Bench): Bench {
  return {
    ...bench,
    mates: bench.mates.map((m) => ({ ...m, abilities: m.abilities.map(slimAbility) })),
    dungeons: bench.dungeons.map((t) => t.map((f) => ({ ...f, specialAbility: (f.specialAbility ?? []).map(slimAbility) }))),
    abilities: Object.fromEntries(Object.entries(bench.abilities).map(([k, a]) => [k, slimAbility(a)])),
  } as Bench
}

/* Only when run, not when imported. */
if (process.argv[1]?.includes('tier-calibrate')) {
  main().catch((e) => {
    console.error(e)
    process.exit(1)
  })
}
