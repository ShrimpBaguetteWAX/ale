import { useCallback, useEffect, useState } from 'react'
import type { CapturedArena } from '@/arena/queries'

/**
 * Arenas taken from the trainer since they last looked.
 *
 * The chain only says which arenas a wallet holds now (`arenacap`), not which
 * it used to, so this browser remembers: every arena seen held is added to a
 * per-wallet list, and the list is cut back to what is held only when the
 * trainer opens the Arenas list. Whatever is on the list and no longer held
 * was taken from them. Retaking one takes it off by itself.
 *
 * Keys are `planet.land_id`, as the Arenas list keys its rows.
 */
const KEY = (wallet: string) => `al.arenas.held.${wallet}`
export const arenaKey = (a: { planet: string; land_id: string }) => `${a.planet}.${a.land_id}`

function load(wallet: string): string[] | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY(wallet)) ?? 'null')
    return Array.isArray(v) ? v.filter((k) => typeof k === 'string') : null
  } catch {
    return null
  }
}
function save(wallet: string, keys: string[]) {
  try {
    localStorage.setItem(KEY(wallet), JSON.stringify(keys))
  } catch {
    /* Private mode or full: the badge just will not remember. */
  }
}

/**
 * `held` must be the answer for `wallet`, or null while it is not in yet: an
 * empty list from before the read would read as every arena lost.
 */
export function useLostArenas(wallet: string, held: CapturedArena[] | null) {
  const [lost, setLost] = useState<string[]>([])

  useEffect(() => {
    if (!wallet || !held) return
    const now = held.map(arenaKey)
    const before = load(wallet)
    /* First visit: start from what is held, nothing lost. */
    const known = before ? [...new Set([...before, ...now])] : now
    save(wallet, known)
    const holding = new Set(now)
    setLost(known.filter((k) => !holding.has(k)))
  }, [wallet, held])

  /* The trainer has seen them: start again from what is held now. */
  const seen = useCallback(() => {
    if (!wallet || !held) return
    save(wallet, held.map(arenaKey))
    setLost([])
  }, [wallet, held])

  return { lost, seen }
}
