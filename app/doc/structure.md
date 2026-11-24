# Structure

```
app/
├── doc/                  project docs
├── public/               static files served as-is (logo.svg, also the favicon; notes/ pictures)
└── src/
    ├── main.ts           entry, mounts App
    ├── App.svelte        root component
    ├── app.css           Tailwind import and theme
    ├── data/             talk content, no logic
    │   ├── types.ts      Level, Decision, Note, Option types
    │   ├── talk.ts       start and final screen text, source link
    │   ├── levels/       one file per level, index.ts lists them in order
    │   └── notes/        one markdown file per note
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

## Rules

- `data/` is content only and mirrors `idea.md`. Adding or changing a decision is an edit in a level file.
- `lib/` is plain TypeScript with no markup. Files that use runes (`$state`, `$derived`) end in `.svelte.ts`.
- `components/` holds Svelte components, file names in PascalCase.
- Imports go one way: `components` → `lib` → `data`.
