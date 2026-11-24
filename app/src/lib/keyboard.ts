// Keyboard control. Presentation clickers send arrow and Page keys.

import { game } from './game.svelte'

type Action = 'next' | 'back' | 'leave-input' | { pick: number }

const NEXT = new Set(['ArrowRight', 'PageDown', ' ', 'Enter'])
const BACK = new Set(['ArrowLeft', 'PageUp'])

function actionFor(key: string, typing: boolean): Action | undefined {
  // While typing, letters, digits, Space and arrows belong to the input
  if (typing) {
    if (key === 'Enter' || key === 'PageDown') return 'next'
    if (key === 'PageUp') return 'back'
    if (key === 'Escape') return 'leave-input'
    return undefined
  }
  if (NEXT.has(key)) return 'next'
  if (BACK.has(key)) return 'back'
  if (/^[1-9]$/.test(key)) return { pick: Number(key) }
  return undefined
}

export function handleKey(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return
  // Enter while an input method is composing (e.g. typing Persian or Chinese) confirms the text, not the step
  if (event.isComposing) return
  // Holding a key must not fast-forward through the talk
  if (event.repeat) return
  const input = event.target instanceof HTMLInputElement ? event.target : undefined
  const action = actionFor(event.key, input !== undefined)
  if (!action) return

  event.preventDefault()
  input?.blur()
  // A focused button would also react to Space or Enter and act twice
  if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur()

  if (action === 'next') game.next()
  else if (action === 'back') game.back()
  else if (typeof action === 'object') game.pickNth(action.pick)
}
