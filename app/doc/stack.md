# Stack

Presentation UI for ZoodPaz. Static site that runs offline. No backend.

| Part | Choice |
|---|---|
| Runtime | Node.js 22.12+ (current LTS recommended) |
| Package manager | npm |
| Build tool | Vite 8 |
| UI | Svelte 5 + TypeScript (plain Svelte, no SvelteKit) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), Svelte `<style>` blocks for custom effects |
| Extras | `canvas-confetti`, `marked` (notes), JetBrains Mono via `@fontsource-variable/jetbrains-mono` (bundled, works offline) |

## Commands

Run from the repo root:

```sh
make install  # install exact versions from the lockfile
make dev      # dev server
make build    # static build into app/dist
make preview  # serve the build
make check    # type-check
make clean    # remove build output and dependencies
```

Targets that need dependencies run `npm ci` first whenever `package-lock.json` changed.

## Notes

- Keep TypeScript on 6.x: svelte-check does not support TypeScript 7 yet.
