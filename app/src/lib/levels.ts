// The level data in its generic shape, for code that does not need literal ids.

import { levels } from '../data/levels'
import type { Decision, Level } from '../data/types'

export const allLevels: readonly Level[] = levels

export function decisionsOf(level: Level): Decision[] {
  return level.items.filter((item) => item.kind !== 'note')
}

export const allDecisions: readonly Decision[] = allLevels.flatMap(decisionsOf)
