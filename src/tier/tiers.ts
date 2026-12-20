/**
 * Tiers for the cards: asked for by whoever shows a fighter, measured in
 * workers, remembered in this browser.
 *
 * A tier depends only on what a fight reads off the fighter (its stats,
 * abilities, class, race, element, target), its age in days and the bench,
 * so that is the key - not the fighter id. A fighter that ascends gets a new
 * key; one that changes hands keeps its tier; the same recruit stats measured
 * in two taverns are measured once.
 *
 * Age moves a fighter's tier once a day at most. Until today's is measured,
 * the card keeps the last one it had, so nothing flickers to a dash and back.
 *
 * Measured first: the recruit being revealed, then cards on screen, then the
 * rest of the page. Nothing is handed out while the tab is hidden.
 */
import version from './benchVersion.json'
import type { Tier, TierStats } from './measure'
import type { TierDone, TierJob } from './tier.worker'

export const BENCH_VERSION: string = version.version

/** Lower goes first. */
export const PRIORITY = { reveal: 0, visible: 1, offscreen: 2 } as const

export interface Known {
  tier: Tier
  score: number
  /** Measured for today's age; false while an older day's tier stands in. */
  current: boolean
}

/* ---------- the key ---------- */

const FIELDS = [
  'health_min', 'health_max', 'damage_min', 'damage_max', 'taunt_min', 'taunt_max', 'initiative_min', 'initiative_max',
  'attackspeed_min', 'attackspeed_max', 'res_gem', 'res_metal', 'res_air', 'res_fire', 'res_nature', 'res_neutral',
  'classname', 'racename', 'element', 'target', 'abilities',
] as const

/** Just the fields a fight reads, so nothing else travels to the worker or into the key. */
export function tierStats(s: TierStats): TierStats {
  return Object.fromEntries(FIELDS.map((k) => [k, s[k]])) as unknown as TierStats
}

/* cyrb53: a fast 53-bit string hash; collisions are not a concern at this size. */
function hash(text: string): string {
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 2654435761)
    h2 = Math.imul(h2 ^ c, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)
}

const prints = new WeakMap<object, string>()
export function fingerprint(stats: TierStats): string {
  let p = prints.get(stats)
  if (!p) {
    p = hash(JSON.stringify(FIELDS.map((k) => stats[k])))
    prints.set(stats, p)
  }
  return p
}

const keyOf = (print: string, days: number) => `${print}:${days}`

/* ---------- what is known ---------- */

const known = new Map<string, { tier: Tier; score: number }>()
/** The newest day measured per fingerprint, for standing in until today's is ready. */
const latest = new Map<string, number>()
const listeners = new Set<() => void>()
let changes = 0

export function subscribe(fn: () => void): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
export const changeCount = () => changes

let notifyQueued = false
function notify() {
  if (notifyQueued) return
  notifyQueued = true
  queueMicrotask(() => {
    notifyQueued = false
    changes++
    for (const fn of listeners) fn()
  })
}

function remember(key: string, tier: Tier, score: number) {
  known.set(key, { tier, score })
  const [print, d] = key.split(':')
  const days = Number(d)
  if ((latest.get(print) ?? -1) < days) latest.set(print, days)
}

export function lookup(stats: TierStats, days: number): Known | null {
  const print = fingerprint(stats)
  const today = known.get(keyOf(print, days))
  if (today) return { ...today, current: true }
  const last = latest.get(print)
  const stand = last === undefined ? undefined : known.get(keyOf(print, last))
  return stand ? { ...stand, current: false } : null
}

/* ---------- kept in this browser ---------- */

const DB = 'ale-tiers'
const STORE = 'tiers'
/** Entries not seen for this long are dropped at startup. */
const KEEP_MS = 30 * 86_400_000

let db: Promise<IDBDatabase | null> | null = null
function openDb(): Promise<IDBDatabase | null> {
  db ??= new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') return resolve(null)
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => resolve(null)
  })
  return db
}

interface Stored {
  version: string
  tier: Tier
  score: number
  at: number
}

/** Everything kept from earlier visits, read once; old benches and stale entries are dropped. */
const loaded: Promise<void> = (async () => {
  const d = await openDb()
  if (!d) return
  await new Promise<void>((resolve) => {
    const tx = d.transaction(STORE, 'readwrite')
    const store = tx.objectStore(STORE)
    const cursor = store.openCursor()
    const cutoff = Date.now() - KEEP_MS
    cursor.onsuccess = () => {
      const c = cursor.result
      if (!c) return
      const v = c.value as Stored
      if (v.version !== BENCH_VERSION || v.at < cutoff) c.delete()
      else remember(String(c.key), v.tier, v.score)
      c.continue()
    }
    tx.oncomplete = () => resolve()
    tx.onerror = () => resolve()
  })
  notify()
})()

let pendingWrites: [string, Stored][] = []
let writeTimer = 0
function persist(key: string, tier: Tier, score: number) {
  pendingWrites.push([key, { version: BENCH_VERSION, tier, score, at: Date.now() }])
  if (writeTimer) return
  writeTimer = window.setTimeout(async () => {
    writeTimer = 0
    const batch = pendingWrites
    pendingWrites = []
    const d = await openDb()
    if (!d) return
    const tx = d.transaction(STORE, 'readwrite')
    for (const [k, v] of batch) tx.objectStore(STORE).put(v, k)
  }, 500)
}

/* ---------- the queue and the workers ---------- */

interface Job extends TierJob {
  priority: number
  /** How many cards are waiting on it; a job nobody waits for is dropped. */
  wanted: number
}

const queue = new Map<string, Job>()
const running = new Set<string>()
const idle: Worker[] = []
let workers: Worker[] | null = null

function poolSize(): number {
  const cores = navigator.hardwareConcurrency || 4
  const nav = navigator as Navigator & { deviceMemory?: number }
  const phone = matchMedia?.('(pointer: coarse)').matches || (nav.deviceMemory ?? 8) <= 4
  return Math.max(1, Math.min(phone ? 2 : 4, cores - 1))
}

function startWorkers(): boolean {
  if (workers) return workers.length > 0
  workers = []
  if (typeof Worker === 'undefined') return false
  for (let i = 0; i < poolSize(); i++) {
    const w = new Worker(new URL('./tier.worker.ts', import.meta.url), { type: 'module' })
    w.onmessage = (e: MessageEvent<TierDone>) => {
      const { key, tier, score, version: v } = e.data
      running.delete(key)
      if (v === BENCH_VERSION) {
        remember(key, tier as Tier, score)
        persist(key, tier as Tier, score)
        notify()
      }
      idle.push(w)
      dispatch()
    }
    w.onerror = () => {
      idle.push(w)
      dispatch()
    }
    workers.push(w)
    idle.push(w)
  }
  return true
}

function dispatch() {
  if (typeof document !== 'undefined' && document.hidden) return
  while (idle.length && queue.size) {
    let next: Job | null = null
    for (const j of queue.values()) if (!next || j.priority < next.priority) next = j
    if (!next) return
    queue.delete(next.key)
    running.add(next.key)
    const job: TierJob = { key: next.key, stats: next.stats, days: next.days }
    idle.pop()!.postMessage(job)
  }
}

if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => dispatch())

/**
 * Ask for a fighter's tier at an age. Returns a release: call it when the
 * card goes away, or to re-ask at another priority.
 */
export function want(stats: TierStats, days: number, priority: number): () => void {
  const key = keyOf(fingerprint(stats), days)
  if (known.has(key) || running.has(key)) return () => {}
  let job = queue.get(key)
  if (job) {
    job.wanted++
    job.priority = Math.min(job.priority, priority)
  } else {
    job = { key, stats: tierStats(stats), days, priority, wanted: 1 }
    queue.set(key, job)
  }
  const mine = job
  void loaded.then(() => {
    /* Known from an earlier visit after all. */
    if (known.has(key)) queue.delete(key)
    if (startWorkers()) dispatch()
  })
  return () => {
    mine.wanted--
    if (mine.wanted <= 0 && queue.get(key) === mine) queue.delete(key)
  }
}
