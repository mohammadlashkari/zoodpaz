<script lang="ts">
  import { game } from '../lib/game.svelte'
  import { preview } from '../lib/preview'
  import CodePreview from './CodePreview.svelte'
  import EditorTab from './EditorTab.svelte'
  import FinalBuild from './FinalBuild.svelte'
  import NoteView from './NoteView.svelte'

  const step = $derived(game.current)
  const lines = $derived(preview(game.answers))
  // The decision on screen: its part of the program gets highlighted
  const active = $derived(step.kind === 'decision' ? step.decision.id : undefined)
  // A note opens as a second tab next to the program
  const note = $derived(step.kind === 'note' ? step.note : undefined)
</script>

<section class="flex min-w-0 flex-1 flex-col bg-bg0">
  <div class="flex h-11 shrink-0 bg-bg0h">
    <EditorTab name={game.fileName} active={!note}>
      {#snippet icon()}<span>{game.answers.mascot || '📄'}</span>{/snippet}
    </EditorTab>
    {#if note}
      <EditorTab name="{note.id}.md" active>
        {#snippet icon()}<span class="font-bold text-blue">M↓</span>{/snippet}
      </EditorTab>
    {/if}
  </div>
  <div class="min-h-0 flex-1 overflow-hidden">
    {#if note}
      <NoteView id={note.id} />
    {:else if step.kind === 'final'}
      <FinalBuild {lines} />
    {:else}
      <CodePreview {lines} {active} />
    {/if}
  </div>
</section>
