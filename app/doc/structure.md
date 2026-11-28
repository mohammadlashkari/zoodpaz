# Structure

How the presentation app is built. What it does and why: [ui.md](ui.md).

## Stack

Static site that runs offline. No backend. `make build` writes one self-contained file, `app/dist/index.html` (`vite-plugin-singlefile`): code, styles, fonts and pictures inlined, so it opens by double-click from a USB stick, without a server. Keep assets imported from `src/`, not in a `public/` folder, so they get inlined too.

| Part | Choice |
|---|---|
| Runtime | Node.js 22.12+ (current LTS recommended) |
| Package manager | npm |
| Build tool | Vite 8 |
| UI | Svelte 5 + TypeScript (plain Svelte, no SvelteKit) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), Svelte `<style>` blocks for custom effects |
| Extras | `marked` (notes), JetBrains Mono via `@fontsource-variable/jetbrains-mono` (bundled, works offline) |

Commands: `make help` from the repo root. Targets that need dependencies run `npm ci` first whenever `package-lock.json` changed.

Keep TypeScript on 6.x: svelte-check does not support TypeScript 7 yet.

## Files

```
app/
├── doc/                  project docs
└── src/
    ├── main.ts           entry, sets the tab icon, mounts App
    ├── assets/           logo.svg (start screen and tab icon)
    ├── App.svelte        root component
    ├── app.css           Tailwind import and theme
    ├── data/             talk content, no logic
    │   ├── types.ts      Level, Decision, Note, Option types
    │   ├── talk.ts       start, final and closing screen text, author, source link
    │   ├── levels/       one file per level, index.ts lists them in order
    │   └── notes/        one markdown file per note, and its pictures
    ├── lib/              logic, no UI
    │   ├── answers.ts        typed ids from the data, answer validation
    │   ├── levels.ts         levels in generic shape, decisions per level
    │   ├── notes.ts          note markdown → HTML
    │   ├── steps.ts          step list built from the levels
    │   ├── game.svelte.ts    current step and answers
    │   ├── storage.ts        localStorage read/write
    │   ├── keyboard.ts       keys → next, back, pick
    │   └── preview/          answers → example program as tokens
    │       ├── tokens.ts         token and line types, helpers
    │       ├── syntax.ts         spelling that depends on answers
    │       └── battle.ts         the example program
    └── components/       Svelte UI components
```

`App.svelte` only lays out the components; each component reads state from `lib/game.svelte.ts`.

## Key Ideas

- **Typed ids.** Level files are `as const satisfies Level`. `lib/answers.ts` derives `DecisionId`, `OptionId<D>` and `Answers` from them, so a misspelled decision or option id in the logic is a compile error. Lookup tables use `satisfies Record<OptionId<…>, …>` and switches over answers are exhaustive, so a new option without handling fails `make check`.
- **One way to answer.** `game.pick()` is the only way an answer changes: it cleans typed text (`normalize`) and rejects values the data does not allow, so phone voting can call it later. Saved answers go through the same checks on load (`sanitize`).
- **Stable step keys.** Progress is saved by step key (`decision:loops`), not position, so it survives data edits. `lib/levels.ts` fails at load if two decisions or two notes share an id.
- **Preview tokens.** `lib/preview/` turns answers into lines of tokens, each tagged with the decisions that shape it; `CodePreview` colors them and highlights what the current vote changes. The language is invented, so no existing highlighter knows it.
- **Never break the talk.** Storage errors are swallowed (`lib/storage.ts`); held keys and keys pressed while an input method is composing are ignored (`lib/keyboard.ts`).

## Rules

- `data/` is content only and mirrors `idea.md`. Adding or changing a decision is an edit in a level file.
- `lib/` is plain TypeScript with no markup. Files that use runes (`$state`, `$derived`) end in `.svelte.ts`.
- `components/` holds Svelte components, file names in PascalCase.
- Imports go one way: `components` → `lib` → `data`.
