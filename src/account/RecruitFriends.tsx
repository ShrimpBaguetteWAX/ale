import { useMemo, useState } from 'react'
import type { Player } from '@/chain/types'
import { avatarArt } from '@/account/rules'
import { GameImg } from '@/components/GameImg'
import { useChainQuery, type ChainQuery } from '@/chain/useChainQuery'
import { RECRUIT_WINDOW_MS, fetchRecruits, type Recruit } from '@/recruit/queries'
import { recruitLink } from '@/recruit/ref'
import { formatNumber } from '@/format'
import { asset } from '@/assets'

const UNKNOWN_AVATAR = asset('/assets/avatar/unknown.webp')
const GEMS = asset('/assets/icons/gems.svg')

/**
 * Who this wallet recruited in the past year.
 *
 * A hook of its own so the desktop can read it once for both places that
 * show it — the identity card's "Earned from friends" and this tab.
 */
export function useRecruits(wallet: string): ChainQuery<Recruit[]> {
  return useChainQuery(`recruits:${wallet}`, () => fetchRecruits(wallet), { deps: ['player'] })
}

/**
 * What the recruiter has been paid for one recruit.
 *
 * `shop.ale` pays 10% of each WAX gem pack, floored, and every pack is a
 * multiple of 10 gems, so a tenth of what the recruit bought is exact. A
 * recruit can only buy once signed up, so all of it falls in their year.
 */
export const earnedFrom = (r: Pick<Recruit, 'gems'>) => Math.floor(r.gems / 10)

/**
 * Recruit a Friend — "The promise" from mockups/recruit-a-friend.html.
 *
 * The deal comes first, in the Shop's gold: 10% of every gem pack a friend
 * buys, for a year from their signup, straight into your gems, at no cost
 * to them — exactly what `shop.ale` pays, and nothing it doesn't. Then the
 * link, four plain perks, what it has paid so far, and each friend with what
 * they bought and what that paid you.
 */
export function RecruitFriends({
  player,
  phone,
  recruits: given,
}: {
  player: Player
  phone: boolean
  /** Already read by the page; when absent the tab reads it itself. */
  recruits?: ChainQuery<Recruit[]>
}) {
  const link = useMemo(() => recruitLink(player.wallet), [player.wallet])
  const own = useChainQuery(
    given ? null : `recruits:${player.wallet}`,
    () => fetchRecruits(player.wallet),
    { deps: ['player'] },
  )
  const recruits = given ?? own
  const [copied, setCopied] = useState(false)
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* No clipboard (old browser, insecure origin): the field is selectable by hand. */
    }
  }
  const share = () => {
    void navigator
      .share({ title: 'Alien Legends', text: 'Become a trainer in Alien Legends', url: link })
      .catch(() => {})
  }

  const list = recruits.data ?? []
  const bought = list.reduce((n, r) => n + r.gems, 0)
  const earned = list.reduce((n, r) => n + earnedFrom(r), 0)
  const ready = !!recruits.data
  const count = (n: number) => (ready ? formatNumber(n) : '…')

  return (
    <div className={`recruit${phone ? ' recruit--phone' : ''}`}>
      <section className="recruit__promise">
        <div className="recruit__pitch">
          <div className="recruit__kick">Recruit a Friend</div>
          <h2 className="recruit__headline">
            Earn <em>10%</em> of all gems{phone ? ' ' : <br />}your friends buy
          </h2>
          <p className="recruit__lead">
            {phone
              ? 'For a year after they join, every gem pack they buy also drops 10% into your gems. It costs them nothing.'
              : 'Bring a friend into Alien Legends. For a whole year after they join, every gem pack they buy also drops 10% into your gems — automatically, and it costs them nothing.'}
          </p>
          <div className="recruit__url">
            <input
              className="input mono"
              readOnly
              value={link}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Your recruit link"
            />
            <button type="button" className="btn btn--gold" onClick={() => void copy()}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
              {copied ? 'Copied' : 'Copy link'}
            </button>
            {phone && canShare && (
              <button type="button" className="btn btn--ghost" onClick={share}>
                Share
              </button>
            )}
          </div>
        </div>
        {!phone && (
          <div className="recruit__ten" aria-hidden="true">
            <b>10%</b>
            <span>
              <img src={GEMS} alt="" />
              of their gems
            </span>
            <small>for 12 months</small>
          </div>
        )}
      </section>

      <div className="recruit__perks">
        <div className="recruit__perk">
          <span className="recruit__ic">
            <img src={GEMS} alt="" />
          </span>
          <b>10% of their gems</b>
          <span>{phone ? '1,100 bought → 110 for you' : 'A friend buys 1,100 gems, you get 110 on top.'}</span>
        </div>
        <div className="recruit__perk">
          <span className="recruit__ic">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
          </span>
          <b>For a full year</b>
          <span>{phone ? 'From their signup' : 'Counted from the day they sign up.'}</span>
        </div>
        <div className="recruit__perk">
          <span className="recruit__ic">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />
            </svg>
          </span>
          <b>No manual claim necessary</b>
          <span>{phone ? 'Straight into your gems' : 'Lands in your gems the moment they buy.'}</span>
        </div>
        <div className="recruit__perk">
          <span className="recruit__ic">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />
            </svg>
          </span>
          <b>{phone ? 'Free for them' : 'Free for your friend'}</b>
          <span>{phone ? 'They get every gem' : 'They still get every gem they pay for.'}</span>
        </div>
      </div>

      <div className="recruit__sums">
        <span>
          <small>{phone ? 'Friends' : 'Friends · past year'}</small>
          <b className="mono">{count(list.length)}</b>
        </span>
        {!phone && (
          <span>
            <small>Gems they bought</small>
            <b className="mono">
              <img src={GEMS} alt="" />
              {count(bought)}
            </b>
          </span>
        )}
        <span className="is-earned">
          <small>You earned</small>
          <b className="mono">
            <img src={GEMS} alt="" />
            {count(earned)}
          </b>
        </span>
      </div>

      {phone ? (
        <div className="rsheet__cap">Your friends</div>
      ) : (
        <h2 className="drew__cap">
          Your friends
          <span>newest first · each pays you for a year from joining</span>
        </h2>
      )}
      {recruits.error && !recruits.data ? (
        <div className="alert alert--error">Your friends could not be read just now. {recruits.error}</div>
      ) : !ready ? (
        <p className="rsheet__hint">Looking up your friends…</p>
      ) : list.length === 0 ? (
        <p className="rsheet__hint recruit__empty">
          Nobody yet. Friends who sign up through your link show up here for a year, with what they buy and what it
          paid you.
        </p>
      ) : (
        <div className="recruit__list">
          {list.map((r) => (
            <div className="recruit__row" key={r.wallet}>
              <GameImg
                className="recruit__av"
                src={r.avatar > 0 ? avatarArt(r.avatar) : UNKNOWN_AVATAR}
                fallback={UNKNOWN_AVATAR}
                alt=""
              />
              <span className="recruit__who">
                <b>{r.playertag || r.wallet}</b>
                <small>
                  {phone ? (
                    <>
                      bought {formatNumber(r.gems)} · until {dateLabel(r.joined, RECRUIT_WINDOW_MS)}
                    </>
                  ) : (
                    <>
                      <span className="mono">{r.wallet}</span> · joined {dateLabel(r.joined)} · until{' '}
                      {dateLabel(r.joined, RECRUIT_WINDOW_MS)}
                    </>
                  )}
                </small>
              </span>
              {!phone && (
                <span className="recruit__col">
                  <span className={`recruit__gems mono${r.gems > 0 ? '' : ' is-none'}`}>
                    <img src={GEMS} alt="" />
                    {formatNumber(r.gems)}
                  </span>
                  <small>bought</small>
                </span>
              )}
              <span className="recruit__col is-earned">
                <span className={`recruit__gems mono${r.gems > 0 ? '' : ' is-none'}`}>
                  <img src={GEMS} alt="" />
                  {formatNumber(earnedFrom(r))}
                </span>
                <small>you earned</small>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/*
   "2026-12-04T17:30:00" (UTC, no zone) as a reader's date. `after` moves it
   on: a recruit's year, and so their place on this list, ends one window
   past the day they joined.
*/
function dateLabel(joined: string, after = 0): string {
  const t = Date.parse(joined.endsWith('Z') ? joined : joined + 'Z') + after
  if (!Number.isFinite(t)) return '—'
  return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}
