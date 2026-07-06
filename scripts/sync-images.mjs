/**
 * One-shot: pull raster assets from production into public/images.
 * Run: node scripts/sync-images.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const outDir = path.join(root, 'public', 'images')
const base = 'https://anastasiakobeleva.com'

const files = [
  'Fintrack-2_1.png',
  '60px.png',
  'Apps.png',
  'Анализ-конкурентов.png',
  'user-persona.jpg',
  'Empathy-map_1.png',
  'Fintrack-1.png',
  'Fintrack-2.png',
  'Screen.png',
  'Fintrack-4.png',
  'Fintrack-5.png',
  'Fintrack-6.png',
  'Fintrack-8.png',
  'Fintrack-7.png',
  'Fintrack-9.png',
  'Fintrack-10.png',
  'Overview.png',
  'user.jpg',
  'T-elements.png',
  'Screen-2.png',
  'Overview-1.png',
  'Overview_1.png',
  'Changing-request-status.png',
  'Call-panel.png',
  'About-card.png',
  'Chat-1.png',
  'confirmation.png',
  'success.png',
  'My-O-mockups.png',
  'My-O-7-min.png',
  'JTBD.png',
  'My-O-1.png',
  'My-O-2.png',
  'My-O-3.png',
  'My-O-4.png',
  'My-O-5.png',
  'My-O-6.png',
  'Freshmart-mockups.png',
  'Freshmart-icon.png',
  'User-persona-1.jpg',
  'Empathy-map.png',
  'user-flow.png',
  'Freshmart-1.png',
  'Freshmart-2.png',
  'Freshmart-3.png',
  'Freshmart-4.png',
  'Freshmart-5.png',
  'Freshmart-6.png',
  'Freshmart-7.png',
  'Freshmart-8.png',
  'Mockup-min.png',
  'Mockup-min-1.png',
  'Photo-min.png',
  'IMG_7303-2_1.webp',
  'IMG_5598.webp',
  'Graphic-design.png',
  'UX-research.png',
  'Graphic-design-1.png',
  'Development.png',
  'Portfolio-min.png',
  'LinkedIn-mob.png',
  'LinkedIn.png',
  'CV-min.png',
  'Telegram-Bg.png',
  'Telegram.png',
]

fs.mkdirSync(outDir, { recursive: true })

async function download(name) {
  const url = `${base}/images/${encodeURIComponent(name)}`
  const dest = path.join(outDir, name)
  const res = await fetch(url)
  if (!res.ok) {
    console.error(`FAIL ${res.status} ${url}`)
    return false
  }
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(dest, buf)
  console.log(`OK ${name}`)
  return true
}

let ok = 0
let fail = 0
for (const f of files) {
  if (await download(f)) ok++
  else fail++
}
console.log(`Done: ${ok} ok, ${fail} failed`)
process.exit(fail > 0 ? 1 : 0)
