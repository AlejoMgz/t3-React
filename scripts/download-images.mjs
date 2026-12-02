import fs from 'node:fs/promises'
import path from 'node:path'

const selected = {
  'hero-bike.jpg': 'Ducati Panigale V4 S Corse.jpg',
  'bike-detail.jpg': 'KTM 1290 Super Duke R, right view.jpg',
  'sport.jpg': 'BMW S1000 RR - Flickr - andrewbasterfield.jpg',
  'urban.jpg': 'Honda CB650R Motorcycle 2021.jpg',
  'high-cc.jpg': 'BMW R 1250 GS (1).jpg',
  'low-cc.jpg': 'Honda CBF125 2009.jpg',
  'parts.jpg': "World's best motorcycle spare parts in 'Russian Marke'.JPG",
  'gear.jpg': 'MotoEqipments HelmetBootsJacketAndGloves.jpg',
  'workshop.jpg': 'Mekanik motor - motorcycle mechanic.jpg',
  'rider.jpg': 'Motorcycle Rider at Fort Sage.jpg',
  'r1.jpg': 'Yamaha R1.jpg',
  'panigale.jpg': 'Ducati Panigale V4S 2025.jpg',
  'cbr500r.jpg': '2026 Honda CBR500R E-Clutch.jpg',
  'mt07.jpg': '2021 Black Yamaha MT-07.jpg',
  'mt09.jpg': '2024 Yamaha MT-09.jpg',
  'hunter350.png': 'Hunter 350 side view India Model.png',
  'cb125f.jpg': 'CB 125 F in Pakistan.jpg',
  'ninja400.jpg': 'Kawasaki Ninja 400.jpg',
  'superduke.jpg': 'KTM 1290 Super Duke R.jpg',
  'bmwgs.jpg': '2024-06 BMW R1250 GS Trophy.jpg',
  'xtz125.jpg': 'Yamaha XTZ 125 Brazil.jpg',
  'helmet.jpg': 'Full-Face Helmet 9274.jpg',
  'gloves.jpg': 'Dainese racing gloves.jpg',
  'topcase.jpg': 'HP 1813-0091 top case removed.jpg',
  'chain.jpg': 'MX Olimunllum Chain Wheel.JPG',
  'brakepads.jpg': 'Brake pad.jpg',
  'oil.jpg': 'LUBTROL JSE EDGE 5W-40 Motor Oil 4L Bottle.jpg',
}

const api = 'https://commons.wikimedia.org/w/api.php'
const titles = Object.values(selected).map((title) => `File:${title}`)
const params = new URLSearchParams({
  action: 'query',
  format: 'json',
  prop: 'imageinfo',
  iiprop: 'url|size|mime|extmetadata',
  iiurlwidth: '1920',
  titles: titles.join('|'),
})

const response = await fetch(`${api}?${params}`, {
  headers: { 'User-Agent': 'NexoMotoEducational/1.0 (contact: demo@example.com)' },
})
const json = await response.json()
if (!json.query) throw new Error(JSON.stringify(json))

const pages = Object.values(json.query.pages || {})
const normalized = new Map((json.query.normalized || []).map((item) => [item.from, item.to]))
const byTitle = new Map()
for (const page of pages) {
  if (!page.imageinfo?.[0]) continue
  byTitle.set(page.title, page)
  byTitle.set(page.title.replace(/^File:/, ''), page)
}

const outputDir = path.resolve('public', 'img')
await fs.mkdir(outputDir, { recursive: true })
const credits = []

for (const [file, title] of Object.entries(selected)) {
  const wanted = `File:${title}`
  const page = byTitle.get(wanted) || byTitle.get(normalized.get(wanted)) || byTitle.get(title)
  if (!page) {
    console.warn(`[missing] ${title}`)
    continue
  }
  const info = page.imageinfo[0]
  const meta = info.extmetadata || {}
  const source = info.descriptionurl
  const license = meta.LicenseShortName?.value || 'Ver fuente'
  const licenseUrl = meta.LicenseUrl?.value || source
  const author = (meta.Artist?.value || 'Autor no indicado')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  const cleanUrl = (value) => {
    const parsed = new URL(value)
    parsed.searchParams.delete('utm_source')
    parsed.searchParams.delete('utm_campaign')
    parsed.searchParams.delete('utm_content')
    return parsed.toString()
  }
  const candidates = [
    cleanUrl(info.thumburl || info.url),
    `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=1920`,
  ]
  let buffer = null
  for (const url of candidates) {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          Accept: 'image/avif,image/webp,image/jpeg,image/png,*/*',
          Referer: 'https://commons.wikimedia.org/',
        },
      })
      if (res.ok) {
        buffer = Buffer.from(await res.arrayBuffer())
        break
      }
      console.warn(`[retry ${attempt}] ${title}: ${res.status}`)
      await new Promise((resolve) => setTimeout(resolve, 1200))
    }
    if (buffer) break
  }
  if (!buffer) {
    console.warn(`[skip] ${title}: no se pudo descargar`)
    continue
  }
  await fs.writeFile(path.join(outputDir, file), buffer)
  credits.push({ file: `/img/${file}`, title, author, license, licenseUrl, source })
  console.log(`[ok] ${file} <- ${title} (${Math.round(buffer.length / 1024)} KB)`)
  await new Promise((resolve) => setTimeout(resolve, 400))
}

credits.sort((a, b) => a.file.localeCompare(b.file))
await fs.writeFile(path.join(outputDir, 'credits.json'), `${JSON.stringify(credits, null, 2)}\n`)

const markdown = [
  '# Créditos de imágenes',
  '',
  'Las fotografías de producto y ambiente provienen de Wikimedia Commons y se usan con sus licencias correspondientes. Cada archivo conserva su autoría y licencia original.',
  '',
  '| Archivo | Obra | Autor | Licencia | Fuente |',
  '| --- | --- | --- | --- | --- |',
  ...credits.map((item) => `| \`${item.file}\` | ${item.title} | ${item.author} | [${item.license}](${item.licenseUrl}) | [Commons](${item.source}) |`),
  '',
]
await fs.writeFile(path.join(outputDir, 'CREDITS.md'), `${markdown.join('\n')}\n`)
console.log(`[done] ${credits.length} imágenes y créditos generados.`)
