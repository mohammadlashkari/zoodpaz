import type { Level } from '../types'

export const level0 = {
  id: 0,
  title: 'Character',
  question: 'Who are we?',
  items: [
    { kind: 'text', id: 'name', title: 'Name' },
    { kind: 'text', id: 'extension', title: 'File extension', prefix: '.', maxLength: 10 },
    {
      kind: 'text',
      id: 'mascot',
      title: 'Mascot',
      suggestions: ['🐙', '🦊', '🦉', '🐢', '🦖', '🦥', '🐸', '🦔', '🐟', '🦆', '🐐', '🪿'],
    },
  ],
} as const satisfies Level
