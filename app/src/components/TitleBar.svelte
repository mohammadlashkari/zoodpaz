<script lang="ts">
  import { talk } from '../data/talk'
  import { game } from '../lib/game.svelte'

  function reset() {
    if (confirm('Reset all choices and go back to the start screen?')) game.reset()
  }
</script>

<header class="grid h-9 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-bg2 bg-bg1 px-4 text-sm text-fg4">
  <span class="col-start-2">{game.fileName} — {game.answers.name || talk.title}</span>
  <button type="button" class="col-start-3 justify-self-end rounded px-2 hover:bg-bg2 hover:text-fg" onclick={reset}>reset</button>
</header>
