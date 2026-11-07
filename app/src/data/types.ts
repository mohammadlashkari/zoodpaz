export type Option = {
  id: string
  label: string
  // Render the label in monospace
  code?: boolean
  // Real languages that made this choice
  langs: string[]
}

export type ChoiceDecision = {
  kind: 'choice'
  id: string
  title: string
  options: Option[]
}

// Free-text answer, e.g. the language name
export type TextDecision = {
  kind: 'text'
  id: string
  title: string
}

export type Decision = ChoiceDecision | TextDecision

export type Level = {
  id: number
  title: string
  question: string
  decisions: Decision[]
}
