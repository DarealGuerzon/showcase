import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Mockups rendered by mockups/render.mjs; the hero composite leads, screens follow in order.
// Runs at build time (static page), so a new render shows up on the next build.
export function shotsFor(id: string): string[] {
  const dir = join(process.cwd(), 'public', 'images', 'projects', id)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.jpg'))
    .sort((a, b) => Number(b === 'hero.jpg') - Number(a === 'hero.jpg') || a.localeCompare(b))
    .map((f) => `/images/projects/${id}/${f}`)
}
