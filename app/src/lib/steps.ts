// Every screen of the talk, in order.

import { levels } from '../data/levels'
import type { Decision, Level } from '../data/types'

export type Step =
  | { kind: 'start'; key: string }
  | { kind: 'intro'; key: string; level: Level }
  | { kind: 'decision'; key: string; level: Level; decision: Decision }
  | { kind: 'final'; key: string }

const allLevels: readonly Level[] = levels

// Keys are stable across data changes, unlike positions, so saved progress survives edits
export const steps: readonly Step[] = [
  { kind: 'start', key: 'start' },
  ...allLevels.flatMap((level): Step[] => [
    { kind: 'intro', key: `intro:${level.id}`, level },
    ...level.decisions.map((decision): Step => ({ kind: 'decision', key: `decision:${decision.id}`, level, decision })),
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
      return { label: `LEVEL ${step.level.id}`, title: step.level.title }
  }
}
