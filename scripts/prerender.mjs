// Runs after both Vite builds (see "build" in package.json): renders the app
// to HTML with the server bundle and writes it into dist/index.html, so the
// page arrives complete instead of as an empty <div id="root">.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = join(root, 'dist', 'index.html')
const ssrDir = join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const html = render()

const template = readFileSync(indexPath, 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

writeFileSync(indexPath, template.replace(marker, `<div id="root">${html}</div>`))
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: wrote ${Math.round(html.length / 1024)} KB of HTML into dist/index.html`)
