/**
 * Recruit a Friend: the invite link and the recruiter it carries.
 *
 * A link is `…/#/signup?ref=<wallet>`. Whoever opens it usually has no
 * wallet connected yet, so Signup sends them to Connect and back — and the
 * query string does not survive that trip. So the recruiter is written to
 * storage the moment the link is opened, and Signup reads it from there.
 *
 * `players.ale::signup` takes it as `recruited_by` and stores it on the new
 * player's row for good: the contract checks the recruiter is a signed-up
 * player and not the new player themselves, and nothing can change it later.
 */

const KEY = 'al:recruiter'

/**
 * A WAX account name: up to 12 of a–z, 1–5 and dots, never ending in a dot.
 * Checked before any read, so a typo is answered without asking the chain.
 */
export function isWaxName(value: string): boolean {
  return /^[a-z1-5.]{1,12}$/.test(value) && !value.endsWith('.')
}

/** The link a player hands out. Built from where the game is served, so it works on every domain. */
export function recruitLink(wallet: string, location: Pick<Location, 'origin' | 'pathname'> = window.location): string {
  return `${location.origin}${location.pathname}#/signup?ref=${encodeURIComponent(wallet)}`
}

/** Keep the recruiter from a link's `?ref=`, if it names a plausible wallet. Returns what is kept. */
export function captureRef(params: URLSearchParams): string | null {
  const ref = (params.get('ref') ?? '').trim().toLowerCase()
  if (!isWaxName(ref)) return storedRef()
  try {
    localStorage.setItem(KEY, ref)
  } catch {
    /* Private window or blocked storage: the link still works while the tab stays on Signup. */
  }
  return ref
}

/** The recruiter a link left behind, if any. */
export function storedRef(): string | null {
  try {
    const ref = localStorage.getItem(KEY)
    return ref && isWaxName(ref) ? ref : null
  } catch {
    return null
  }
}

/** Forget it — once the signup has gone through, or the wallet turns out to be a player already. */
export function clearRef(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* nothing kept, nothing to clear */
  }
}
