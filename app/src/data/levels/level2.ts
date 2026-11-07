import type { Level } from '../types'

export const level2: Level = {
  id: 2,
  title: 'Intelligence & Personality',
  question: 'How does it think about data?',
  decisions: [
    {
      kind: 'choice',
      id: 'typing',
      title: 'Static or dynamic typing?',
      options: [
        { id: 'static', label: 'Static', langs: ['Go', 'Rust', 'Java'] },
        { id: 'dynamic', label: 'Dynamic', langs: ['Python', 'JS', 'Ruby'] },
      ],
    },
    {
      kind: 'choice',
      id: 'numbers',
      title: 'Number types',
      options: [
        { id: 'i32', label: 'i8, i32, i64', code: true, langs: ['Rust', 'Zig'] },
        { id: 'int32', label: 'int8, int32, int64', code: true, langs: ['Go'] },
      ],
    },
    {
      kind: 'choice',
      id: 'conversions',
      title: 'Conversions?',
      options: [
        { id: 'explicit', label: 'Explicit', langs: ['Go', 'Rust'] },
        { id: 'implicit', label: 'Implicit', langs: ['JS', 'C'] },
      ],
    },
  ],
}
