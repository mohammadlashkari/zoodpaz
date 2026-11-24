<script lang="ts">
  import { game } from '../lib/game.svelte'
  import { stageOf } from '../lib/steps'

  const stage = $derived(stageOf(game.current))
</script>

<footer class="flex h-11 shrink-0 items-center bg-bg1 text-lg text-fg3">
  <span class="flex h-full items-center bg-yellow px-5 font-bold uppercase text-bg0">{stage.label}</span>
  <span class="px-5">{stage.title}</span>

  <span class="ml-auto px-5 tabular-nums text-fg">{Math.round(game.progress * 100)}%</span>
  <button type="button" class="item" disabled={game.isFirst} onclick={() => game.back()}>‹ back</button>
  <button type="button" class="item" disabled={game.isLast} onclick={() => game.next()}>next ›</button>
</footer>

<style>
  .item {
    height: 100%;
    padding: 0 1.25rem;
    color: var(--color-fg);
  }
  .item:hover:enabled {
    background: var(--color-bg2);
  }
  .item:disabled {
    color: var(--color-bg3);
  }
</style>
