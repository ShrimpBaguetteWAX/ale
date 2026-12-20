import type { CSSProperties } from 'react'
import type { RosterFighter } from '@/dungeon/types'
import { TIERS } from '@/tavern/recruitTier'
import { useTier } from './useTier'

/**
 * The tier square on a fighter card, under the level.
 *
 * While the first measurement runs it holds its place as an empty square
 * with a dash, so the card never shifts when the letter arrives.
 */
export function TierBadge({ f, className = 'gcard__tier' }: { f: RosterFighter; className?: string }) {
  const { known, ref } = useTier(f.stats, f.creation_date)
  if (!known) {
    return (
      <span ref={ref} className={`${className} ${className}--pending`} title="Measuring this fighter's tier">
        –
      </span>
    )
  }
  const t = TIERS[known.tier]
  return (
    <span
      ref={ref}
      className={className}
      style={{ '--tier': t.color, '--tier-ink': t.ink } as CSSProperties}
      title={`Tier ${known.tier}: ${t.top.toLowerCase()} of live fighters, by fighting`}
    >
      {known.tier}
    </span>
  )
}
