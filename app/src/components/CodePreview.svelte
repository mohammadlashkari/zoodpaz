<script lang="ts">
  import { flip } from 'svelte/animate'
  import { fade, fly } from 'svelte/transition'
  import type { Line } from '../lib/preview'

  // active: the decision on screen. Its lines and tokens get highlighted, git-gutter style.
  let { lines, active }: { lines: Line[]; active?: string } = $props()

  const shapedBy = (by: string[]) => active !== undefined && by.includes(active)

  // Widest line in characters, so the font can shrink to fit it. At least 40, so short programs stay at full size.
  const columns = $derived(
    Math.max(40, ...lines.map((line) => line.indent * 4 + line.tokens.reduce((n, t) => n + [...t.text].length, 0))),
  )
</script>

<div class="fit">
  <div class="code py-4" style:--columns={columns}>
    {#each lines as line, n (line.id)}
      <div
        class="row"
        animate:flip={{ duration: 300 }}
        in:fly={{ x: -40, duration: 400 }}
        out:fade={{ duration: 150 }}
      >
        <span class="num">{n + 1}</span>
        <span
          class="mark"
          class:added={line.by === active}
          class:changed={line.by !== active && line.tokens.some((t) => shapedBy(t.by))}
        ></span>
        <span class="text" class:flash={line.by === active} style:padding-left="{line.indent * 4}ch">
          {#each line.tokens as t, i (`${i}:${t.text}`)}
            <span class="t-{t.kind}" class:hl={line.by !== active && shapedBy(t.by)}>{t.text}</span>
          {/each}
        </span>
      </div>
    {/each}
    {#if lines.length === 0}
      <!-- An empty file still has line 1 -->
      <div class="row"><span class="num">1</span></div>
    {/if}
  </div>
</div>

<style>
  .fit {
    container-type: inline-size;
  }
  .code {
    /* A character is 0.6em wide; the gutter takes about 8 more */
    font-size: min(1.5rem, 100cqw / ((var(--columns) + 9) * 0.6));
    line-height: 1.65;
  }
  .row {
    display: flex;
    white-space: pre;
  }
  .num {
    flex-shrink: 0;
    width: 4ch;
    padding-right: 1ch;
    text-align: right;
    color: var(--color-bg3);
    user-select: none;
  }
  .mark {
    flex-shrink: 0;
    width: 0.3rem;
    margin-right: 1.5ch;
  }
  /* Git gutter: green = line added by this vote, blue = line changed by it */
  .mark.added {
    background: var(--color-green);
  }
  .mark.changed {
    background: var(--color-blue);
  }
  .text {
    flex: 1;
    padding-right: 1rem;
    transition: padding-left 0.3s;
  }
  .text.flash {
    animation: line-flash 1.2s ease-out both;
  }
  @keyframes line-flash {
    from {
      background: color-mix(in srgb, var(--color-green) 35%, transparent);
    }
    to {
      background: color-mix(in srgb, var(--color-green) 8%, transparent);
    }
  }
  .hl {
    border-radius: 0.2rem;
    animation: token-flash 1.2s ease-out both;
  }
  @keyframes token-flash {
    from {
      background: color-mix(in srgb, var(--color-yellow) 55%, transparent);
    }
    to {
      background: color-mix(in srgb, var(--color-yellow) 16%, transparent);
    }
  }

  .t-keyword {
    color: var(--color-red);
  }
  .t-function {
    color: var(--color-green);
  }
  .t-name,
  .t-plain {
    color: var(--color-fg);
  }
  .t-property {
    color: var(--color-blue);
  }
  .t-type {
    color: var(--color-yellow);
  }
  .t-number {
    color: var(--color-purple);
  }
  .t-comment {
    color: var(--color-gray);
    font-style: italic;
  }
  .t-punct {
    color: var(--color-fg3);
  }
</style>
