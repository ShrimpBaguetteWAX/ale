import { beforeEach, describe, expect, it, vi } from 'vitest'

/**
 * Recruit a Friend.
 *
 * The link has to survive the trip through Connect, a recruiter has to be a
 * name the contract would accept, and the list of recruits has to come from
 * what the contract stored — the history only says who to look at.
 */

const history = vi.fn()
const rows = new Map<string, Record<string, unknown>>()
const tracking = [
  { wallet: 'friend.wam', gems: 2300 },
  { wallet: 'other.wam', gems: 999 },
]

vi.mock('@/chain/history', () => ({ historyActions: (...a: unknown[]) => history(...a) }))
vi.mock('@/chain/client', () => ({
  getRow: async ({ key }: { key: string }) => rows.get(key),
  getAllRows: async ({ table }: { table: string }) => (table === 'tracking' ? tracking : [...rows.values()]),
}))

import { captureRef, clearRef, isWaxName, recruitLink, storedRef } from '@/recruit/ref'
import { fetchRecruits } from '@/recruit/queries'

/* As the history servers really return it: without `recruited_by`, which they fail to decode. */
const signup = (wallet: string) => ({
  timestamp: '2026-12-05T10:00:00',
  global_sequence: Math.random(),
  act: { account: 'players.ale', name: 'signup', data: { wallet, playertag: wallet } },
})

describe('the invite link', () => {
  beforeEach(() => clearRef())

  it('points at Signup with the wallet, on whatever domain the game is served', () => {
    expect(recruitLink('abcde.wam', { origin: 'https://new.alienlegends.io', pathname: '/' })).toBe(
      'https://new.alienlegends.io/#/signup?ref=abcde.wam',
    )
  })

  it('keeps the recruiter through the redirect to Connect', () => {
    expect(captureRef(new URLSearchParams('ref=AbCdE.wam'))).toBe('abcde.wam')
    /* Back from Connect, the query string is gone. */
    expect(captureRef(new URLSearchParams(''))).toBe('abcde.wam')
    expect(storedRef()).toBe('abcde.wam')
  })

  it('ignores a ref that is no WAX name', () => {
    expect(captureRef(new URLSearchParams('ref=not a wallet!'))).toBeNull()
    expect(isWaxName('abcde.wam')).toBe(true)
    expect(isWaxName('toolongname123')).toBe(false)
    expect(isWaxName('ends.')).toBe(false)
    expect(isWaxName('UPPER')).toBe(false)
  })
})

describe('fetchRecruits', () => {
  beforeEach(() => {
    rows.clear()
    history.mockReset()
  })

  it('lists who the contract stored as recruited, with the gems each bought', async () => {
    rows.set('friend.wam', {
      wallet: 'friend.wam',
      playertag: 'Friend',
      signup_date: '2026-12-05T10:00:00',
      recruited_by: 'me.wam',
      active_avatar: 7,
    })
    rows.set('newbie.wam', {
      wallet: 'newbie.wam',
      playertag: 'Newbie',
      signup_date: '2026-12-06T10:00:00',
      recruited_by: 'me.wam',
      active_avatar: 0,
    })
    rows.set('x.wam', { wallet: 'x.wam', playertag: 'X', signup_date: '2026-12-05T11:00:00', recruited_by: 'someone.wam' })
    history.mockResolvedValue([signup('friend.wam'), signup('newbie.wam'), signup('x.wam')])

    const list = await fetchRecruits('me.wam')
    expect(list.map((r) => [r.wallet, r.gems])).toEqual([
      ['newbie.wam', 0],
      ['friend.wam', 2300],
    ])
    expect(list[1]).toMatchObject({ playertag: 'Friend', avatar: 7 })
  })

  it('shows only recruits who joined in the past year, and reads only that year of signups', async () => {
    rows.set('old.wam', { wallet: 'old.wam', playertag: 'Old', signup_date: '2027-12-01T10:00:00', recruited_by: 'me.wam' })
    rows.set('new.wam', { wallet: 'new.wam', playertag: 'New', signup_date: '2027-12-20T10:00:00', recruited_by: 'me.wam' })
    history.mockResolvedValue([signup('old.wam'), signup('new.wam')])

    const now = Date.parse('2028-12-10T00:00:00Z')
    const list = await fetchRecruits('me.wam', false, now)
    expect(list.map((r) => r.wallet)).toEqual(['new.wam'])
    /* History is asked from a year back, not from when recruiting began. */
    expect(history.mock.calls[0][1]).toBe(now - 365 * 24 * 60 * 60 * 1000)
  })

  it('keeps only the signups whose stored row names this recruiter', async () => {
    rows.set('friend.wam', { wallet: 'friend.wam', playertag: 'Friend', signup_date: '', recruited_by: 'none' })
    history.mockResolvedValue([signup('friend.wam')])
    expect(await fetchRecruits('me.wam')).toEqual([])
  })

  it('falls back to reading every player when no history server answers', async () => {
    rows.set('friend.wam', {
      wallet: 'friend.wam',
      playertag: 'Friend',
      signup_date: '2026-12-05T10:00:00',
      recruited_by: 'me.wam',
    })
    rows.set('stranger.wam', { wallet: 'stranger.wam', playertag: 'S', signup_date: '', recruited_by: 'none' })
    history.mockRejectedValue(new Error('No history server answered'))
    const list = await fetchRecruits('me.wam')
    expect(list.map((r) => r.wallet)).toEqual(['friend.wam'])
  })
})
