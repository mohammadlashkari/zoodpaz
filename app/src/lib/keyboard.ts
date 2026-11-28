// Keyboard control. Presentation clickers send arrow and Page keys.

import { game } from './game.svelte'

type Action = 'next' | 'back' | 'leave-input' | { pick: number }

const NEXT = new Set(['ArrowRight', 'PageDown', ' ', 'Enter'])
const BACK = new Set(['ArrowLeft', 'PageUp'])

// Where the text cursor is in an input
type Caret = { atStart: boolean; atEnd: boolean }

function caretOf(input: HTMLInputElement): Caret {
  const { selectionStart: start, selectionEnd: end, value } = input
  // A selection is not at an edge: arrows first collapse it
  const collapsed = start === end
  return { atStart: collapsed && start === 0, atEnd: collapsed && end === value.length }
}

// caret is set while typing in an input
function actionFor(key: string, caret: Caret | undefined): Action | undefined {
  // While typing, letters, digits, Space and arrows belong to the input.
  // Arrows leave it only at its edges, so a clicker that sends arrows still works.
  if (caret) {
    if (key === 'Enter' || key === 'PageDown' || (key === 'ArrowRight' && caret.atEnd)) return 'next'
    if (key === 'PageUp' || (key === 'ArrowLeft' && caret.atStart)) return 'back'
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
  const action = actionFor(event.key, input && caretOf(input))
  if (!action) return

  event.preventDefault()
  input?.blur()
  // A focused button would also react to Space or Enter and act twice
  if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur()

  if (action === 'next') game.next()
  else if (action === 'back') game.back()
  else if (action === 'leave-input') return // blurring the input above is all it takes
  else game.pickNth(action.pick)
}
