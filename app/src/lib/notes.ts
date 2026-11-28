// Note texts: one markdown file per note in data/notes/, rendered to HTML.
// Pictures sit next to them and are referenced by file name: ![Pills](pills.svg)

import { Marked } from 'marked'

// Bundled at build time, so notes work offline
const files = import.meta.glob<string>('../data/notes/*.md', { query: '?raw', import: 'default', eager: true })

const pictureFiles = import.meta.glob<string>('../data/notes/*.{svg,png,jpg,jpeg,webp,gif}', {
  query: '?url',
  import: 'default',
  eager: true,
})

const fileName = (path: string) => path.slice(path.lastIndexOf('/') + 1)

// Note id ("typing") → markdown
const sources = new Map(Object.entries(files).map(([path, text]) => [fileName(path).replace(/\.md$/, ''), text]))

// File name ("pills.svg") → URL of the bundled picture (inlined in the build)
const pictures = new Map(Object.entries(pictureFiles).map(([path, url]) => [fileName(path), url]))

const markdown = new Marked({
  walkTokens(token) {
    if (token.type === 'image') token.href = pictures.get(token.href) ?? token.href
  },
})

export function noteHtml(id: string): string {
  const source = sources.get(id) ?? `# Missing note\n\nNo file \`data/notes/${id}.md\`.`
  return markdown.parse(source, { async: false })
}
