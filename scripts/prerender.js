import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const page = new URL('../dist/index.html', import.meta.url)
const html = await readFile(page, 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root)) throw new Error(`${root} not found in dist/index.html`)
await writeFile(page, html.replace(root, () => `<div id="root">${render()}</div>`))
await rm(new URL('../dist-ssr/', import.meta.url), { recursive: true })
