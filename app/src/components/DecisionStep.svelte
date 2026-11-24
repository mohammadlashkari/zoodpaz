<script lang="ts">
  import type { Decision, Level } from '../data/types'
  import { game } from '../lib/game.svelte'
  import { decisionsOf } from '../lib/levels'
  import MascotPicker from './MascotPicker.svelte'
  import OptionCard from './OptionCard.svelte'
  import TextField from './TextField.svelte'

  let { level, decision }: { level: Level; decision: Decision } = $props()

  // Notes are not counted: "3/9" means the third of nine votes
  const decisions = $derived(decisionsOf(level))
  const number = $derived(decisions.indexOf(decision) + 1)
</script>

<div class="px-6 py-4">
  <div class="text-base uppercase tracking-widest text-fg4">
    Level {level.id} · {number}/{decisions.length}
  </div>
  <h2 class="mt-1 text-[2.25rem] font-bold leading-tight text-fg">{decision.title}</h2>

  <div class="mt-4">
    {#if decision.kind === 'choice'}
      <div class="flex flex-col gap-1.5">
        {#each decision.options as option, i (option.id)}
          <OptionCard
            {option}
            index={i}
            picked={game.answer(decision.id) === option.id}
            onpick={() => game.pick(decision.id, option.id)}
          />
        {/each}
      </div>
    {:else if decision.suggestions}
      <MascotPicker {decision} />
    {:else}
      <TextField {decision} />
    {/if}
  </div>
</div>
