// The example program: a hero hits every monster in the room, written in the language built so far.
//
// It grows line by line: a line appears once the decision that introduces it is made
// (function → header, variables → crit_bonus, loops → the loop and damage, if → both ifs,
// comments → the comment). crit_bonus is a float and damage an int, so a crit shows conversions.

import type { Answers, DecisionId, OptionId } from '../answers'
import { syntax, type Syntax } from './syntax'
import { call, op, space, tok, type Line, type Token } from './tokens'

const hero = (): Token[] => [tok('hero', 'name')]
const monster = (): Token[] => [tok('monsters', 'name'), tok('[', 'punct'), tok('i', 'name'), tok(']', 'punct')]
const prop = (object: Token[], name: string): Token[] => [...object, tok('.', 'punct'), tok(name, 'property')]
const damage = (...by: DecisionId[]) => tok('damage', 'name', ...by)
const len = () => call('len', [tok('monsters', 'name')])

function header(s: Syntax, fn: OptionId<'function'>): Token[] {
  const name = tok('battle', 'function', 'function')
  if (fn !== 'c-style') {
    return [
      tok(fn, 'keyword', 'function'),
      space,
      name,
      tok('('),
      tok('hero', 'name'),
      ...s.annotate(tok('Hero', 'type', 'typing')),
      tok(', '),
      tok('monsters', 'name'),
      ...s.annotate(tok('[Monster]', 'type', 'typing')),
      tok(')'),
      ...s.open('function'),
    ]
  }
  // C style: no keyword; with static typing, types go before names
  if (!s.isStatic) {
    return [name, tok('('), tok('hero', 'name'), tok(', '), tok('monsters', 'name'), tok(')'), ...s.open('function')]
  }
  return [
    tok('void', 'type', 'function', 'typing'),
    space,
    name,
    tok('('),
    tok('Hero', 'type', 'typing'),
    space,
    tok('hero', 'name'),
    tok(', '),
    tok('Monster[]', 'type', 'typing'),
    space,
    tok('monsters', 'name'),
    tok(')'),
    ...s.open('function'),
  ]
}

function loop(s: Syntax, style: OptionId<'loops'>, fromOne: boolean): Token[] {
  const kw = (word: string) => tok(word, 'keyword', 'loops')
  const i = tok('i', 'name')
  const first = tok(fromOne ? '1' : '0', 'number', 'index')
  // Ranges exclude their end, so counting from 1 needs one more to reach the last monster
  const last = fromOne ? [...len(), ...op('+', 'index'), tok('1', 'number', 'index')] : len()
  switch (style) {
    case 'c-style':
      return [
        kw('for'),
        space,
        tok('(', 'punct', 'loops'),
        i,
        ...op('='),
        first,
        tok(';', 'punct', 'loops'),
        space,
        i,
        ...op(fromOne ? '<=' : '<', 'index'),
        ...len(),
        tok(';', 'punct', 'loops'),
        space,
        i,
        tok('++'),
        tok(')', 'punct', 'loops'),
        ...s.open('for'),
      ]
    case 'range':
      return [kw('for'), space, i, space, kw('in'), space, first, tok('..', 'punct', 'loops'), ...last, ...s.open('for')]
    case 'range-fn': {
      const args = fromOne ? [first, tok(', '), ...last] : last
      return [kw('for'), space, i, space, kw('in'), space, ...call('range', args, 'loops'), ...s.open('for')]
    }
  }
}

// damage = damage * crit_bonus, with or without explicit conversions
function critHit(a: Answers, s: Syntax): Token[] {
  const bonus = s.ident('crit_bonus', 'conversions')
  const explicit = a.conversions === 'explicit' && a.numbers !== 'number'
  const product = explicit
    ? call(s.typeName('int'), [...call(s.typeName('float'), [damage()], 'conversions'), ...op('*'), bonus], 'conversions')
    : [damage('conversions'), ...op('*', 'conversions'), bonus]
  return [damage(), ...op('='), ...product, ...s.end()]
}

export function battle(a: Answers): Line[] {
  const s = syntax(a)
  const lines: Line[] = []
  const add = (by: DecisionId, id: string, indent: number, tokens: Token[]) => lines.push({ id, by, indent, tokens })
  // Lines inside the loop sit one level deeper once the loop exists
  const inner = a.loops ? 2 : 1

  if (a.comments) add('comments', 'comment', 0, [s.comment('hit every monster in the room')])
  if (a.function) add('function', 'header', 0, header(s, a.function))
  if (a.variables) {
    add('variables', 'crit', 1, [
      ...s.declare(false),
      s.ident('crit_bonus'),
      ...s.annotate(s.numberType('float')),
      ...op('='),
      ...s.sized('float', [tok('1.5', 'number')]),
      ...s.end(),
    ])
  }
  if (a.loops) {
    add('loops', 'for', 1, loop(s, a.loops, a.index === 'one'))
    add('loops', 'damage', 2, [
      ...s.declare(true),
      damage(),
      ...s.annotate(s.numberType('int')),
      ...op('='),
      ...s.sized('int', [...prop(hero(), 'power'), ...op('-'), ...prop(monster(), 'armor')]),
      ...s.end(),
    ])
  }
  if (a.if) {
    add('if', 'if-lucky', inner, [tok('if', 'keyword', 'if'), space, ...s.condition(prop(hero(), 'lucky')), ...s.open('if')])
    add('if', 'crit-hit', inner + 1, critHit(a, s))
    lines.push(...s.close('if-lucky-end', inner))
    add('if', 'if-damage', inner, [
      tok('if', 'keyword', 'if'),
      space,
      ...s.condition([damage(), ...op('>'), tok('0', 'number')]),
      ...s.open('if'),
    ])
    add('if', 'hit', inner + 1, [...prop(monster(), 'hp'), ...op('='), ...prop(monster(), 'hp'), ...op('-'), damage(), ...s.end()])
    lines.push(...s.close('if-damage-end', inner))
  }
  if (a.loops) lines.push(...s.close('for-end', 1))
  if (a.function) lines.push(...s.close('function-end', 0))

  return lines
}
