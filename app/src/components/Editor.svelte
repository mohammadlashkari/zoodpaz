<script lang="ts">
  import { game } from '../lib/game.svelte'
  import { preview } from '../lib/preview'
  import CodePreview from './CodePreview.svelte'

  const lines = $derived(preview(game.answers))
  // The decision on screen: its part of the program gets highlighted
  const active = $derived(game.current.kind === 'decision' ? game.current.decision.id : undefined)
</script>

<section class="flex min-w-0 flex-1 flex-col bg-bg0">
  <div class="flex h-11 shrink-0 bg-bg0h">
    <div class="flex items-center gap-2 border-t-2 border-yellow bg-bg0 px-5 text-lg text-fg">
      <span>{game.answers.mascot || '📄'}</span>
      <span>{game.fileName}</span>
    </div>
  </div>
  <div class="min-h-0 flex-1 overflow-hidden">
    <CodePreview {lines} {active} />
  </div>
</section>
