import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { captureRef, clearRef, isWaxName } from '@/recruit/ref'
import { lookupRecruiter } from '@/recruit/queries'
import { useGame } from '@/state/useGame'
import { showToast } from '@/components/toasts'
import { SwitchWallet } from '@/components/SwitchWallet'
import { readableError } from '@/wharf/errors'
import {
  DIRTIES,
  PLAYERTAG_MAX,
  PLAYERTAG_MIN,
  paySignupFee,
  signup,
  validatePlayertag,
} from '@/wharf/actions'
import { settle } from '@/wharf/settle'
import { NUM_LOCALE } from '@/format'
import { asset, artSet } from '@/assets'

/**
 * Signup is two on-chain steps, because that is how the contract works:
 *
 *  1. Transfer the WAX fee to `players.ale`. Its `eosio.token::transfer`
 *     handler checks the amount, refuses duplicates, writes a `signupstat`
 *     row and forwards the WAX to the fee wallet.
 *  2. Call `signup(wallet, playertag)`, which consumes that row and creates
 *     the player.
 *
 * Because step 1 leaves a durable marker, a player who pays and then closes
 * the tab is resumed straight into step 2 rather than charged twice.
 */
export default function Signup() {
  const account = useGame((s) => s.account)
  const config = useGame((s) => s.config)
  const player = useGame((s) => s.player)
  const session = useGame((s) => s.session)
  const signupPending = useGame((s) => s.signupPending)
  const whitelisted = useGame((s) => s.whitelisted)
  const refreshPlayer = useGame((s) => s.refreshPlayer)

  const [tag, setTag] = useState('')
  const [touched, setTouched] = useState(false)
  const [busy, setBusy] = useState<'fee' | 'signup' | null>(null)
  const [error, setError] = useState<string | null>(null)
  /* The world behind the greeting: one of the six, a different one each visit. */
  const [world] = useState(() => WORLDS[Math.floor(Math.random() * WORLDS.length)])

  /*
     The recruiter. From an invite link it is locked in — kept in storage
     before the redirect to Connect below, which drops the query string. With
     no link the player may type one, or leave it empty.
  */
  const [params] = useSearchParams()
  const [linked] = useState(() => captureRef(params))
  const [typed, setTyped] = useState('')
  const recruiter = linked ?? typed.trim().toLowerCase()
  const recruiterCheck = useRecruiterCheck(recruiter, account)

  useEffect(() => {
    document.title = 'Become a trainer | Alien Legends'
  }, [])

  /* Already a trainer: whatever link brought them here has nothing left to do. */
  useEffect(() => {
    if (player) clearRef()
  }, [player])

  if (!account) return <Navigate to="/connect" replace />
  if (player) return <Navigate to="/map" replace />

  const allowlistActive = !!config?.allowlist_active
  const blocked = allowlistActive && !whitelisted
  const tagError = touched ? validatePlayertag(tag) : null

  const payFee = async () => {
    if (!session || !config) return
    setBusy('fee')
    setError(null)
    try {
      await paySignupFee(session, config)
      /*
         The transfer went through, so the fee is paid: move on now. Waiting
         to read the signupstat row back left players stranded on step 1,
         because a busy node answers that read empty rather than failing.
         The read still happens, in the background, only to confirm.
      */
      useGame.setState({ signupPending: true })
      showToast('Fee received. Now pick your trainer name.')
      settle(DIRTIES.paySignupFee)
      void refreshPlayer({ force: true })
    } catch (err) {
      setError(readableError(err))
    } finally {
      setBusy(null)
    }
  }

  const claim = async () => {
    if (!session) return
    setTouched(true)
    const invalid = validatePlayertag(tag)
    if (invalid) return
    /* A typed recruiter has to check out; a link's that doesn't is dropped rather than blocking the signup. */
    if (!linked && recruiter && recruiterCheck.state !== 'ok') return
    const recruitedBy = recruiterCheck.state === 'ok' ? recruiter : undefined

    setBusy('signup')
    setError(null)
    try {
      await signup(session, tag.trim(), recruitedBy)
      clearRef()
      /* Up to ~20 s: a node answering empty under load would otherwise leave the new trainer on this step. */
      for (let i = 0; i < 28; i++) {
        await new Promise((r) => setTimeout(r, 700))
        await refreshPlayer({ force: true })
        if (useGame.getState().player) break
      }
      settle(DIRTIES.signup)
    } catch (err) {
      setError(readableError(err))
    } finally {
      setBusy(null)
    }
  }

  const fee = feeLabel(config?.signup_fee)
  const paid = signupPending

  return (
    <div className="arrive">
      <img className="arrive__bg" {...artSet('bg-menu')} alt="" />
      <div className="arrive__stars" />
      <div className="arrive__planet" style={{ backgroundImage: `url(${asset(`/assets/maps/${world}.webp`)})` }} />
      <div className="arrive__fade" />
      <div className="arrive__drop" aria-hidden="true">
        <small>Drop zone</small>
        <b>???</b>
        <span>One of six worlds — revealed on landing</span>
      </div>

      <div className="arrive__col">
        <Link to="/" className="arrive__logo">
          {/* Still here: the sparks belong to the landing, and sat off the wordmark on this layout. */}
          <img src={asset('/assets/logo.webp')} alt="Alien Legends" width={337} height={152} decoding="async" />
        </Link>

        <div className="arrive__kicker">{paid ? 'Registered · one step left' : 'Welcome, trainer'}</div>
        <h1 className="arrive__title">
          {paid ? (
            <>
              Now, what do they <em>call you?</em>
            </>
          ) : (
            <>
              Your legend <em>starts here</em>
            </>
          )}
        </h1>
        <p className="arrive__lead">
          {paid
            ? "Pick the name the frontier will know you by — it's how every other player sees you."
            : 'Recruit fighters, raid dungeons, rise through the arenas.'}
        </p>

        {!paid && (
          <div className="arrive__perks">
            <span className="arrive__perk">
              <img src={asset('/assets/icons/energy.svg')} alt="" />
              <b>{config ? config.start_action_points.toLocaleString(NUM_LOCALE) : '—'}</b> energy to start
            </span>
            <span className="arrive__perk">A random planet</span>
            {linked && (
              <span className="arrive__perk">
                Invited by <b>{recruiterCheck.playertag || linked}</b>
              </span>
            )}
          </div>
        )}

        <ol className="arrive__rail" aria-label="Steps">
          <li className={paid ? 'is-done' : 'is-now'}>
            <span>{paid ? '✓' : '1'}</span>
            <b>Register</b>
          </li>
          <li className={`arrive__bar${paid ? ' is-done' : ''}`} aria-hidden="true" />
          <li className={paid ? 'is-now' : undefined}>
            <span>2</span>
            <b>Name</b>
          </li>
          <li className="arrive__bar" aria-hidden="true" />
          <li>
            <span>3</span>
            <b>Land</b>
          </li>
        </ol>

        {blocked && (
          <div className="alert alert--warn">
            The allowlist is currently active and this account is not on it. Signup will be rejected until it is
            added.
          </div>
        )}
        {error && <div className="alert alert--error">{error}</div>}

        {!paid ? (
          <div className="arrive__act">
            <button
              type="button"
              className="btn btn--gold btn--block arrive__btn"
              onClick={() => void payFee()}
              disabled={busy !== null || !config || blocked}
            >
              {busy === 'fee' ? <span className="spinner" /> : <img src={asset('/assets/icons/wax-coin.webp')} alt="" />}
              {busy === 'fee' ? 'Confirm in wallet' : `Register for ${fee}`}
            </button>
            <p className="arrive__fee">
              A one-off fee that pays for your trainer's storage on the WAX chain. <b>Never charged again.</b>
            </p>
          </div>
        ) : (
          <form
            className="arrive__act"
            onSubmit={(e) => {
              e.preventDefault()
              void claim()
            }}
          >
            <label className="arrive__field">
              <span>Trainer name</span>
              <input
                className="arrive__input"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                onBlur={() => setTouched(true)}
                placeholder="e.g. Shade"
                maxLength={PLAYERTAG_MAX}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-invalid={!!tagError}
                disabled={busy !== null}
              />
              <span className={`arrive__count${tagError ? ' is-error' : ''}`}>
                <span>
                  {tagError ?? `${PLAYERTAG_MIN}–${PLAYERTAG_MAX} characters · how other players see you`}
                </span>
                <b>
                  {tag.trim().length}/{PLAYERTAG_MAX}
                </b>
              </span>
            </label>
            {linked ? (
              <div className="arrive__field">
                <span>Recruited by</span>
                <div className="arrive__locked">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                  <b>{recruiterCheck.playertag || linked}</b>
                  {recruiterCheck.playertag && <span className="mono">{linked}</span>}
                </div>
                <span className={`arrive__count${recruiterCheck.problem ? ' is-error' : ''}`}>
                  <span>
                    {recruiterCheck.problem
                      ? `${recruiterCheck.problem}, so you will sign up without a recruiter.`
                      : 'From your invite link · saved with your trainer for good'}
                  </span>
                </span>
              </div>
            ) : (
              <label className="arrive__field">
                <span>Recruited by · optional</span>
                <input
                  className="arrive__input arrive__input--quiet"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="A friend's wallet, e.g. abcde.wam"
                  maxLength={12}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-invalid={!!recruiterCheck.problem}
                  disabled={busy !== null}
                />
                <span className={`arrive__count${recruiterCheck.problem ? ' is-error' : ''}`}>
                  <span>
                    {recruiterCheck.problem ??
                      (recruiterCheck.state === 'checking'
                        ? 'Looking for that trainer…'
                        : recruiterCheck.state === 'ok'
                          ? `${recruiterCheck.playertag || recruiter} will be your recruiter · can't be changed later`
                          : 'Leave it empty if nobody sent you')}
                  </span>
                </span>
              </label>
            )}
            <button
              type="submit"
              className="btn btn--primary btn--block arrive__btn"
              disabled={
                busy !== null || blocked || (!linked && !!recruiter && recruiterCheck.state !== 'ok')
              }
            >
              {busy === 'signup' && <span className="spinner" />}
              {busy === 'signup' ? 'Landing' : 'Land on your planet'}
            </button>
          </form>
        )}

        <div className="arrive__foot">
          <SwitchWallet label="Signed in as" />
          <Link to="/" className="arrive__back">
            Back to the home page
          </Link>
        </div>
      </div>
    </div>
  )
}

/**
 * Whether a recruiter wallet will be accepted, checked the way the contract
 * checks it: a WAX name, not the new player's own, and a signed-up player.
 * Asked a moment after typing stops, so each keystroke is not a read.
 */
function useRecruiterCheck(
  recruiter: string,
  account: string | null | undefined,
): { state: 'none' | 'checking' | 'ok' | 'bad'; playertag: string; problem: string | null } {
  const [found, setFound] = useState<{ wallet: string; playertag: string | null } | null>(null)

  const shapeProblem = !recruiter
    ? null
    : !isWaxName(recruiter)
      ? 'That is not a WAX wallet name'
      : recruiter === account
        ? 'You cannot recruit yourself'
        : null

  useEffect(() => {
    if (!recruiter || shapeProblem) return
    let cancelled = false
    const timer = setTimeout(() => {
      lookupRecruiter(recruiter)
        .then((r) => {
          if (!cancelled) setFound({ wallet: recruiter, playertag: r ? r.playertag || recruiter : null })
        })
        .catch(() => {
          /* Unreadable right now: say nothing rather than call a real trainer missing. */
        })
    }, 400)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [recruiter, shapeProblem])

  if (!recruiter) return { state: 'none', playertag: '', problem: null }
  if (shapeProblem) return { state: 'bad', playertag: '', problem: shapeProblem }
  if (found?.wallet !== recruiter) return { state: 'checking', playertag: '', problem: null }
  if (found.playertag === null) return { state: 'bad', playertag: '', problem: 'No trainer has that wallet' }
  return { state: 'ok', playertag: found.playertag, problem: null }
}

/* The six worlds a new trainer can land on, as the map's own artwork names them. */
const WORLDS = ['eyeke', 'kavian', 'magor', 'naron', 'neri', 'veles']

/* "15.00000000 WAX" as a player reads it: "15 WAX". */
function feeLabel(fee: string | undefined): string {
  if (!fee) return ''
  const [amount, symbol] = fee.split(' ')
  return `${Number(amount).toLocaleString(NUM_LOCALE, { maximumFractionDigits: 2 })} ${symbol ?? ''}`.trim()
}
