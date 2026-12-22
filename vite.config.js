import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pagesUrl } from './src/pages-url.js'

// Taken from the building repository, so a copy of the template never points at the original.
const url = pagesUrl(process.env.GITHUB_REPOSITORY)

const canonical = {
  name: 'canonical',
  transformIndexHtml: () =>
    url
      ? [
          { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: url }, injectTo: 'head' },
        ]
      : [],
}

// Relative base so copies of the template work under any repository name.
export default defineConfig({ base: './', plugins: [react(), canonical] })
