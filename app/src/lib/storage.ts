// Saves progress in localStorage so a page refresh loses nothing.

const KEY = 'zoodpaz'

type Saved = {
  // Key of the current step (see steps.ts)
  step: string
  answers: object
}

// Raw saved data. Callers validate it: it may come from an older version of the app.
export function load(): { step?: unknown; answers?: unknown } {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return saved && typeof saved === 'object' ? saved : {}
  } catch {
    return {}
  }
}

export function save(state: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage blocked or full: the talk goes on, only refresh-proofing is lost
  }
}
