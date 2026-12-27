// Renders mockups/<project>/*.html to public/images/projects/<project>/<name>.jpg at 2x.
// Usage: node mockups/render.mjs [project ...]   (no args = every project)
// Files starting with "_" are partials and are skipped. hero.html renders last so it
// can <img> the screens rendered in the same run.
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname, basename } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const outRoot = join(root, '..', 'public', 'images', 'projects')
const only = process.argv.slice(2)

const projects = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_') && (!only.length || only.includes(d.name)))
  .map((d) => d.name)

const browser = await chromium.launch({ channel: 'chrome' })
let count = 0
for (const project of projects) {
  const files = readdirSync(join(root, project))
    .filter((f) => f.endsWith('.html') && !f.startsWith('_'))
    .sort((a, b) => (a === 'hero.html') - (b === 'hero.html') || a.localeCompare(b))
  mkdirSync(join(outRoot, project), { recursive: true })
  for (const file of files) {
    const path = join(root, project, file)
    // <meta name="mockup-size" content="1440x900"> overrides the default size.
    const m = readFileSync(path, 'utf8').match(/name="mockup-size" content="(\d+)x(\d+)"/)
    const [width, height] = m ? [+m[1], +m[2]] : file === 'hero.html' ? [1600, 1000] : [1440, 900]
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
    await page.goto(pathToFileURL(path).href, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const out = join(outRoot, project, basename(file, '.html') + '.jpg')
    const shot = await page.screenshot({ type: 'jpeg', quality: 90 })
    // Provenance rides in a JPEG comment (readable with impeccable's embed-prompt.mjs --read).
    const note = Buffer.from(`impeccable:prompt\0Rendered from mockups/${project}/${file}: HTML recreation with fictional sample data, not a production screenshot.`)
    const com = Buffer.alloc(4)
    com[0] = 0xff; com[1] = 0xfe; com.writeUInt16BE(note.length + 2, 2)
    writeFileSync(out, Buffer.concat([shot.subarray(0, 2), com, note, shot.subarray(2)]))
    await page.close()
    count++
    console.log('rendered', project + '/' + basename(out))
  }
}
await browser.close()
if (!count) console.error('nothing rendered', existsSync(root) ? '' : root)
