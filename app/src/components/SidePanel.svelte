<script lang="ts">
  import { fly } from 'svelte/transition'
  import type { Step } from '../lib/steps'
  import CharacterPanel from './CharacterPanel.svelte'
  import DecisionStep from './DecisionStep.svelte'
  import FinalBuild from './FinalBuild.svelte'

  let { step }: { step: Step } = $props()
</script>

<aside class="flex w-[36%] shrink-0 flex-col border-l border-bg2 bg-bg0h">
  <CharacterPanel />
  <div class="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
    {#key step.key}
      <div in:fly={{ x: 40, duration: 250 }}>
        {#if step.kind === 'decision'}
          <DecisionStep level={step.level} decision={step.decision} />
        {:else if step.kind === 'final'}
          <FinalBuild />
        {/if}
      </div>
    {/key}
  </div>
</aside>
