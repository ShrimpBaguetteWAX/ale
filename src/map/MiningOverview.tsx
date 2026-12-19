import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CURRENCY_ICON, CURRENCY_LABEL, CURRENCY_PRECISION } from '@/account/rules'
import type { Player } from '@/chain/types'
import { useChainQuery } from '@/chain/useChainQuery'
import { randomHistoryId } from '@/dungeon/queries'
import { readMinedRewards } from '@/pools/MineCelebration'
import { MineToast, type MineToastState } from '@/pools/MineToast'
import { fetchShardPools, fetchTlmPools } from '@/pools/queries'
import {
  batchPayout,
  isHiddenPool,
  MINE_POWER,
  mineQueue,
  poolAmount,
  poolBoard,
  poolHasMinimum,
  poolPayout,
  type PoolEntry,
} from '@/pools/rules'
import { useGame } from '@/state/useGame'
import { useLazyConfig } from '@/state/useConfig'
import { claimPoolRewards, DIRTIES } from '@/wharf/actions'
import { useAction } from '@/wharf/useAction'

type Cur = 'tlm' | 'shrds'

/**
 * How many reward pools can be mined, from the player row alone: no request,
 * so the map rail can light its pickaxe as often as the row refreshes. The
 * same rule as the pools the Rewards page offers to mine.
 */
export function readyPools(player: Pick<Player, 'reward_power'> | null | undefined): number {
  return (player?.reward_power ?? []).filter(
    (row) =>
      (row.type === 'tlm' || row.type === 'shards') &&
      !isHiddenPool(row.pool) &&
      poolHasMinimum(row.pool) &&
      Number(row.power ?? 0) >= MINE_POWER,
  ).length
}

const EMPTY: never[] = []

/**
 * The map rail's Mining panel: every reward pool, how far to its next mine or
 * how many are waiting, and one button that mines everything ready, TLM and
 * Shards in the same signature, as the victory screen does.
 */
export function MiningOverview({ player }: { player: Player }) {
  const session = useGame((s) => s.session)
  const account = useGame((s) => s.account)
  const names = useLazyConfig('poolNames') ?? EMPTY
  const { busy, error, run } = useAction()
  const [toast, setToast] = useState<MineToastState | null>(null)

  const pools = useChainQuery(
    'map:pools',
    async () => {
      const [tlm, shards] = await Promise.all([fetchTlmPools(), fetchShardPools()])
      return { tlm, shards }
    },
    /* A mine moves the pools as well as the player's power. */
    { deps: ['rewardUsers'] },
  )

  const boards = useMemo(() => {
    if (!pools.data) return null
    const { tlm, shards } = pools.data
    return {
      tlm: poolBoard('tlm', player, tlm, shards, names),
      shrds: poolBoard('shrds', player, tlm, shards, names),
    } as Record<Cur, PoolEntry[]>
  }, [pools.data, player, names])

  const queue = useMemo(() => (boards ? mineQueue([...boards.tlm, ...boards.shrds]) : null), [boards])
  const ready = boards ? [...boards.tlm, ...boards.shrds].filter((e) => e.ready).length : readyPools(player)

  /* What this one signature pays, per currency: never added across them. */
  const sums = useMemo(() => {
    const s: Partial<Record<Cur, number>> = {}
    for (const q of queue?.byPool ?? []) {
      const c: Cur = q.entry.type === 'shards' ? 'shrds' : 'tlm'
      s[c] = (s[c] ?? 0) + q.estimate
    }
    return s
  }, [queue])

  const mine = () => {
    if (!session || !queue?.claims.length) return
    const historyId = randomHistoryId()
    const label = [...new Set(queue.byPool.map((q) => q.entry.label))].join(' · ')
    setToast({ label, times: queue.claims.length, rewards: null })
    let mined = false
    void run('mine', () => claimPoolRewards(session, queue.claims, historyId), '', {
      after: pools.reload,
      dirties: DIRTIES.claimPoolRewards,
      onSettled: () => {
        mined = true
      },
    }).then(async () => {
      if (!mined) {
        setToast(null)
        return
      }
      const rewards = await readMinedRewards(historyId)
      setToast((t) => (t ? { ...t, rewards } : t))
    })
  }

  const row = (e: PoolEntry, cur: Cur) => {
    const places = CURRENCY_PRECISION[cur]
    const icon = <img src={CURRENCY_ICON[cur]} alt="" />
    const times = e.anyAmount ? 1 : e.mines
    const pct = Math.floor(e.progress * 100)
    return (
      <li key={e.pool} className={`pl${e.ready ? ' pl--ready' : ''}`}>
        <span className="pl__name">
          <b>{e.label}</b>
          <small>{CURRENCY_LABEL[cur]}</small>
        </span>
        {e.ready ? (
          <span className="pl__stat is-ready" title={`${times} ${times === 1 ? 'mine' : 'mines'} banked`}>
            <b>{times}</b>
            <span className="pl__pips">
              {Array.from({ length: Math.min(times, 10) }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            <em>{times === 1 ? 'Mine' : 'Mines'}</em>
          </span>
        ) : (
          <span
            className="pl__stat"
            title={`${Math.floor(e.power).toLocaleString('en-US')} of ${MINE_POWER.toLocaleString('en-US')} Reward Power`}
          >
            <b>
              {pct}
              <small>%</small>
            </b>
            <span className="pl__bar">
              <i style={{ width: `${pct}%` }} />
            </span>
            <em>Next mine</em>
          </span>
        )}
        {e.ready ? (
          <span className="pl__pay is-ready" title="What these mines should pay at the pool's balance now">
            {icon}
            <b>{poolAmount(e.anyAmount ? e.payout : batchPayout(e.balance, MINE_POWER, times), places)}</b>
            <small>for {times}</small>
          </span>
        ) : (
          <span className="pl__pay" title="What one mine would pay at the pool's balance now">
            {icon}
            <b>{poolAmount(poolPayout(e.balance, MINE_POWER), places)}</b>
            <small>a mine</small>
          </span>
        )}
      </li>
    )
  }

  const claims = queue?.claims.length ?? 0
  const banked = queue?.banked ?? 0

  return (
    <div className="pls">
      <div className="pls__head">
        <span className="arenas__title">Mining</span>
        {ready > 0 && <span className="pls__ready">{ready} ready</span>}
        <Link className="pls__link" to="/rewards">
          Rewards ›
        </Link>
      </div>
      {!boards ? (
        <p className="pls__wait">{pools.error ? 'The pools could not be read. Try again in a moment.' : 'Reading the pools…'}</p>
      ) : (
        <ul className="pls__list">
          {boards.tlm.map((e) => row(e, 'tlm'))}
          {boards.shrds.map((e) => row(e, 'shrds'))}
        </ul>
      )}
      <div className="pls__foot">
        {error && <p className="pls__error">{error}</p>}
        {claims > 0 ? (
          <button
            type="button"
            className="pl-mine"
            disabled={!session || busy === 'mine'}
            onClick={mine}
            title={
              !session
                ? 'Connect a wallet to mine'
                : banked > claims
                  ? `One signature takes ${claims} mines; the other ${banked - claims} stay for the next`
                  : 'Every ready mine in one signature'
            }
          >
            <span>{busy === 'mine' ? 'Mining…' : `Mine ${banked > claims ? `${claims} of ${banked}` : claims}`}</span>
            <span className="pl-mine__sum">
              {(['tlm', 'shrds'] as Cur[])
                .filter((c) => sums[c])
                .map((c) => (
                  <span key={c}>
                    <img src={CURRENCY_ICON[c]} alt={CURRENCY_LABEL[c]} />~{poolAmount(sums[c]!, CURRENCY_PRECISION[c])}
                  </span>
                ))}
            </span>
          </button>
        ) : (
          boards && <p className="pls__quiet">Nothing to mine yet. Win dungeons and arenas to fill the pools.</p>
        )}
      </div>
      {toast && account && <MineToast state={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
