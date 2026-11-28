import { mount } from 'svelte'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/jetbrains-mono/wght-italic.css'
import './app.css'
import App from './App.svelte'
import logo from './assets/logo.svg'

// Tab icon set from code, not index.html, so the single-file build inlines it like every other asset
const icon = document.createElement('link')
icon.rel = 'icon'
icon.type = 'image/svg+xml'
icon.href = logo
document.head.append(icon)

mount(App, {
  target: document.getElementById('app')!,
})
