// Every screen of the talk, in order.

import { talk } from '../data/talk'
import type { Decision, Level, Note } from '../data/types'
import { allLevels } from './levels'

export type Step =
  | { kind: 'start'; key: string }
  | { kind: 'intro'; key: string; level: Level }
  | { kind: 'decision'; key: string; level: Level; decision: Decision }
  | { kind: 'note'; key: string; level: Level; note: Note }
  | { kind: 'final'; key: string }
  | { kind: 'end'; key: string }

// Keys are stable across data changes, unlike positions, so saved progress survives edits
export const steps: readonly Step[] = [
  { kind: 'start', key: 'start' },
  ...allLevels.flatMap((level): Step[] => [
    { kind: 'intro', key: `intro:${level.id}`, level },
    ...level.items.map(
      (item): Step =>
        item.kind === 'note'
          ? { kind: 'note', key: `note:${item.id}`, level, note: item }
          : { kind: 'decision', key: `decision:${item.id}`, level, decision: item },
    ),
  ]),
  { kind: 'final', key: 'final' },
  { kind: 'end', key: 'end' },
]

// Position of the step with this key, or the start screen
export function stepIndex(key: unknown): number {
  const index = steps.findIndex((step) => step.key === key)
  return index === -1 ? 0 : index
}

// Label and title for the status bar
export function stageOf(step: Step): { label: string; title: string } {
  switch (step.kind) {
    case 'start':
      return { label: 'Start', title: talk.title }
    case 'final':
      return talk.final
    case 'end':
      return { label: talk.closing.label, title: talk.title }
    case 'intro':
    case 'decision':
    case 'note':
      return { label: `Level ${step.level.id}`, title: step.level.title }
  }
}
