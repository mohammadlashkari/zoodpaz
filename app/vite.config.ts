import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig({
  // The build is one self-contained index.html (code, styles, fonts, pictures inlined),
  // so it opens from a USB stick on any laptop: no server, no network
  plugins: [svelte(), tailwindcss(), viteSingleFile()],
})
