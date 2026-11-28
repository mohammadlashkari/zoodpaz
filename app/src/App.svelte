<script lang="ts">
  import Editor from './components/Editor.svelte'
  import EndScreen from './components/EndScreen.svelte'
  import LevelIntro from './components/LevelIntro.svelte'
  import SidePanel from './components/SidePanel.svelte'
  import StartScreen from './components/StartScreen.svelte'
  import StatusBar from './components/StatusBar.svelte'
  import TitleBar from './components/TitleBar.svelte'
  import { game } from './lib/game.svelte'
  import { handleKey } from './lib/keyboard'

  const step = $derived(game.current)
</script>

<svelte:window onkeydown={handleKey} />

<div class="flex h-screen flex-col overflow-hidden">
  <TitleBar />

  <main class="relative flex min-h-0 flex-1">
    {#if step.kind === 'start'}
      <StartScreen />
    {:else if step.kind === 'end'}
      <EndScreen />
    {:else}
      <Editor />
      <!-- Notes and the final build take the full width: nothing distracts from them -->
      {#if step.kind !== 'note' && step.kind !== 'final'}
        <SidePanel {step} />
      {/if}
      {#if step.kind === 'intro'}
        <LevelIntro level={step.level} />
      {/if}
    {/if}
  </main>

  <StatusBar />
</div>
