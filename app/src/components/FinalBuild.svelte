<script lang="ts">
  import { fly } from 'svelte/transition'
  import { game } from '../lib/game.svelte'
  import type { Line } from '../lib/preview'
  import CodePreview from './CodePreview.svelte'

  // The finished program; every choice the room made is visible in it
  let { lines }: { lines: Line[] } = $props()
</script>

<div class="flex h-full flex-col">
  <!-- Left edge lines up with the code text, after the line-number gutter -->
  <header class="flex items-center gap-6 pb-2 pl-[5.25rem] pt-10" in:fly={{ y: 20, duration: 400 }}>
    <span class="text-[4.5rem] leading-none {game.answers.mascot ? '' : 'text-bg3'}">{game.answers.mascot || '?'}</span>
    <div>
      <h1 class="text-[3.5rem] font-extrabold leading-none text-yellow">{game.answers.name || 'unnamed'}</h1>
      <p class="mt-2 text-2xl text-aqua">.{game.answers.extension || '???'}</p>
    </div>
  </header>
  <div class="min-h-0 flex-1">
    <CodePreview {lines} />
  </div>
</div>
