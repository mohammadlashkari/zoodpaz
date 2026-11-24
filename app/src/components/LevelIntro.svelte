<script lang="ts">
  import { fade, fly } from 'svelte/transition'
  import type { Level } from '../data/types'
  import { decisionsOf } from '../lib/levels'

  let { level }: { level: Level } = $props()
</script>

<div class="absolute inset-0 z-10 flex items-center justify-center bg-bg0h/85 backdrop-blur-sm" transition:fade>
  <div class="text-center" in:fly={{ y: 30, duration: 500 }}>
    <div class="text-2xl tracking-[0.5em] text-yellow">LEVEL {level.id}</div>
    <h1 class="mt-5 text-[5rem] font-extrabold leading-none text-fg">{level.title}</h1>
    <p class="mt-8 text-[2.5rem] text-aqua">{level.question}</p>
    <p class="mt-6 text-xl text-fg4">{decisionsOf(level).length} decisions</p>
  </div>
</div>
