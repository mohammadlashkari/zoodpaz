<script lang="ts">
  import type { Option } from '../data/types'

  let { option, index, picked, onpick }: { option: Option; index: number; picked: boolean; onpick: () => void } =
    $props()
</script>

<button
  type="button"
  class="card flex w-full items-center gap-4 rounded border-2 px-4 py-1.5 text-left"
  class:picked
  onclick={onpick}
>
  <kbd class="flex size-8 shrink-0 items-center justify-center rounded bg-bg1 text-base text-fg4">{index + 1}</kbd>
  <span class="flex min-w-0 flex-1 flex-col">
    <span class="text-[1.5rem] leading-snug {option.code ? 'text-orange' : 'font-bold text-fg'}">{option.label}</span>
    <span class="text-base text-fg4">
      {#if option.detail}<span class="text-aqua">{option.detail}</span> ·
      {/if}{option.langs.join(', ')}
    </span>
  </span>
  {#if picked}
    <span class="check text-2xl text-green">✓</span>
  {/if}
</button>

<style>
  .card {
    border-color: var(--color-bg2);
    background: var(--color-bg0);
    transition:
      border-color 0.15s,
      background 0.15s;
  }
  .card:hover {
    border-color: var(--color-bg4);
  }
  .card.picked {
    border-color: var(--color-yellow);
    background: var(--color-bg1);
    animation: picked 0.3s ease-out;
  }
  .check {
    animation: picked 0.3s ease-out;
  }
  @keyframes picked {
    from {
      transform: scale(0.96);
    }
  }
</style>
