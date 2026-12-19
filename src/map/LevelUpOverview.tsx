import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useChainQuery } from '@/chain/useChainQuery'
import { markerIcon, MARKERS } from '@/dungeon/filters'
import { fetchRoster } from '@/dungeon/queries'
import type { RosterFighter } from '@/dungeon/types'
import type { SimFighter } from '@/dungeon/sim'
import { MiniCard } from '@/fight/GildedCards'
import { levelAllPlan, levelChainOf } from '@/fighters/rules'
import { asset } from '@/assets'
import { useConfig } from '@/state/useConfig'
import { useGame } from '@/state/useGame'
import { DIRTIES, levelUpFighters, setFighterMarker } from '@/wharf/actions'
import { useAction } from '@/wharf/useAction'

const EMPTY: RosterFighter[] = []
const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)
const n = (v: number) => v.toLocaleString('en-US')

/* Which markers keep a fighter out of the level-up list, per wallet, in this browser. */
const SKIP_KEY = (wallet: string) => `al.levelup.skip.${wallet}`
function loadSkip(wallet: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(SKIP_KEY(wallet)) ?? '[]')
    return Array.isArray(v) ? v.filter((m) => typeof m === 'string') : []
  } catch {
    return []
  }
}

/**
 * The roster and the skip list behind the rail's level-up tile, shared by the
 * tile's badge and its panel so the two never disagree. The roster is read
 * through the cache (the My Fighters dot reads the same rows); opening the
 * panel asks the chain, because XP arrives from fights on other screens.
 */
export function useLevelUp(wallet: string | null) {
  const levels = useConfig().levels
  const force = useRef(false)
  const query = useChainQuery(
    wallet && `map:roster:${wallet}`,
    () => {
      const fresh = force.current
      force.current = false
      return fetchRoster(wallet!, fresh)
    },
    { deps: ['fighters'] },
  )
  const roster = query.data ?? EMPTY
  const [skip, setSkipState] = useState<string[]>(() => (wallet ? loadSkip(wallet) : []))
  useEffect(() => {
    setSkipState(wallet ? loadSkip(wallet) : [])
  }, [wallet])
  const setSkip = useCallback(
    (next: string[]) => {
      setSkipState(next)
      if (wallet) localStorage.setItem(SKIP_KEY(wallet), JSON.stringify(next))
    },
    [wallet],
  )
  const ready = useMemo(
    () =>
      roster
        .map((f) => ({ f, chain: levelChainOf(f, levels) }))
        .filter((x) => x.chain.steps > 0)
        .sort((a, b) => b.chain.steps - a.chain.steps || b.f.stats.level - a.f.stats.level),
    [roster, levels],
  )
  const shown = useMemo(() => ready.filter((x) => !skip.includes(x.f.marker ?? '')), [ready, skip])
  const refresh = useCallback(() => {
    force.current = true
    return query.reload()
  }, [query])
  return { roster, levels, ready, shown, skip, setSkip, refresh, reload: query.reload, loaded: !!query.data }
}

type LevelUpState = ReturnType<typeof useLevelUp>

/**
 * The map rail's Level up panel: every fighter with the XP for a level, its
 * marker, what it costs, a Level up for that one, and one that levels them
 * all in a single signature. Markers the trainer chooses keep fighters out.
 */
export function LevelUpOverview({ lu }: { lu: LevelUpState }) {
  const session = useGame((s) => s.session)
  const player = useGame((s) => s.player)
  const { busy, error, run } = useAction()
  const [picking, setPicking] = useState<number | null>(null)

  const credits = Number(player?.activestats.credits ?? 0)
  const gems = Number(player?.activestats.gems ?? 0)

  /* Markers the roster carries, with how many, for the skip chips. */
  const used = useMemo(() => {
    const count = new Map<string, number>()
    for (const f of lu.roster) if (f.marker) count.set(f.marker, (count.get(f.marker) ?? 0) + 1)
    /* A skipped marker nobody carries any more still gets its chip, so it can be turned off. */
    for (const m of lu.skip) if (!count.has(m)) count.set(m, 0)
    return [...count].sort((a, b) => b[1] - a[1])
  }, [lu.roster, lu.skip])

  const plan = useMemo(() => levelAllPlan(lu.shown.map((x) => x.f), lu.levels), [lu.shown, lu.levels])
  const left = lu.ready.length - lu.shown.length
  const opts = (action: keyof typeof DIRTIES) => ({ after: lu.refresh, dirties: DIRTIES[action] })

  const afford = (c: { credits: number; gems: number }) => c.credits <= credits && c.gems <= gems

  const levelOne = (f: RosterFighter, chain: { steps: number; credits: number; gems: number }) =>
    run(
      `one:${f.fighter_id}`,
      () =>
        levelUpFighters(session!, Array.from({ length: chain.steps }, () => f.fighter_id), {
          credits: chain.credits,
          gems: chain.gems,
        }),
      chain.steps === 1 ? 'Fighter levelled up.' : `Fighter gained ${chain.steps} levels.`,
      opts('levelUpFighters'),
    )

  const levelAll = () =>
    run(
      'all',
      () => levelUpFighters(session!, plan.ids, { credits: plan.credits, gems: plan.gems }),
      `Gained ${plan.ids.length} level${plan.ids.length === 1 ? '' : 's'} across ${plan.fighters} fighter${plan.fighters === 1 ? '' : 's'}.`,
      opts('levelUpFighters'),
    )

  const mark = (f: RosterFighter, marker: string) => {
    setPicking(null)
    void run(`mark:${f.fighter_id}`, () => setFighterMarker(session!, f.fighter_id, marker), 'Marker set.', opts('setFighterMarker'))
  }

  const cost = (c: { credits: number; gems: number }) => (
    <>
      {c.credits > 0 && (
        <span>
          <img src={asset('/assets/icons/credits.svg')} alt="credits" />
          {n(c.credits)}
        </span>
      )}
      {c.gems > 0 && (
        <span>
          <img src={asset('/assets/icons/gems.svg')} alt="gems" />
          {n(c.gems)}
        </span>
      )}
    </>
  )

  const working = busy !== null

  return (
    <div className="pls">
      <div className="pls__head">
        <span className="arenas__title">Level up</span>
        {lu.shown.length > 0 && <span className="pls__ready">{lu.shown.length} ready</span>}
        <Link className="pls__link" to="/fighters">
          My Fighters ›
        </Link>
      </div>

      {used.length > 0 && (
        <div className="lu-filter" role="group" aria-label="Skip fighters with these markers">
          <span className="lu-filter__lbl">Skip marked</span>
          {used.map(([m, count]) => {
            const on = lu.skip.includes(m)
            return (
              <button
                key={m}
                type="button"
                className={`lu-chip${on ? ' is-on' : ''}`}
                aria-pressed={on}
                onClick={() => lu.setSkip(on ? lu.skip.filter((x) => x !== m) : [...lu.skip, m])}
                title={on ? `Fighters marked ${m} are left out. Tap to include them.` : `Leave out fighters marked ${m}`}
              >
                <img src={markerIcon(m)} alt={m} />
                <b>{count}</b>
              </button>
            )
          })}
        </div>
      )}

      {!lu.loaded ? (
        <p className="pls__wait">Reading your fighters…</p>
      ) : (
        <div className="lu-list">
          {lu.shown.length > 0 && (
            <ul>
              {lu.shown.map(({ f, chain }) => {
                const card = {
                  fighter_id: f.fighter_id,
                  classname: f.classname,
                  racename: f.racename,
                  element: f.element,
                  level: f.stats.level,
                  max_health: 100,
                  team: 1,
                } as unknown as SimFighter
                const can = afford(chain)
                const markerName = f.marker ?? ''
                return (
                  <li key={f.fighter_id} className="lu">
                    <MiniCard fighter={card} health={100} down={false} />
                    <span className="lu__name">
                      <b>{cap(f.racename)}</b>
                      <small>{cap(f.classname)}</small>
                    </span>
                    <span className="lu__lv">
                      <b>
                        {f.stats.level}
                        <i>→</i>
                        {f.stats.level + chain.steps}
                      </b>
                      <em>{chain.steps === 1 ? '1 level' : `${chain.steps} levels`}</em>
                    </span>
                    <button
                      type="button"
                      className="markbtn lu__mark"
                      aria-expanded={picking === f.fighter_id}
                      disabled={!session || working}
                      onClick={() => setPicking((p) => (p === f.fighter_id ? null : f.fighter_id))}
                      title={markerName ? `Marker: ${markerName}` : 'Set a marker'}
                    >
                      <img src={markerIcon(markerName)} alt={markerName || 'no marker'} />
                    </button>
                    <button
                      type="button"
                      className="lu__one"
                      disabled={!session || working || !can}
                      onClick={() => void levelOne(f, chain)}
                      title={can ? 'Level up only this fighter' : 'Not enough to pay for this one'}
                    >
                      <span className="lu__oneword">{busy === `one:${f.fighter_id}` ? '…' : 'Level up'}</span>
                      <span className="lu__onecost">{cost(chain)}</span>
                    </button>
                    {picking === f.fighter_id && (
                      <div className="lu__picker" role="group" aria-label="Marker">
                        {MARKERS.map((m) => (
                          <button
                            type="button"
                            key={m || 'none'}
                            className="markbtn"
                            aria-pressed={markerName === m}
                            disabled={markerName === m}
                            title={m || 'No marker'}
                            onClick={() => mark(f, m)}
                          >
                            <img src={markerIcon(m)} alt={m || 'none'} />
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
          {lu.shown.length === 0 && (
            <p className="pls__quiet lu-none">
              {left > 0 ? 'Every fighter ready is left out by its marker.' : 'Nobody has the XP for a level yet. Fights in dungeons and arenas earn it.'}
            </p>
          )}
          {left > 0 && lu.shown.length > 0 && (
            <p className="lu-skipped">
              {left} more ready, left out by {left === 1 ? 'its' : 'their'} marker
            </p>
          )}
        </div>
      )}

      {(error || plan.ids.length > 0) && (
        <div className="pls__foot">
          {error && <p className="pls__error">{error}</p>}
          {plan.ids.length > 0 && (
            <>
              <button
                type="button"
                className="pl-mine lu-go"
                disabled={!session || working || !afford(plan)}
                onClick={() => void levelAll()}
                title={!session ? 'Connect a wallet to level up' : 'Every level shown, in one signature'}
              >
                <span>{busy === 'all' ? 'Levelling…' : `Level up all ${plan.ids.length}`}</span>
                <span className="pl-mine__sum">{cost(plan)}</span>
              </button>
              {!afford(plan) && <p className="lu-note">You have {n(credits)} credits.</p>}
              {plan.skipped > 0 && (
                <p className="lu-skipped">
                  {plan.skipped} more {plan.skipped === 1 ? 'fighter' : 'fighters'} next time: one signature can only carry so much.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
