// The talk's state: which step is on screen and what the room decided.

import { isValidAnswer, normalize, sanitize, type Answers } from './answers'
import { load, save } from './storage'
import { stepIndex, steps, type Step } from './steps'

class Game {
  step = $state(0)
  answers = $state<Answers>({})

  current: Step = $derived(steps[this.step])
  // 0 on the start screen, 1 on the closing screen
  progress = $derived(this.step / (steps.length - 1))
  // The example program's file, named with the extension the room picked
  fileName = $derived(this.answers.extension ? `battle.${this.answers.extension}` : 'untitled')

  constructor() {
    const saved = load()
    this.step = stepIndex(saved.step)
    this.answers = sanitize(saved.answers)
  }

  get isFirst() {
    return this.step === 0
  }

  get isLast() {
    return this.step === steps.length - 1
  }

  next() {
    if (this.isLast) return
    this.step++
    this.#save()
  }

  back() {
    if (this.isFirst) return
    this.step--
    this.#save()
  }

  // Answer for any decision id, for components that only know the generic Decision type
  answer(decisionId: string): string | undefined {
    return (this.answers as Record<string, string | undefined>)[decisionId]
  }

  // The only way an answer changes, so another input (e.g. phone voting) can call it later.
  // Text is cleaned first; an empty value clears the answer; a value the data does not allow is ignored.
  pick(decisionId: string, raw: string) {
    const value = normalize(decisionId, raw)
    const answers = this.answers as Record<string, string>
    if (value === '') delete answers[decisionId]
    else if (isValidAnswer(decisionId, value)) answers[decisionId] = value
    else return
    this.#save()
  }

  // Option or allowed answer N (from 1) of the decision on screen
  pickNth(n: number) {
    const step = this.current
    if (step.kind !== 'decision') return
    const { decision } = step
    const value = decision.kind === 'choice' ? decision.options[n - 1]?.id : decision.allowed?.[n - 1]
    if (value) this.pick(decision.id, value)
  }

  reset() {
    this.step = 0
    this.answers = {}
    this.#save()
  }

  #save() {
    save({ step: steps[this.step].key, answers: this.answers })
  }
}

export const game = new Game()
