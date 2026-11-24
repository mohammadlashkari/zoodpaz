<script lang="ts">
  import { game } from '../lib/game.svelte'
</script>

<div class="flex items-center gap-5 border-b border-bg2 px-6 py-4">
  <div class="flex size-[4.5rem] shrink-0 items-center justify-center rounded border-2 border-bg2 bg-bg0 text-5xl">
    {#if game.answers.mascot}
      {#key game.answers.mascot}
        <span class="pop truncate">{game.answers.mascot}</span>
      {/key}
    {:else}
      <span class="text-3xl text-bg3">?</span>
    {/if}
  </div>
  <div class="min-w-0">
    <div class="truncate text-3xl font-bold {game.answers.name ? 'text-yellow' : 'text-bg3'}">
      {game.answers.name || 'unnamed'}
    </div>
    <div class="text-xl {game.answers.extension ? 'text-aqua' : 'text-bg3'}">
      .{game.answers.extension || '???'}
    </div>
  </div>
</div>

<style>
  .pop {
    animation: pop 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  @keyframes pop {
    from {
      transform: scale(0.3);
    }
  }
</style>
