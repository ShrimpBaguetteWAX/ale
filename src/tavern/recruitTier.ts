import type { TavernFighter } from '@/chain/types'
import type { Tier } from '@/tier/measure'

/**
 * How a tier looks, S to D. The tier itself is measured by fighting
 * (src/tier/measure.ts).
 *
 * The colours are the ability rarities, S as mythical down to D as common,
 * so a player who has learned one ladder already reads the other.
 */
export type { Tier }

/* ink: the letter on a badge of that colour, whichever of white or dark reads. */
export const TIERS: Record<Tier, { color: string; ink: string; word: string; top: string }> = {
  S: { color: '#D30E46', ink: '#fff', word: 'Superb', top: 'Top 5%' },
  A: { color: '#FFB800', ink: '#0b1020', word: 'Great', top: 'Top 15%' },
  B: { color: '#966AFD', ink: '#0b1020', word: 'Good', top: 'Top 35%' },
  C: { color: '#00BAFF', ink: '#0b1020', word: 'Fair', top: 'Top 60%' },
  D: { color: '#939393', ink: '#0b1020', word: 'Plain', top: 'Bottom 40%' },
}

export const TIER_ORDER: Tier[] = ['S', 'A', 'B', 'C', 'D']

/** A recruit has no id, so it is known by what it rolled and where. */
export function recruitKey(landId: string | number | undefined, f: TavernFighter): string {
  return [landId, f.classname, f.racename, f.element, f.health_min, f.damage_min, f.attackspeed_min, f.res_gem].join(':')
}
