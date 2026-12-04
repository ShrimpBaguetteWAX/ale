import { getAllRows, getRow } from '@/chain/client'
import { CONTRACTS } from '@/chain/config'
import { TTL } from '@/chain/cache'
import { historyActions } from '@/chain/history'
import type { Player } from '@/chain/types'

/**
 * Who a player recruited, and what each of them has bought.
 *
 * `recruited_by` sits on each player's own row and `players` has no index on
 * it, so the contract cannot be asked "whose recruiter is X". Reading every
 * row would answer it, but a row is about 14 KB and there are hundreds.
 *
 * Instead the history servers are asked who has signed up since the
 * contract learned to take a recruiter (2026-12-04, 17:16 UTC) — nobody
 * before that can have one — and only those players' rows are read, keeping
 * the ones whose `recruited_by` is this wallet.
 *
 * The history cannot say who recruited whom by itself: every WAX Hyperion
 * tried decodes `signup` without its optional `recruited_by` (`name$`), so
 * the field is simply missing from what they return. The row is the truth
 * anyway — it is what the contract stored. If every history server is down,
 * the whole table is read instead: slow, but the answer stays right.
 *
 * "Gems purchased" is `shop.ale` / `tracking`: the shop adds a pack's gems
 * there on every WAX purchase and nowhere else. The `gems_gained` permstat is
 * no use for this — it counts every gem from anywhere, and a purchase twice
 * (once by the shop, once more by the `gaincur` the shop calls).
 */

/** When `players.ale::signup` started taking `recruited_by`. Nobody before this can have a recruiter. */
export const RECRUIT_SINCE = Date.parse('2026-12-04T17:16:00Z')

export interface Recruit {
  wallet: string
  playertag: string
  avatar: number
  /** `signup_date`, as the chain writes it (UTC, no zone). */
  joined: string
  /** Gems bought with WAX in the shop, lifetime. */
  gems: number
}

type RecruitRow = Pick<Player, 'wallet' | 'playertag' | 'signup_date' | 'recruited_by'> & {
  active_avatar?: number | string
}

const playerRow = (wallet: string, refresh: boolean) =>
  getRow<RecruitRow>(
    { code: CONTRACTS.players, scope: CONTRACTS.players, table: 'players', key: wallet },
    { ttl: TTL.short, refresh },
  )

/**
 * How far back the account page looks: recruits who joined in the past year.
 *
 * It also caps what the page reads. Only the past year's signups are asked
 * for, so the cost stays one year of signups however long the game runs.
 */
export const RECRUIT_WINDOW_MS = 365 * 24 * 60 * 60 * 1000

/** The earliest join that still counts: a year ago, or when recruiting began if that is later. */
export function recruitCutoff(now = Date.now()): number {
  return Math.max(RECRUIT_SINCE, now - RECRUIT_WINDOW_MS)
}

/* `signup_date` arrives without its zone. */
const joinedAt = (s: string | undefined) => Date.parse(s ? (s.endsWith('Z') ? s : s + 'Z') : '')

/** Everyone who signed up since the cutoff, from history. Their rows say who recruited them. */
async function signupsSince(cutoff: number): Promise<string[]> {
  const rows = await historyActions<{ wallet?: string }>(
    { filter: `${CONTRACTS.players}:signup` },
    cutoff,
    Date.now() + 60_000,
  )
  const out = new Set<string>()
  for (const r of rows) if (r.act.data.wallet) out.add(String(r.act.data.wallet))
  return [...out]
}

/** Rows for many wallets, a few at a time so a long list never fires all at once. */
async function rowsFor(wallets: string[], refresh: boolean): Promise<(RecruitRow | undefined)[]> {
  const out: (RecruitRow | undefined)[] = []
  for (let i = 0; i < wallets.length; i += 6) {
    out.push(...(await Promise.all(wallets.slice(i, i + 6).map((w) => playerRow(w, refresh)))))
  }
  return out
}

/** The fallback: every player row, trimmed as it arrives to what this needs. */
async function recruitsFromTable(wallet: string, refresh: boolean): Promise<RecruitRow[]> {
  const rows = await getAllRows<RecruitRow>(
    { code: CONTRACTS.players, scope: CONTRACTS.players, table: 'players' },
    { ttl: TTL.short, refresh, pageDelayMs: 250 },
  )
  return rows
    .filter((r) => r.recruited_by === wallet)
    .map((r) => ({
      wallet: r.wallet,
      playertag: r.playertag,
      signup_date: r.signup_date,
      recruited_by: r.recruited_by,
      active_avatar: r.active_avatar,
    }))
}

/** Lifetime gems bought with WAX, per wallet. One small table, read whole. */
async function gemsBought(refresh: boolean): Promise<Map<string, number>> {
  const rows = await getAllRows<{ wallet: string; gems: number | string }>(
    { code: CONTRACTS.shop, scope: CONTRACTS.shop, table: 'tracking' },
    { ttl: TTL.short, refresh },
  )
  return new Map(rows.map((r) => [String(r.wallet), Number(r.gems ?? 0)]))
}

/** Who this wallet recruited in the past year, newest first. */
export async function fetchRecruits(wallet: string, refresh = false, now = Date.now()): Promise<Recruit[]> {
  const cutoff = recruitCutoff(now)
  let rows: RecruitRow[]
  try {
    const found = await rowsFor(await signupsSince(cutoff), refresh)
    rows = found.filter((r): r is RecruitRow => !!r && r.recruited_by === wallet)
  } catch {
    rows = await recruitsFromTable(wallet, refresh)
  }
  /* The row's own date decides, so the fallback and the edge of the history window agree. */
  rows = rows.filter((r) => joinedAt(r.signup_date) >= cutoff)
  if (rows.length === 0) return []

  const gems = await gemsBought(refresh)
  return rows
    .map((r) => ({
      wallet: String(r.wallet),
      playertag: String(r.playertag ?? ''),
      avatar: Number(r.active_avatar ?? 0),
      joined: String(r.signup_date ?? ''),
      gems: gems.get(String(r.wallet)) ?? 0,
    }))
    .sort((a, b) => b.joined.localeCompare(a.joined))
}

/** Whether a wallet can be named as recruiter: a signed-up player. Answers with their name. */
export async function lookupRecruiter(wallet: string): Promise<{ playertag: string } | null> {
  const row = await playerRow(wallet, false)
  return row ? { playertag: String(row.playertag ?? '') } : null
}
