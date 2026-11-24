// Every screen of the talk, in order.

import type { Decision, Level, Note } from '../data/types'
import { allLevels } from './levels'

export type Step =
  | { kind: 'start'; key: string }
  | { kind: 'intro'; key: string; level: Level }
  | { kind: 'decision'; key: string; level: Level; decision: Decision }
  | { kind: 'note'; key: string; level: Level; note: Note }
  | { kind: 'final'; key: string }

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
      return { label: 'START', title: 'zoodpaz' }
    case 'final':
      return { label: 'FINAL BUILD', title: 'What did we become?' }
    case 'intro':
    case 'decision':
    case 'note':
      return { label: `LEVEL ${step.level.id}`, title: step.level.title }
  }
}
