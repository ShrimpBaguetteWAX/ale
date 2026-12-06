import { describe, expect, it } from 'vitest'
import {
  bracketPoints,
  fightSlots,
  finishes,
  PASS_POINTS,
  passesFrom,
  payoutOrder,
  placeBands,
  prizesOf,
  replay,
  roundName,
  roundSizes,
  seedsFrom,
  stripCells,
  tlmFor,
  waxBands,
  waxFor,
  waxShares,
  winPoints,
  winsAhead,
} from '@/tournament/standings'
import type { TournamentMatchup, TournamentStage } from '@/tournament/types'

const bout = (
  index: number,
  a: [string, string],
  b: [string, string],
  winner: '' | 'player1' | 'player2',
): TournamentMatchup => ({
  index,
  matchup_seed: 1,
  wallet_player1: a[0],
  wallet_player2: b[0],
  gamertag_player1: a[1],
  gamertag_player2: b[1],
  avatar_player1: 0,
  avatar_player2: 0,
  fighter_ids_player1: [],
  fighter_ids_player2: [],
  crew_template_id_player1: 0,
  crew_template_id_player2: 0,
  arms_template_id_player1: 0,
  arms_template_id_player2: 0,
  play_time: '2026-10-24T08:00:00',
  winner,
})

const SHADE: [string, string] = ['1x1ci.wam', 'Shade']
const CRYPT: [string, string] = ['5t14m.c.wam', 'CryptOhioan']
const PEST: [string, string] = ['42lra.wam', 'Pestilentia']
const SHRIMP: [string, string] = ['5thba.wam', 'Shrimp']
const STORAGE: [string, string] = ['szu4g.c.wam', 'Storage']

/* The first real tournament, 2026-10-24: five players, the final still to come. */
const OCT24: TournamentMatchup[][] = [
  [bout(0, SHRIMP, STORAGE, 'player1')],
  [bout(0, SHADE, SHRIMP, 'player1'), bout(1, CRYPT, PEST, 'player1')],
  [bout(0, SHADE, CRYPT, '')],
]

/* The tournament of 5 Dec 2026: fifteen players, tbgo2 on the one free pass, paid out by the chain. */
const w = (wallet: string): [string, string] => [wallet, wallet]
const DEC5: TournamentMatchup[][] = [
  [
    bout(0, w('fkwaa.c.wam'), w('1x1ci.wam'), 'player1'),
    bout(1, w('kqzjg.wam'), w('ylir4.wam'), 'player1'),
    bout(2, w('onabs.wam'), w('.cxaa.c.wam'), 'player1'),
    bout(3, w('2y3ri.wam'), w('nubrain12345'), 'player1'),
    bout(4, w('frdb2.wam'), w('r3ebc.wam'), 'player2'),
    bout(5, w('xtnr2.wam'), w('kzye1ciaalqd'), 'player1'),
    bout(6, w('lhc.o.c.wam'), w('4rybc.wam'), 'player2'),
  ],
  [
    bout(0, w('tbgo2.c.wam'), w('r3ebc.wam'), 'player2'),
    bout(1, w('fkwaa.c.wam'), w('4rybc.wam'), 'player1'),
    bout(2, w('kqzjg.wam'), w('xtnr2.wam'), 'player2'),
    bout(3, w('onabs.wam'), w('2y3ri.wam'), 'player2'),
  ],
  [bout(0, w('fkwaa.c.wam'), w('r3ebc.wam'), 'player1'), bout(1, w('2y3ri.wam'), w('xtnr2.wam'), 'player2')],
  [bout(0, w('fkwaa.c.wam'), w('xtnr2.wam'), 'player1')],
]

describe('roundSizes', () => {
  it('cuts the field to a power of two, then halves it', () => {
    expect(roundSizes(5)).toEqual([1, 2, 1])
    expect(roundSizes(12)).toEqual([4, 4, 2, 1])
    expect(roundSizes(16)).toEqual([8, 4, 2, 1])
    expect(roundSizes(23)).toEqual([7, 8, 4, 2, 1])
    expect(roundSizes(2)).toEqual([1])
  })
  it('adds up to one fight fewer than players', () => {
    for (let n = 2; n <= 200; n++) {
      expect(roundSizes(n).reduce((a, b) => a + b, 0)).toBe(n - 1)
    }
  })
  it('has nothing for a field too small to fight', () => {
    expect(roundSizes(1)).toEqual([])
  })
})

describe('roundName', () => {
  it('counts back from the final', () => {
    expect(roundName(3, 4, true)).toBe('Final')
    expect(roundName(2, 4, true)).toBe('Semi-finals')
    expect(roundName(1, 4, true)).toBe('Quarter-finals')
    expect(roundName(0, 4, true)).toBe('Opening round')
  })
  it('calls a first round with no free passes by its size', () => {
    expect(roundName(0, 4, false)).toBe('Round of 16')
    expect(roundName(1, 7, false, true)).toBe('R64')
  })
})

describe('fightSlots', () => {
  it('splits the window into one slot a fight, in order', () => {
    const start = Date.parse('2026-10-24T08:00:00Z')
    const slots = fightSlots(5, start, 43200)
    const iso = slots.map((r) => r.map((t) => new Date(t).toISOString().slice(11, 16)))
    /* What the chain stamped on the real one: 08:00, 11:00, 14:00, 17:00 UTC. */
    expect(iso).toEqual([['08:00'], ['11:00', '14:00'], ['17:00']])
  })
})

describe('replay', () => {
  it('reproduces the points the chain holds for the first tournament', () => {
    const passes = passesFrom(OCT24, [])
    expect(passes.map((p) => p.tag).sort()).toEqual(['CryptOhioan', 'Pestilentia', 'Shade'])
    const runs = replay(OCT24, passes)
    const pts = Object.fromEntries([...runs.values()].map((r) => [r.tag, r.points]))
    /* A pass and an opening win are one point each; a second-round win adds three. */
    expect(pts).toEqual({ Shade: 4, CryptOhioan: 4, Pestilentia: 1, Shrimp: 1, Storage: 0 })
  })
  it('gives the same points to everyone who goes out in the same round', () => {
    /* 5 Dec: r3ebc and 2y3ri both went out in the semi-finals and were both paid 1.0636 TLM. */
    const runs = replay(DEC5, passesFrom(DEC5, []))
    const pts = Object.fromEntries([...runs.values()].map((r) => [r.wallet, r.points]))
    expect(pts).toMatchObject({ 'fkwaa.c.wam': 16, 'xtnr2.wam': 9, 'r3ebc.wam': 4, '2y3ri.wam': 4 })
    expect(['tbgo2.c.wam', 'kqzjg.wam', 'onabs.wam', '4rybc.wam'].map((w) => pts[w])).toEqual([1, 1, 1, 1])
    expect(runs.get('tbgo2.c.wam')!.pass).toBe(true)
    expect(['1x1ci.wam', 'ylir4.wam', '.cxaa.c.wam', 'nubrain12345', 'frdb2.wam', 'kzye1ciaalqd', 'lhc.o.c.wam'].map((w) => pts[w])).toEqual([0, 0, 0, 0, 0, 0, 0])
  })
  it('records who beat whom', () => {
    const runs = replay(OCT24, passesFrom(OCT24, []))
    const shrimp = runs.get(SHRIMP[0])!
    expect(shrimp.outIn).toBe(1)
    expect(shrimp.lostTo?.tag).toBe('Shade')
    expect(shrimp.beat.map((b) => b.who.tag)).toEqual(['Storage'])
    expect(runs.get(SHADE[0])!.outIn).toBeNull()
  })
  it('falls back to the given passes before the second round is drawn', () => {
    const passes = passesFrom([OCT24[0]], [{ wallet: SHADE[0], tag: 'Shade', avatar: 0 }])
    expect(passes.map((p) => p.tag)).toEqual(['Shade'])
  })
})

describe('seedsFrom', () => {
  it('reads every seed of 5 Dec off the draw', () => {
    const seeds = seedsFrom(DEC5, 15, roundSizes(15), passesFrom(DEC5, []))
    const bySeed = [...seeds.entries()].sort((a, b) => a[1] - b[1]).map(([w]) => w)
    /* The order the signup scores gave: 650, 640, 480, 280 … and ties by signup time. */
    expect(bySeed).toEqual([
      'tbgo2.c.wam', 'fkwaa.c.wam', 'kqzjg.wam', 'onabs.wam', '2y3ri.wam', 'frdb2.wam', 'xtnr2.wam', 'lhc.o.c.wam',
      '4rybc.wam', 'kzye1ciaalqd', 'r3ebc.wam', 'nubrain12345', '.cxaa.c.wam', 'ylir4.wam', '1x1ci.wam',
    ])
  })
  it('orders several free passes by the second round', () => {
    /* Six players: seeds 1 and 2 pass; 3 v 6 and 4 v 5 open. The second round is drawn by seed. */
    const six: TournamentMatchup[][] = [
      [bout(0, w('s3'), w('s6'), 'player1'), bout(1, w('s4'), w('s5'), 'player2')],
      [bout(0, w('s1'), w('s5'), ''), bout(1, w('s2'), w('s3'), '')],
    ]
    const passes = [{ wallet: 's2', tag: '', avatar: 0 }, { wallet: 's1', tag: '', avatar: 0 }]
    const seeds = seedsFrom(six, 6, roundSizes(6), passes)
    expect(['s1', 's2', 's3', 's4', 's5', 's6'].map((x) => seeds.get(x))).toEqual([1, 2, 3, 4, 5, 6])
  })
  it('knows nothing before the draw', () => {
    expect(seedsFrom([], 15, roundSizes(15), []).size).toBe(0)
  })
})

describe('placeBands', () => {
  it('lets players level on points share their places', () => {
    const order = payoutOrder([
      { wallet: 'champ', points: 16 },
      { wallet: 'second', points: 9 },
      { wallet: 'r3ebc.wam', points: 4 },
      { wallet: '2y3ri.wam', points: 4 },
      { wallet: 'q', points: 1 },
    ])
    const bands = placeBands(order)
    expect(bands.get('2y3ri.wam')).toEqual({ from: 3, to: 4 })
    expect(bands.get('r3ebc.wam')).toEqual({ from: 3, to: 4 })
    expect(bands.get('champ')).toEqual({ from: 1, to: 1 })
    expect(bands.get('q')).toEqual({ from: 5, to: 5 })
  })
})

describe('payoutOrder', () => {
  it('puts most points first, and breaks ties by wallet', () => {
    const rows = [
      { wallet: 'b.wam', points: 1 },
      { wallet: 'c.wam', points: 22 },
      { wallet: 'a.wam', points: 1 },
    ]
    expect(payoutOrder(rows).map((r) => r.wallet)).toEqual(['c.wam', 'a.wam', 'b.wam'])
  })
})

describe('prizes', () => {
  const stage = {
    wax_rewards: '2195.07044119 WAX',
    tlm_rewards: '4.8904 TLM',
    rounds: 3,
  } as TournamentStage

  it('shares WAX in 48ths by place', () => {
    expect([1, 2, 3, 4, 5, 8, 9, 16, 17].map(waxShares)).toEqual([16, 8, 4, 4, 2, 2, 1, 1, 0])
    const prizes = prizesOf(stage)
    expect(waxFor(prizes, 1)).toBeCloseTo(731.69, 2)
    expect(waxFor(prizes, 2)).toBeCloseTo(365.85, 2)
  })
  it('pays TLM per point over the points a full bracket hands out', () => {
    /* R = 3: 4·1 + 2·3 + 1·5 = 15, as the contract divides it. */
    expect(bracketPoints(3)).toBe(15)
    expect(bracketPoints(4)).toBe(37)
    expect(prizesOf(stage).perPoint).toBeCloseTo(0.326, 4)
  })
  it('matches what the chain paid on 5 Dec, to the unit', () => {
    const dec5 = prizesOf({ wax_rewards: '11210.75815633 WAX', tlm_rewards: '9.8389 TLM', rounds: 4 } as TournamentStage)
    expect([16, 9, 4, 1, 0].map((p) => tlmFor(dec5, p))).toEqual([4.2544, 2.3931, 1.0636, 0.2659, 0])
    expect(waxFor(dec5, 1)).toBe(3736.91938544)
    expect(waxFor(dec5, 9)).toBe(233.55746159)
    /* nubrain12345 was on a trial account: 23.35574615 WAX. */
    expect(waxFor(dec5, 9, true)).toBe(23.35574615)
    expect(tlmFor(dec5, 1, true)).toBe(0.0265)
  })
  it('pays the champion of a one-round tournament no TLM, as the contract does', () => {
    const one = prizesOf({ wax_rewards: '10.00000000 WAX', tlm_rewards: '1.0000 TLM', rounds: 1 } as TournamentStage)
    expect(tlmFor(one, 1)).toBe(0)
  })
  it('cuts the WAX places to the field', () => {
    expect(waxBands(5)).toEqual([
      { from: 1, to: 1, shares: 16 },
      { from: 2, to: 2, shares: 8 },
      { from: 3, to: 4, shares: 4 },
      { from: 5, to: 5, shares: 2 },
    ])
  })
})

describe('winsAhead', () => {
  it('adds 1, 3, 5, 7… a win at a time', () => {
    expect(winsAhead(0, 0, 4).map((s) => s.points)).toEqual([1, 4, 9, 16])
    /* A free pass is the opening win already: the same road from there. */
    expect(winsAhead(PASS_POINTS, 1, 4).map((s) => s.points)).toEqual([4, 9, 16])
  })
  it('follows however many rounds the tournament has', () => {
    expect(Array.from({ length: 20 }, (_, r) => winPoints(r))).toEqual(
      [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39],
    )
    expect(winsAhead(0, 0, 20)[19].points).toBe(400)
  })
})

describe('finishes', () => {
  it('lists every way 5 Dec could end, with its places and players', () => {
    const rows = finishes(4, 15, roundSizes(15))
    expect(rows.map((f) => [f.round, f.from, f.to, f.players, f.points])).toEqual([
      [null, 1, 1, 1, 16],
      [3, 2, 2, 1, 9],
      [2, 3, 4, 2, 4],
      [1, 5, 8, 4, 1],
      [0, 9, 15, 7, 0],
    ])
  })
  it("puts a small field's opening-round losers in the band their places fall in", () => {
    /* Six players: two opening fights, two passes; the opening losers are 5th–6th. */
    expect(finishes(3, 6, roundSizes(6)).map((f) => [f.from, f.to, f.players])).toEqual([
      [1, 1, 1],
      [2, 2, 1],
      [3, 4, 2],
      [5, 6, 2],
    ])
  })
  it('grows with the rounds: a big field has a row for every round', () => {
    const rows = finishes(7, 100, roundSizes(100))
    expect(rows).toHaveLength(8)
    expect(rows[rows.length - 1]).toMatchObject({ round: 0, from: 65, to: 100, points: 0 })
    expect(rows[rows.length - 2]).toMatchObject({ round: 1, from: 33, to: 64, points: 1 })
  })
})

describe('stripCells', () => {
  const items = Array.from({ length: 10 }, (_, i) => i)
  it('shows everything when it fits', () => {
    expect(stripCells(items.slice(0, 6), 2).map((c) => c.item)).toEqual([0, 1, 2, 3, 4, 5])
  })
  it('never grows past its columns, folding both ends', () => {
    const cells = stripCells(items, 5)
    expect(cells).toHaveLength(6)
    expect(cells[0].more).toEqual({ count: 4, side: 'before', first: 3 })
    expect(cells.slice(1, 5).map((c) => c.item)).toEqual([4, 5, 6, 7])
    expect(cells[5].more).toEqual({ count: 2, side: 'after', first: 8 })
  })
  it('keeps the focus in view at either end', () => {
    expect(stripCells(items, 0).map((c) => c.item).slice(0, 5)).toEqual([0, 1, 2, 3, 4])
    const end = stripCells(items, 9)
    expect(end[end.length - 1].item).toBe(9)
    expect(end[0].more?.side).toBe('before')
  })
})
