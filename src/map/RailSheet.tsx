import { useRef } from 'react'
import type React from 'react'
import { useSwipeToClose } from '@/components/useSwipeToClose'

const PHONE = '(max-width: 719px)'
/* The lists that scroll inside a sheet: a drag there scrolls them and never closes the sheet. */
const SCROLLS = '.lu-list, .arenas__list'

/**
 * A rail panel. On a desktop it hangs off its tile; on a phone it is a
 * bottom sheet, and the sheet can be swiped down to close it, by its handle
 * or anywhere on it outside a list that scrolls.
 */
export function RailSheet({
  kind,
  onClose,
  children,
}: {
  kind: string
  onClose: () => void
  children: React.ReactNode
}) {
  const panel = useRef<HTMLDivElement>(null)
  const { grip } = useSwipeToClose(onClose, panel)
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia(PHONE).matches) return
    if ((e.target as Element).closest(SCROLLS)) return
    grip.onPointerDown(e)
  }
  return (
    <div ref={panel} className={`mapoverlay railpop railpop--${kind}`} {...grip} onPointerDown={onPointerDown}>
      {children}
    </div>
  )
}
