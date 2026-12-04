import { useMemo, useState } from 'react'
import type { Player } from '@/chain/types'
import { avatarArt } from '@/account/rules'
import { GameImg } from '@/components/GameImg'
import { useChainQuery } from '@/chain/useChainQuery'
import { RECRUIT_WINDOW_MS, fetchRecruits } from '@/recruit/queries'
import { recruitLink } from '@/recruit/ref'
import { formatNumber } from '@/format'
import { asset } from '@/assets'

const UNKNOWN_AVATAR = asset('/assets/avatar/unknown.webp')
const GEMS = asset('/assets/icons/gems.svg')

/**
 * Recruit a Friend: the link to hand out, and who came in through it.
 *
 * The link opens Signup with this wallet locked in as recruiter, and the
 * contract writes it onto the new player's row for good. The list is read
 * back from those rows — see `recruit/queries.ts` for how without crawling
 * every player — with the gems each recruit has bought in the shop. Only
 * recruits who joined in the past year are shown, and the totals count only
 * them.
 *
 * Same content on a phone and a desktop; only the caption style and the
 * share button differ.
 */
export function RecruitFriends({ player, phone }: { player: Player; phone: boolean }) {
  const link = useMemo(() => recruitLink(player.wallet), [player.wallet])
  const recruits = useChainQuery(`recruits:${player.wallet}`, () => fetchRecruits(player.wallet), {
    deps: ['player'],
  })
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
  const gems = list.reduce((n, r) => n + r.gems, 0)

  return (
    <div className={`recruit${phone ? ' recruit--phone' : ''}`}>
      <section className="recruit__link">
        <h2 className="recruit__title">Your recruit link</h2>
        <p className="rsheet__hint">
          Send it to a friend. It opens the signup with you filled in as their recruiter, and once they sign
          up that is saved on chain for good.
        </p>
        <div className="recruit__url">
          <input
            className="input mono"
            readOnly
            value={link}
            onFocus={(e) => e.currentTarget.select()}
            aria-label="Your recruit link"
          />
          <button type="button" className="btn btn--primary" onClick={() => void copy()}>
            {copied ? 'Copied' : 'Copy link'}
          </button>
          {canShare && (
            <button type="button" className="btn btn--ghost" onClick={share}>
              Share
            </button>
          )}
        </div>
      </section>

      <div className="recruit__sums">
        <span>
          <small>Recruits · past year</small>
          <b className="mono">{recruits.data ? formatNumber(list.length) : '…'}</b>
        </span>
        <span>
          <small>Gems they purchased</small>
          <b className="mono">
            <img src={GEMS} alt="" />
            {recruits.data ? formatNumber(gems) : '…'}
          </b>
        </span>
      </div>

      {phone ? (
        <div className="rsheet__cap">Your recruits · past year</div>
      ) : (
        <h2 className="drew__cap">
          Your recruits
          <span>joined in the past year · newest first · gems bought in the shop with WAX</span>
        </h2>
      )}
      {recruits.error && !recruits.data ? (
        <div className="alert alert--error">Your recruits could not be read just now. {recruits.error}</div>
      ) : !recruits.data ? (
        <p className="rsheet__hint">Looking up your recruits…</p>
      ) : list.length === 0 ? (
        <p className="rsheet__hint recruit__empty">
          Nobody in the past year. Players who sign up through your link show up here for a year, with what they buy.
        </p>
      ) : (
        <div className="pacc__list">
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
                  <span className="mono">{r.wallet}</span> · joined {dateLabel(r.joined)} · ends {dateLabel(r.joined, RECRUIT_WINDOW_MS)}
                </small>
              </span>
              <span className={`recruit__gems mono${r.gems > 0 ? '' : ' is-none'}`} title="Gems purchased">
                <img src={GEMS} alt="" />
                {formatNumber(r.gems)}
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
