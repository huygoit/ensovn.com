import { Marked } from 'marked'

/**
 * HTML thô trong Markdown bị bỏ qua để tránh chèn script từ nội dung admin nhập
 */
const marked = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    html: () => '',
    link({ href, text }) {
      const safe = /^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : '#'
      const external = /^https?:/i.test(safe)
      return `<a href="${safe}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`
    },
  },
})

export function renderMarkdown(source: string | null | undefined) {
  if (!source) return ''
  return marked.parse(source, { async: false })
}
