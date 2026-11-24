// The level data in its generic shape, for code that does not need literal ids.

import { levels } from '../data/levels'
import type { Decision, Level, Note } from '../data/types'

export const allLevels: readonly Level[] = levels

export function decisionsOf(level: Level): Decision[] {
  return level.items.filter((item) => item.kind !== 'note')
}

export const allDecisions: readonly Decision[] = allLevels.flatMap(decisionsOf)

// Levels with something to vote on (Level 0 only has text answers)
export const choiceLevels: readonly Level[] = allLevels.filter((level) =>
  decisionsOf(level).some((decision) => decision.kind === 'choice'),
)

// Ids key answers, saved progress and note files, so a duplicate would silently overwrite another
function assertUnique(what: string, ids: string[]) {
  const seen = new Set<string>()
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`Duplicate ${what} id in the level data: ${id}`)
    seen.add(id)
  }
}
assertUnique('decision', allDecisions.map((decision) => decision.id))
assertUnique(
  'note',
  allLevels.flatMap((level) => level.items.filter((item): item is Note => item.kind === 'note')).map((note) => note.id),
)
