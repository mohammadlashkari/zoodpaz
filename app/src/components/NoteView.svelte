<script lang="ts">
  import { fly } from 'svelte/transition'
  import { noteHtml } from '../lib/notes'

  let { id }: { id: string } = $props()

  const html = $derived(noteHtml(id))
</script>

<!-- Markdown comes from our own data/notes files, not from users, so {@html} is safe -->
<article class="note h-full overflow-y-auto px-[6rem] py-10" in:fly={{ y: 20, duration: 300 }}>
  {@html html}
</article>

<style>
  .note {
    font-size: 1.5rem;
    line-height: 1.6;
    color: var(--color-fg);
  }
  .note :global(h1) {
    margin-bottom: 1.5rem;
    font-size: 3rem;
    font-weight: 800;
    line-height: 1.15;
    color: var(--color-yellow);
  }
  .note :global(h2) {
    margin: 2rem 0 1rem;
    font-size: 2.1rem;
    font-weight: 700;
    color: var(--color-orange);
  }
  .note :global(p),
  .note :global(ul),
  .note :global(ol),
  .note :global(pre) {
    margin: 1.25rem 0;
  }
  .note :global(ul) {
    list-style: '- ';
    padding-left: 2ch;
  }
  .note :global(ol) {
    list-style: decimal;
    padding-left: 3ch;
  }
  .note :global(li::marker) {
    color: var(--color-gray);
  }
  .note :global(strong) {
    color: var(--color-aqua);
  }
  .note :global(em) {
    color: var(--color-fg4);
  }
  .note :global(code) {
    color: var(--color-orange);
  }
  .note :global(pre) {
    /* Sits beside a floated picture instead of running under it */
    display: flow-root;
    /* As wide as the code, so blocks beside and below a picture look alike */
    width: fit-content;
    max-width: 100%;
    padding: 1.25rem 3rem 1.25rem 1.75rem;
    border-left: 0.3rem solid var(--color-bg3);
    background: var(--color-bg0h);
    font-size: 1.3rem;
  }
  .note :global(pre code) {
    color: var(--color-fg);
  }
  /* A picture on its own line goes to the right, the text wraps beside it */
  .note :global(p:has(> img:only-child)) {
    float: right;
    width: 35%;
    margin: 0 0 2rem 4rem;
  }
  .note :global(img) {
    width: 100%;
    max-height: 60vh;
    object-fit: contain;
  }
  .note :global(a) {
    color: var(--color-aqua);
  }
</style>
