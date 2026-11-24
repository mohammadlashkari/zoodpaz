export type Option = {
  id: string
  label: string
  // Render the label as code
  code?: boolean
  // Short explanation under the label
  note?: string
  // Real languages that made this choice
  langs: readonly string[]
}

export type ChoiceDecision = {
  kind: 'choice'
  id: string
  title: string
  options: readonly Option[]
}

// Free-text answer, e.g. the language name
export type TextDecision = {
  kind: 'text'
  id: string
  title: string
  // Shown before the input, e.g. "." for a file extension
  prefix?: string
  // When set, the answer must be one of these (e.g. mascot emoji), picked from a grid
  suggestions?: readonly string[]
}

export type Decision = ChoiceDecision | TextDecision

export type Level = {
  id: number
  title: string
  question: string
  decisions: readonly Decision[]
}
