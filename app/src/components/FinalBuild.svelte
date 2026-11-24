<script lang="ts">
  import confetti from 'canvas-confetti'
  import { onMount } from 'svelte'
  import { talk } from '../data/talk'
  import { answerLabel } from '../lib/answers'
  import { game } from '../lib/game.svelte'
  import { choiceLevels, decisionsOf } from '../lib/levels'

  onMount(() => {
    const theme = getComputedStyle(document.documentElement)
    const colors = ['yellow', 'green', 'aqua', 'blue', 'orange', 'red', 'purple'].map((name) =>
      theme.getPropertyValue(`--color-${name}`).trim(),
    )
    const fire = (x: number) =>
      confetti({ particleCount: 120, spread: 80, startVelocity: 55, origin: { x, y: 0.8 }, colors, disableForReducedMotion: true })
    fire(0.5)
    const timers = [setTimeout(() => fire(0.2), 300), setTimeout(() => fire(0.8), 550)]
    return () => {
      timers.forEach(clearTimeout)
      confetti.reset()
    }
  })
</script>

<div class="px-6 py-5">
  <div class="text-base uppercase tracking-widest text-fg4">{talk.final.label}</div>
  <h2 class="mt-1 text-[2.25rem] font-bold leading-tight text-fg">{talk.final.title}</h2>

  <!-- Level 0 (name, extension, mascot) is already in the character panel -->
  {#each choiceLevels as level (level.id)}
    <h3 class="mt-4 text-base uppercase tracking-widest text-yellow">Level {level.id} · {level.title}</h3>
    <dl class="mt-1 text-lg">
      {#each decisionsOf(level) as decision (decision.id)}
        {@const answer = answerLabel(decision, game.answer(decision.id))}
        <div class="flex items-baseline gap-2">
          <dt class="text-fg4">{decision.title}</dt>
          <span class="flex-1 border-b-2 border-dotted border-bg2"></span>
          <dd class={answer ? 'text-orange' : 'text-bg3'}>{answer ?? '—'}</dd>
        </div>
      {/each}
    </dl>
  {/each}
</div>
