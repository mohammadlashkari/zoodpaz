# UI

Spec for the presentation UI. Talk content lives in `idea.md` (repo root) and `src/data/levels/`.

## How the Talk Runs

- The presenter runs the app full screen on a laptop connected to a projector (16:9).
- The audience votes by raising hands; the presenter clicks the winning option. No backend, no audience devices.
- Every choice changes the language being built, like a character creator in a game.
- Speaker notes (the `Script:` lists in `idea.md`) are not shown on screen.

## Flow

One step on screen at a time:

1. Level intro: level number, title, question
2. One step per decision in that level
3. Repeat for every level in `levels`
4. Final build: the finished language

Level 3 and Final Build have no data yet.

## Layout

```
┌───────────────────────────────────────────────────────┐
│ LEVEL 1 · Syntax & Appearance     [██████░░░░░░] 45%  │  progress bar
├───────────────────────────────┬───────────────────────┤
│ Function                      │ <name> <ext> <mascot> │  character panel
│                               ├───────────────────────┤
│ [ fn ]     [ func ]  [ ... ]  │ <code preview>        │  live preview
│ Rust, Zig  Go, Swift          │                       │
├───────────────────────────────┴───────────────────────┤
│ ← back                                       next →   │
└───────────────────────────────────────────────────────┘
```

## Elements

- **Progress bar:** percent of steps done, fills up like an XP bar.
- **Level header:** `Level N · Title`.
- **Choice decision:** title plus option cards. A card shows the label (monospace when `code` is set) and the languages that chose it. One pick per decision; the picked card is highlighted.
- **Text decision** (Level 0): an input field for name, file extension, mascot.
- **Character panel:** shows name, extension, and mascot from Level 0 on every later step.
- **Live preview:** a small example program written in the language so far. Re-renders on every choice.
- **Final build:** all choices as a character sheet, the full example program, confetti.

## Controls

- Mouse: click an option, back and next buttons.
- Keyboard (presentation clickers send arrow and Page keys):
  - `→`, `PageDown`, `Space`: next
  - `←`, `PageUp`: back
  - `1`–`9`: pick option N
  - Shortcuts are off while typing in an input.
- Reset button for rehearsals, with a confirm.

## Behavior

- Choices and the current step are saved to localStorage. A page refresh loses nothing.
- Going back and changing a choice updates the preview.
- No stat bars.

## Look

- Game character-creator feel.
- Readable from the back of a room on a projector: large text, high contrast.
- Pixel font (e.g. Press Start 2P) for headings, stored in `public/fonts/` so it works offline. Monospace for code.
- Small animations on pick (Svelte transitions). Confetti (`canvas-confetti`) on the final build.
- Tailwind for layout; Svelte `<style>` blocks for glows and keyframes.

## Code

- **State:** `src/lib/game.svelte.ts`. Current step, answers as `Record<decisionId, optionId | string>`, saved to localStorage, reset. Keep "pick an option" in one function so phone voting can call it later.
- **Preview:** `src/lib/preview.ts`. Turns answers into tokens (keyword, name, number, string, comment, punctuation). A small custom highlighter renders them; the language is invented, so no existing highlighter knows it.
- **Components** in `src/components/`: `ProgressBar`, `LevelIntro`, `DecisionStep`, `OptionCard`, `CharacterPanel`, `CodePreview`, `FinalBuild`.
- Imports go one way: `components` → `lib` → `data`.

## Build Order

1. Game state and the step list
2. `DecisionStep`, `OptionCard`, navigation, keyboard
3. `ProgressBar`, `LevelIntro`
4. Level 0 inputs, `CharacterPanel`
5. `preview.ts`, `CodePreview`
6. `FinalBuild`, confetti
7. Look: font, colors, animations

## Open Questions

Ask the user before deciding:

- Which example program the preview shows (one idea: a small game-themed function like `attack(hero, monster)`)
- How undecided choices appear in the preview
- Colors and theme; mascot visuals (emoji, image, drawing)
- A start screen before Level 0? (`idea.md` opener: "Now AI can build anything, so let's build our own programming language")
- Level 3 and Final Build content
- Sound effects

## Working Rules

- Keep `idea.md` and `src/data/levels/` in sync.
- Run `make check` and `make build` after changes.
- Show proposed `idea.md` changes and wait for approval before applying them.
