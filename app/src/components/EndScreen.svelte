<script lang="ts">
  import { fly } from 'svelte/transition'
  import { talk } from '../data/talk'
</script>

<div class="flex flex-1 items-center justify-center bg-bg0">
  <figure class="max-w-[64rem] px-12" in:fly={{ y: 20, duration: 500 }}>
    <blockquote class="text-[3.25rem] font-bold leading-snug text-fg">“{talk.closing.quote}”</blockquote>
    <figcaption class="mt-10 text-[2rem] text-yellow">— {talk.closing.by}</figcaption>
  </figure>
</div>
