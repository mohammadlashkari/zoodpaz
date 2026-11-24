// Typed ids derived from the level data, and validation of answers against it.

import { levels } from '../data/levels'
import type { Decision, Level } from '../data/types'

type AnyDecision = (typeof levels)[number]['decisions'][number]
type AnyChoice = Extract<AnyDecision, { kind: 'choice' }>
type AnyText = Extract<AnyDecision, { kind: 'text' }>

export type DecisionId = AnyDecision['id']
type ChoiceId = AnyChoice['id']
type TextId = AnyText['id']
export type OptionId<D extends ChoiceId> = Extract<AnyChoice, { id: D }>['options'][number]['id']

// What the room decided: an option id per choice decision, text per text decision.
// A missing key means not decided yet.
export type Answers = { [D in ChoiceId]?: OptionId<D> } & { [D in TextId]?: string }

const allLevels: readonly Level[] = levels
const decisions = new Map<string, Decision>(allLevels.flatMap((level) => level.decisions).map((d) => [d.id, d]))

export function isValidAnswer(decisionId: string, value: unknown): value is string {
  const decision = decisions.get(decisionId)
  if (!decision || typeof value !== 'string' || value === '') return false
  switch (decision.kind) {
    case 'choice':
      return decision.options.some((option) => option.id === value)
    case 'text':
      return !decision.suggestions || decision.suggestions.includes(value)
  }
}

// Keeps only answers that still match the data, e.g. after a level file changed between rehearsals
export function sanitize(raw: unknown): Answers {
  const answers: Record<string, string> = {}
  if (raw && typeof raw === 'object') {
    for (const [id, value] of Object.entries(raw)) {
      if (isValidAnswer(id, value)) answers[id] = value
    }
  }
  return answers as Answers
}
