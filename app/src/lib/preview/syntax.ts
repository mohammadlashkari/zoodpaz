// Pieces of syntax whose spelling depends on the answers.
// An undecided answer gives the plain form: no markers, no keywords, no types.

import type { Answers, DecisionId, OptionId } from '../answers'
import { space, tok, type Line, type Token } from './tokens'

export type NumberKind = 'int' | 'float'
export type Block = 'function' | 'if' | 'for'

const COMMENT_PREFIX = {
  slashes: '//',
  hash: '#',
  dashes: '--',
} satisfies Record<OptionId<'comments'>, string>

const TYPE_NAMES = {
  i32: { int: 'i32', float: 'f64' },
  int32: { int: 'int32', float: 'float64' },
  'int-float': { int: 'int', float: 'float' },
  number: { int: 'number', float: 'number' },
} satisfies Record<OptionId<'numbers'>, Record<NumberKind, string>>

export type Syntax = ReturnType<typeof syntax>

export function syntax(a: Answers) {
  const isStatic = a.typing === 'static'

  const keyword = (word: string, by: DecisionId) => tok(word, 'keyword', by)

  // A name in the program. Names with more than one word follow the naming decision.
  function ident(snake: string, ...by: DecisionId[]): Token {
    if (!snake.includes('_')) return tok(snake, 'name', ...by)
    const text = a.naming === 'camel' ? snake.replace(/_(\w)/g, (_, c: string) => c.toUpperCase()) : snake
    return tok(text, 'name', 'naming', ...by)
  }

  function comment(text: string): Token {
    return tok(`${COMMENT_PREFIX[a.comments ?? 'slashes']} ${text}`, 'comment', 'comments')
  }

  function typeName(kind: NumberKind): string {
    return a.numbers ? TYPE_NAMES[a.numbers][kind] : kind
  }

  // `: Type` after a name, only with static typing
  function annotate(...type: Token[]): Token[] {
    return isStatic ? [tok(':', 'punct', 'typing'), space, ...type] : []
  }

  function numberType(kind: NumberKind): Token {
    return tok(typeName(kind), 'type', 'typing', 'numbers')
  }

  // Dynamic typing with sized numbers: the size shows up on the value instead of the name
  function sized(kind: NumberKind, value: Token[]): Token[] {
    const isSized = a.numbers === 'i32' || a.numbers === 'int32'
    if (a.typing !== 'dynamic' || !isSized) return value
    return [tok(typeName(kind), 'function', 'numbers'), tok('(', 'punct', 'numbers'), ...value, tok(')', 'punct', 'numbers')]
  }

  // Declaration keyword for a new variable
  function declare(mutable: boolean): Token[] {
    const kw = (word: string) => [keyword(word, 'variables'), space]
    switch (a.variables) {
      case undefined:
      case 'bare':
        return []
      case 'let-mut':
        return mutable ? [...kw('let'), ...kw('mut')] : kw('let')
      case 'const-let':
        return kw(mutable ? 'let' : 'const')
      case 'val-var':
        return kw(mutable ? 'var' : 'val')
    }
  }

  // End of a statement
  function end(): Token[] {
    switch (a.endings) {
      case undefined:
      case 'none':
        return []
      case 'semicolon':
        return [tok(';', 'punct', 'endings')]
    }
  }

  // Wraps an if condition
  function condition(cond: Token[]): Token[] {
    switch (a.if) {
      case undefined:
      case 'no-parens':
        return cond
      case 'parens':
        return [tok('(', 'punct', 'if'), ...cond, tok(')', 'punct', 'if')]
    }
  }

  // End of a block's first line
  function open(block: Block): Token[] {
    switch (a.blocks) {
      case undefined:
        return []
      case 'braces':
        return [space, tok('{', 'punct', 'blocks')]
      case 'then-end':
        if (block === 'if') return [space, keyword('then', 'blocks')]
        if (block === 'for') return [space, keyword('do', 'blocks')]
        return []
      case 'indent':
        return [tok(':', 'punct', 'blocks')]
    }
  }

  // Line that closes a block, if the block style has one
  function close(id: string, indent: number): Line[] {
    switch (a.blocks) {
      case undefined:
      case 'indent':
        return []
      case 'braces':
        return [{ id, indent, by: 'blocks', tokens: [tok('}', 'punct', 'blocks')] }]
      case 'then-end':
        return [{ id, indent, by: 'blocks', tokens: [keyword('end', 'blocks')] }]
    }
  }

  return { isStatic, ident, comment, typeName, annotate, numberType, sized, declare, end, condition, open, close }
}
