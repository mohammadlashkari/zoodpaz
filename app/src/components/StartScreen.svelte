<script lang="ts">
  import { talk } from '../data/talk'

  // Works under any deploy path, unlike a bare "/logo.svg"
  const logo = `${import.meta.env.BASE_URL}logo.svg`
</script>

<div class="flex flex-1 flex-col items-center justify-center bg-bg0">
  <div>
    <p class="text-[2rem] italic leading-snug text-gray">
      {#each talk.opener as line (line)}
        // {line}<br />
      {/each}
    </p>
    <h1 class="mt-10 flex items-center gap-8 text-[10rem] font-extrabold leading-none text-yellow">
      <img src={logo} alt="" class="h-[11rem]" />
      {talk.title}
    </h1>
    <p class="mt-16 text-2xl text-fg3">by {talk.author}</p>
    <p class="mt-3 text-2xl text-fg4">
      source:
      <a href={talk.source} target="_blank" rel="noreferrer" class="text-aqua hover:underline">
        {talk.source.replace(/^https:\/\//, '')}
      </a>
    </p>
  </div>
</div>
