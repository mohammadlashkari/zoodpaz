<script lang="ts">
  import type { Snippet } from 'svelte'

  let { name, active, icon }: { name: string; active: boolean; icon: Snippet } = $props()
</script>

<div class="tab flex items-center gap-2 border-t-2 px-5 text-lg" class:active>
  {@render icon()}
  <span>{name}</span>
</div>

<style>
  .tab {
    border-color: transparent;
    color: var(--color-fg4);
  }
  .tab.active {
    border-color: var(--color-yellow);
    background: var(--color-bg0);
    color: var(--color-fg);
  }
</style>
