import type { Level } from '../types'

export const level1 = {
  id: 1,
  title: 'Syntax & Appearance',
  question: 'How does it look?',
  items: [
    {
      kind: 'choice',
      id: 'function',
      title: 'Function',
      options: [
        { id: 'fn', label: 'fn', code: true, langs: ['Rust', 'Zig'] },
        { id: 'func', label: 'func', code: true, langs: ['Go', 'Swift'] },
        { id: 'function', label: 'function', code: true, langs: ['JS', 'Lua', 'PHP'] },
        { id: 'def', label: 'def', code: true, langs: ['Python', 'Ruby'] },
        { id: 'fun', label: 'fun', code: true, langs: ['Kotlin'] },
        { id: 'c-style', label: 'int add()', code: true, langs: ['C'] },
      ],
    },
    {
      kind: 'choice',
      id: 'if',
      title: 'If',
      options: [
        { id: 'parens', label: 'if (x > 0)', code: true, langs: ['C', 'JS'] },
        { id: 'no-parens', label: 'if x > 0', code: true, langs: ['Go', 'Rust'] },
      ],
    },
    {
      kind: 'choice',
      id: 'loops',
      title: 'Loops',
      options: [
        { id: 'c-style', label: 'for (i = 0; i < n; i++)', code: true, langs: ['C', 'Java', 'JS'] },
        { id: 'range', label: 'for i in 0..n', code: true, langs: ['Rust', 'Ruby'] },
        { id: 'range-fn', label: 'for i in range(n)', code: true, langs: ['Python'] },
      ],
    },
    { kind: 'note', id: 'go-for' },
    {
      kind: 'choice',
      id: 'blocks',
      title: 'Blocks',
      options: [
        { id: 'braces', label: '{}', code: true, langs: ['C', 'Java', 'Go', 'Rust'] },
        { id: 'then-end', label: 'then ... end', code: true, langs: ['Lua', 'Ruby'] },
        { id: 'indent', label: 'Indentation', langs: ['Python'] },
      ],
    },
    {
      kind: 'choice',
      id: 'endings',
      title: 'Statement endings',
      options: [
        { id: 'semicolon', label: ';', code: true, langs: ['C', 'Java'] },
        { id: 'no-semi', label: 'No semicolons', langs: ['Python', 'Go', 'Kotlin'] },
      ],
    },
    {
      kind: 'choice',
      id: 'variables',
      title: 'Variables',
      options: [
        { id: 'bare', label: 'x =', code: true, detail: 'everything mutable', langs: ['Python', 'Ruby'] },
        { id: 'let-mut', label: 'let / let mut', code: true, detail: 'immutable by default', langs: ['Rust'] },
        { id: 'const-let', label: 'const / let', code: true, detail: 'mutable by default', langs: ['JS'] },
        { id: 'val-var', label: 'val / var', code: true, detail: 'pick each time', langs: ['Kotlin', 'Scala'] },
      ],
    },
    {
      kind: 'choice',
      id: 'comments',
      title: 'Comments',
      options: [
        { id: 'slashes', label: '//', code: true, langs: ['C', 'Java', 'JS', 'Go', 'Rust'] },
        { id: 'hash', label: '#', code: true, langs: ['Python', 'Ruby', 'Bash'] },
        { id: 'dashes', label: '--', code: true, langs: ['Lua', 'SQL', 'Haskell'] },
      ],
    },
    {
      kind: 'choice',
      id: 'naming',
      title: 'Naming',
      options: [
        { id: 'snake', label: 'snake_case', code: true, langs: ['Python', 'Rust', 'Ruby'] },
        { id: 'camel', label: 'camelCase', code: true, langs: ['JS', 'Java'] },
      ],
    },
    {
      kind: 'choice',
      id: 'index',
      title: 'First array index',
      options: [
        { id: 'zero', label: '0', code: true, langs: ['C', 'Java', 'Python', 'JS'] },
        { id: 'one', label: '1', code: true, langs: ['Lua', 'Julia', 'R', 'MATLAB'] },
      ],
    },
  ],
} as const satisfies Level
