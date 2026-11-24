// The preview's output: lines of colored tokens, each tagged with the decisions that shape it.

import type { DecisionId } from '../answers'

export type TokenKind =
  | 'keyword'
  | 'function'
  | 'name'
  | 'property'
  | 'type'
  | 'number'
  | 'comment'
  | 'punct'
  | 'plain'

export type Token = {
  text: string
  kind: TokenKind
  // Decisions that shape this token, used to highlight what a vote changes
  by: DecisionId[]
}

export type Line = {
  // Stable across renders so the UI can animate lines in and out
  id: string
  indent: number
  tokens: Token[]
  // Decision whose vote added this line
  by: DecisionId
}

// Spaces per indent level
export const INDENT = 4

// Width of a line in characters, indentation included
export function lineWidth(line: Line): number {
  return line.indent * INDENT + line.tokens.reduce((width, token) => width + [...token.text].length, 0)
}

// Whether a decision shapes this token, i.e. a vote on it changes the token
export function shapes(token: Token, decisionId: string | undefined): boolean {
  return decisionId !== undefined && (token.by as readonly string[]).includes(decisionId)
}

export const tok = (text: string, kind: TokenKind = 'plain', ...by: DecisionId[]): Token => ({ text, kind, by })

export const space = tok(' ')

// Binary operator with spaces around it
export const op = (text: string, ...by: DecisionId[]): Token[] => [space, tok(text, 'plain', ...by), space]

export const call = (name: string, args: Token[], ...by: DecisionId[]): Token[] => [
  tok(name, 'function', ...by),
  tok('(', 'punct', ...by),
  ...args,
  tok(')', 'punct', ...by),
]
