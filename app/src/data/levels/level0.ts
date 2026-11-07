import type { Level } from '../types'

export const level0: Level = {
  id: 0,
  title: 'Character',
  question: 'Who are we?',
  decisions: [
    { kind: 'text', id: 'name', title: 'Name' },
    { kind: 'text', id: 'extension', title: 'File extension' },
    { kind: 'text', id: 'mascot', title: 'Mascot' },
  ],
}
