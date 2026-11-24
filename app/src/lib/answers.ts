// Typed ids derived from the level data, and validation of answers against it.

import type { levels } from '../data/levels'
import type { Decision, TextDecision } from '../data/types'
import { allDecisions } from './levels'

type AnyDecision = Exclude<(typeof levels)[number]['items'][number], { kind: 'note' }>
type AnyChoice = Extract<AnyDecision, { kind: 'choice' }>
type AnyText = Extract<AnyDecision, { kind: 'text' }>

export type DecisionId = AnyDecision['id']
type ChoiceId = AnyChoice['id']
type TextId = AnyText['id']
export type OptionId<D extends ChoiceId> = Extract<AnyChoice, { id: D }>['options'][number]['id']

// What the room decided: an option id per choice decision, text per text decision.
// A missing key means not decided yet.
export type Answers = { [D in ChoiceId]?: OptionId<D> } & { [D in TextId]?: string }

const decisions = new Map<string, Decision>(allDecisions.map((d) => [d.id, d]))

const DEFAULT_MAX_LENGTH = 20

export function maxLengthOf(decision: TextDecision): number {
  return decision.maxLength ?? DEFAULT_MAX_LENGTH
}

// Cleans typed text the same way wherever it comes from: the input, saved data, a future phone vote
export function normalize(decisionId: string, raw: string): string {
  const decision = decisions.get(decisionId)
  if (decision?.kind !== 'text') return raw
  let value = raw.trimStart()
  if (decision.prefix) {
    // ".zp", " zp" and "zp" all mean "zp": the prefix is shown outside the input
    value = value.replace(/\s+/g, '')
    while (value.startsWith(decision.prefix)) value = value.slice(decision.prefix.length)
  }
  // Count characters, not UTF-16 units, so an emoji is never cut in half
  return [...value].slice(0, maxLengthOf(decision)).join('')
}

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
    for (const [id, saved] of Object.entries(raw)) {
      const value = typeof saved === 'string' ? normalize(id, saved) : saved
      if (isValidAnswer(id, value)) answers[id] = value
    }
  }
  return answers as Answers
}

// What to show for an answer: the option label for a choice, the text itself otherwise
export function answerLabel(decision: Decision, answer: string | undefined): string | undefined {
  if (answer === undefined || decision.kind === 'text') return answer
  return decision.options.find((option) => option.id === answer)?.label
}
