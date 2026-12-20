import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ageDays, type TierStats } from './measure'
import { PRIORITY, changeCount, fingerprint, lookup, subscribe, want, type Known } from './tiers'

/* One observer for every card on the page. */
const watched = new Map<Element, (visible: boolean) => void>()
let observer: IntersectionObserver | null = null
function watch(el: Element, fn: (visible: boolean) => void): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    fn(true)
    return () => {}
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) watched.get(e.target)?.(e.isIntersecting)
    },
    { rootMargin: '200px' },
  )
  watched.set(el, fn)
  observer.observe(el)
  return () => {
    watched.delete(el)
    observer?.unobserve(el)
  }
}

/**
 * A fighter's tier, measured in the background.
 *
 * `null` while the first measurement is running. Pass the returned ref to
 * the element showing the tier: cards on screen are measured before the
 * rest. `reveal` puts this fighter ahead of everything (the tavern recruit).
 */
export function useTier(
  stats: TierStats | null | undefined,
  creationDate: string | undefined,
  { reveal = false }: { reveal?: boolean } = {},
): { known: Known | null; ref: (el: Element | null) => void } {
  useSyncExternalStore(subscribe, changeCount, changeCount)
  const days = ageDays(creationDate)
  const [visible, setVisible] = useState(false)
  const stop = useRef<(() => void) | null>(null)
  const ref = useCallback((el: Element | null) => {
    stop.current?.()
    stop.current = el ? watch(el, setVisible) : null
  }, [])

  const known = stats ? lookup(stats, days) : null
  const print = stats ? fingerprint(stats) : null
  const needed = !!stats && !known?.current
  const priority = reveal ? PRIORITY.reveal : visible ? PRIORITY.visible : PRIORITY.offscreen

  useEffect(() => {
    if (!needed || !stats) return
    return want(stats, days, priority)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the print stands for the stats
  }, [needed, print, days, priority])

  return { known, ref }
}
