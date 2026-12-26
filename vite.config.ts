import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { content } from './src/content.ts'

// Keeps <head> in step with content.ts: title, description, robots while it is a demo.
function headFromContent(): Plugin {
  return {
    name: 'head-from-content',
    transformIndexHtml(html) {
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      const tags = [
        `<title>${esc(content.meta.title)}</title>`,
        `<meta name="description" content="${esc(content.meta.description)}" />`,
        `<meta property="og:title" content="${esc(content.meta.title)}" />`,
        `<meta property="og:description" content="${esc(content.meta.description)}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:image" content="/og.jpg" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        content.isDemo ? `<meta name="robots" content="noindex, nofollow" />` : '',
      ]
      return html.replace('<!--head-->', tags.filter(Boolean).join('\n    '))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), headFromContent()],
  build: { target: 'es2020', cssMinify: true },
})
