// Note texts: one markdown file per note in data/notes/, rendered to HTML.

import { Marked } from 'marked'

// Bundled at build time, so notes work offline
const files = import.meta.glob<string>('../data/notes/*.md', { query: '?raw', import: 'default', eager: true })

const sources = new Map(
  Object.entries(files).map(([path, text]) => [path.replace(/^.*\/(.+)\.md$/, '$1'), text]),
)

const markdown = new Marked({
  // Relative picture paths ("notes/pills.svg") point into public/, wherever the app is deployed
  walkTokens(token) {
    if (token.type === 'image' && !/^(\/|[a-z]+:)/i.test(token.href)) token.href = import.meta.env.BASE_URL + token.href
  },
})

export function noteHtml(id: string): string {
  const source = sources.get(id) ?? `# Missing note\n\nNo file \`data/notes/${id}.md\`.`
  return markdown.parse(source, { async: false })
}
