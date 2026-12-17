import { Marked } from 'marked'

/**
 * HTML thô trong Markdown bị bỏ qua để tránh chèn script từ nội dung admin nhập
 */
const marked = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    html: () => '',
    link({ href, tokens }) {
      const safe = (/^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : '#').replace(/"/g, '&quot;')
      const external = /^https?:/i.test(safe)
      const text = this.parser.parseInline(tokens)
      return `<a href="${safe}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`
    },
    image({ href, text }) {
      const safe = /^(https?:|\/)/i.test(href) ? href.replace(/"/g, '&quot;') : ''
      return safe ? `<img src="${safe}" alt="${text.replace(/"/g, '&quot;')}" loading="lazy">` : ''
    },
  },
})

export function renderMarkdown(source: string | null | undefined) {
  if (!source) return ''
  return marked.parse(source, { async: false })
}
