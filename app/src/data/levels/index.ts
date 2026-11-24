import type { Level } from '../types'
import { level0 } from './level0'
import { level1 } from './level1'
import { level2 } from './level2'

// `as const` keeps the literal ids, so lib/answers.ts can derive typed ids from them
export const levels = [level0, level1, level2] as const satisfies readonly Level[]
