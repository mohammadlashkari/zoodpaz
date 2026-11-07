# Structure

```
app/
├── doc/                  project docs
├── public/               static files served as-is (favicon, fonts, sounds)
└── src/
    ├── main.ts           entry, mounts App
    ├── App.svelte        root component
    ├── app.css           Tailwind import and theme
    ├── data/             talk content, no logic
    │   ├── types.ts      Level, Decision, Option types
    │   └── levels/       one file per level, index.ts lists them in order
    ├── lib/              logic, no UI (planned)
    │   ├── game.svelte.ts    choices state, saved to localStorage
    │   └── preview.ts        choices → code preview
    └── components/       Svelte UI components (planned)
```

## Rules

- `data/` is content only and mirrors `idea.md`. Adding or changing a decision is an edit in a level file.
- `lib/` is plain TypeScript with no markup. Files that use runes (`$state`, `$derived`) end in `.svelte.ts`.
- `components/` holds Svelte components, file names in PascalCase.
- Imports go one way: `components` → `lib` → `data`.
