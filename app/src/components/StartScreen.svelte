<script lang="ts">
  import { talk } from '../data/talk'
  import { game } from '../lib/game.svelte'
</script>

<div class="flex flex-1 flex-col items-center justify-center bg-bg0">
  <div>
    <p class="text-[2rem] italic leading-snug text-gray">
      {#each talk.opener as line (line)}
        // {line}<br />
      {/each}
    </p>
    <h1 class="mt-10 text-[10rem] font-extrabold leading-none text-yellow">{talk.title}</h1>
    <button type="button" class="mt-20 text-[2.5rem] text-green" onclick={() => game.next()}>▶ PRESS START</button>
    <p class="mt-16 text-2xl text-fg4">
      source:
      <a href={talk.source} target="_blank" rel="noreferrer" class="text-aqua hover:underline">
        {talk.source.replace(/^https:\/\//, '')}
      </a>
    </p>
  </div>
</div>
