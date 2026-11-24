export type Option = {
  id: string
  label: string
  // Render the label as code
  code?: boolean
  // Short explanation under the label
  detail?: string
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
  // Longest answer in characters (default 20)
  maxLength?: number
  // When set, the answer must be one of these (e.g. mascot emoji), picked from a grid
  suggestions?: readonly string[]
}

export type Decision = ChoiceDecision | TextDecision

// Explanation screen shown to the audience. Text lives in data/notes/<id>.md.
export type Note = {
  kind: 'note'
  id: string
}

// One screen of a level
export type LevelItem = Decision | Note

export type Level = {
  id: number
  title: string
  question: string
  // Screens in the order they are shown
  items: readonly LevelItem[]
}
