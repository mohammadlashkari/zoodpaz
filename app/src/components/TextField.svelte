<script lang="ts">
  import { onMount } from 'svelte'
  import type { TextDecision } from '../data/types'
  import { maxLengthOf } from '../lib/answers'
  import { game } from '../lib/game.svelte'

  let { decision }: { decision: TextDecision } = $props()
  let input: HTMLInputElement

  onMount(() => input.focus())

  function oninput(event: Event) {
    const el = event.currentTarget as HTMLInputElement
    game.pick(decision.id, el.value)
    // Show the cleaned text, e.g. ".zp" becomes "zp"
    const value = game.answer(decision.id) ?? ''
    if (el.value !== value) el.value = value
  }
</script>

<label
  class="flex items-center gap-1 rounded border-2 border-bg3 bg-bg0 px-4 py-3 text-[2.25rem] focus-within:border-yellow"
>
  {#if decision.prefix}
    <span class="text-fg4">{decision.prefix}</span>
  {/if}
  <input
    bind:this={input}
    value={game.answer(decision.id) ?? ''}
    {oninput}
    maxlength={maxLengthOf(decision)}
    spellcheck="false"
    autocomplete="off"
    aria-label={decision.title}
    class="min-w-0 flex-1 bg-transparent text-yellow caret-yellow outline-none"
  />
</label>
