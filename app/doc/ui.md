# UI

Spec for the presentation UI: what it does and why. Talk content lives in `idea.md` (repo root) and `src/data/`. How the code is built: [structure.md](structure.md).

## How the Talk Runs

- The presenter runs the app full screen on a laptop connected to a projector (16:9).
- The audience votes by raising hands; the presenter clicks the winning option. No backend, no audience devices.
- Every choice changes the language being built, like a character creator in a game.
- Speaker notes (the `Script:` lists in `idea.md`) are not shown on screen.

## Flow

One step on screen at a time:

1. Start screen: the opener line from `idea.md` as code comments, logo and title, the speaker's name, link to the source code
2. Level intro: level number, title, question, number of decisions
3. One step per item in that level, in order: decisions and notes
4. Repeat for every level in `levels`
5. Final build: the finished language
6. Closing screen: a quote (`talk.closing` in `src/data/talk.ts`)

Level 3 has no data yet. It is added later, once its content is decided.

## Layout

The screen looks like a code editor window:

```
┌                  battle.zd — Zoodle                 reset ┐  title bar
├ 🐙 battle.zd ──────────────────────┬──────────────────────┤  file tab
│  1  // hit every monster in the room│ 🐙 Zoodle  .zd       │  character panel
│  2  fn battle(hero, monsters) {    ├──────────────────────┤
│  3 ▌    let crit_bonus = 1.5;      │ LEVEL 1 · 3/9        │  decision
│  4      for i in 0..len(monsters) {│ Loops                │
│  …                                 │ [1] for (i = 0; …)   │  option cards
│     code preview                   │ [2] for i in 0..n  ✓ │
│                                    │                      │
├────────────────────────────────────┴──────────────────────┤
│ LEVEL 1  Syntax & Appearance        42%  ‹ back   next ›  │  status bar
└───────────────────────────────────────────────────────────┘
```

- Level intros cover the editor and side panel with a dimmed overlay.
- Notes open as a second editor tab (`<id>.md`) next to `battle.zd` and take the full width: no side panel.
- The final build takes the full width too.
- The start and closing screens replace the editor and side panel.

## Elements

- **Title bar:** file name and language name, reset button. No window buttons.
- **File tab:** `battle.<extension>` with the mascot as the file icon; `untitled` until the extension is set.
- **Status bar:** level label, level title, progress as a percentage, back and next buttons (disabled at the ends).
- **Choice decision:** title plus option cards. A card shows its number key, the label (orange when `code` is set), the `detail` if any, and the languages that chose it. One pick per decision; the picked card is highlighted.
- **Text decision** (Level 0): a large input for name and file extension, no helper text. The extension input shows the `.` prefix before the text and strips leading dots and spaces, so `.zp` and `zp` both mean `zp`. Length limit from `maxLength` in the data (default 20).
- **Mascot:** a grid of 12 emoji (`allowed` in the data), and only those. Number keys pick the first 9.
- **Character panel:** name, extension, and mascot from Level 0, on every step after the start screen.
- **Live preview:** the example program (see Preview), with line numbers. No cursor.
- **Final build:** full width, the language's mascot, name and extension as a header above the finished program. No list of choices (every choice is visible in the code), no confetti.
- **Note:** an explanation screen for the audience (see Notes).

## Controls

- Mouse: click an option; back and next in the status bar.
- Keyboard (presentation clickers send arrow and Page keys):
  - `→`, `PageDown`, `Space`, `Enter`: next
  - `←`, `PageUp`: back
  - `1`–`9`: pick option N (or mascot N)
  - While typing in an input: `Enter` / `PageDown` (next), `PageUp` (back), `Esc` (leave the input). `→` with the text cursor at the end goes next and `←` at the start goes back, so a clicker that sends arrows works; elsewhere the arrows move the cursor.
- Name and extension inputs take focus on their step, so the presenter can type right away.
- Reset button for rehearsals, with a confirm.

## Behavior

- Choices and the current step are saved to localStorage. A page refresh loses nothing.
- On load, saved answers are checked against the current data, and anything no longer valid (a removed decision or option) is dropped. The step is saved by key (`decision:loops`), not position, so it survives data edits.
- Going back and changing a choice updates the preview.
- No stat bars. No sound.
- One decision per screen.

## Notes

Some topics need more explanation than an option card. A note is its own step: the clicker reaches it like any screen, and it counts in the percentage.

- Placed in a level's `items` list as `{ kind: 'note', id: 'typing' }`; its position decides whether it comes before or after a vote.
- Text in `src/data/notes/<id>.md`, markdown: headings, paragraphs, lists, code blocks, images. Rendered with `marked`, bundled at build time, styled in Gruvbox.
- Pictures next to the markdown in `src/data/notes/`, referenced by file name: `![Pills](pills.svg)`. Inlined into the build. A picture alone on its line floats right and the text wraps beside it.
- Speaker-only notes stay in `idea.md` and are not shown.
- The current notes (`go-for`, `typing`) are placeholders.

## Preview

The example program is a monster battle: `battle(hero, monsters)` loops over the monsters, applies a crit bonus (a float times an int, so conversions show) and lowers their hp. Every decision changes something visible in it.

- **Grows line by line.** A line appears once the decision that introduces it is voted (function → header, if → the two ifs, loops → the loop and `damage`, variables → `crit_bonus`, comments → the comment). Until then the editor is empty or partial.
- **Plain form for undecided parts.** Inside a visible line, parts that depend on undecided decisions are left out: no block markers, no semicolons, no declaration keyword, no types.
- **Highlights, git-gutter style.** On a decision step, lines that decision added get a green gutter bar and a fading green background. Tokens it shapes get a yellow highlight and the line a blue gutter bar, before and after the vote, so the audience sees what they are voting on.
- **Fits the screen.** The code font shrinks so the longest line fits.
- Odd combinations (indentation blocks with a C-style `for`, C-style function with dynamic typing) render as they are. That is part of the fun.

## Look

- Programming style: a code editor window with a character-creator flow inside it.
- Gruvbox dark colors (theme in `src/app.css`). No neon purple.
- One monospace font everywhere: JetBrains Mono, bundled from `@fontsource-variable/jetbrains-mono` so it works offline. Ligatures off, so `<=` looks like `<=`.
- Readable from the back of a room on a projector: everything is sized in `rem`, and the root font size scales with the window like a slide (about 21px at 1920×1080).
- Small animations on pick (Svelte transitions, CSS keyframes).
- Nothing blinks. No instruction text such as "press start" or "press → to begin": moving on is obvious.
- Logo: a pressure cooker (ZoodPaz, زودپز, means pressure cooker) in Gruvbox colors, `src/assets/logo.svg`. It is also the tab icon.
- No decorative chrome: no window buttons, no XP bar graphic.
- Tailwind for layout; Svelte `<style>` blocks for highlights and keyframes.

## Open Questions

Ask the user before deciding:

- Level 3 content (topics in `idea.md`)

## Working Rules

- Keep `idea.md` and `src/data/levels/` in sync.
- Run `make check` and `make build` after changes.
- Show proposed `idea.md` changes and wait for approval before applying them.
