<script lang="ts">
  import type { TextDecision } from '../data/types'
  import { game } from '../lib/game.svelte'

  let { decision }: { decision: TextDecision } = $props()

  const picked = $derived(game.answer(decision.id))
</script>

<div class="grid grid-cols-6 gap-2">
  {#each decision.suggestions ?? [] as emoji, i (emoji)}
    <button
      type="button"
      class="tile relative flex aspect-square items-center justify-center rounded border-2 text-[2.6rem]"
      class:picked={picked === emoji}
      onclick={() => game.pick(decision.id, emoji)}
    >
      {emoji}
      {#if i < 9}
        <kbd class="absolute left-1 top-0.5 text-xs text-fg4">{i + 1}</kbd>
      {/if}
    </button>
  {/each}
</div>

<style>
  .tile {
    border-color: var(--color-bg2);
    background: var(--color-bg0);
  }
  .tile:hover {
    border-color: var(--color-bg4);
  }
  .tile.picked {
    border-color: var(--color-yellow);
    background: var(--color-bg1);
  }
</style>
