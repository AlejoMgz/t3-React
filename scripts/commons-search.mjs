import fs from 'node:fs'

const queries = {
  r1: ['Yamaha YZF-R1 2020', 'Yamaha YZF-R1', 'Yamaha R1 motorcycle'],
  panigale: ['Ducati Panigale V4 S', 'Ducati Panigale V4 2025', 'Ducati Panigale V4'],
  cbr500r: ['Honda CBR500R 2022', 'Honda CBR500R', 'Honda CBR 500 R'],
  mt07: ['Yamaha MT-07 2021', 'Yamaha MT-07', 'Yamaha MT 07'],
  mt09: ['Yamaha MT-09 2024', 'Yamaha MT-09', 'Yamaha MT 09'],
  hunter: ['Royal Enfield Hunter 350', 'Royal Enfield Hunter 350 motorcycle'],
  cb125f: ['Honda CB125F 2021', 'Honda CB125F', 'Honda CB 125 F'],
  ninja400: ['Kawasaki Ninja 400 2021', 'Kawasaki Ninja 400'],
  superduke: ['KTM 1290 Super Duke R 2020', 'KTM 1290 Super Duke R'],
  gs1250: ['BMW R 1250 GS Adventure', 'BMW R 1250 GS Adventure motorcycle', 'BMW R1250GS Adventure'],
  xtz150: ['Yamaha XTZ 150', 'Yamaha XTZ150', 'Yamaha XTZ 125'],
  gloves: ['motorcycle gloves leather', 'motorcycle gloves', 'Alpinestars gloves'],
  helmet: ['motorcycle helmet full face', 'Shoei helmet', 'motorcycle helmet'],
  topcase: ['motorcycle top case', 'Givi top case', 'motorcycle luggage top box'],
  chainkit: ['motorcycle chain sprocket', 'motorcycle drive chain', 'chain and sprocket motorcycle'],
  brakepads: ['motorcycle brake pads', 'brake pads motorcycle', 'Brembo brake pads'],
  oil: ['motorcycle engine oil bottle', 'motor oil bottle 10W-40', 'Motul engine oil'],
  sport: ['sport motorcycle racetrack', 'superbike racing', 'sport bike'],
  urban: ['naked motorcycle city', 'naked bike motorcycle', 'urban motorcycle'],
  highcc: ['adventure motorcycle touring', 'large touring motorcycle', 'BMW GS motorcycle'],
  lowcc: ['small motorcycle 125', 'commuter motorcycle', 'Honda CB125'],
  parts: ['motorcycle spare parts', 'motorcycle parts workshop', 'motorcycle engine parts'],
  gear: ['motorcycle gear helmet gloves jacket', 'motorcycle equipment', 'motorcycle rider gear'],
  workshop: ['motorcycle workshop mechanic', 'motorcycle repair garage', 'mechanic motorcycle'],
  rider: ['motorcycle rider road', 'motorcyclist riding', 'rider motorcycle helmet'],
}

const out = {}
const api = 'https://commons.wikimedia.org/w/api.php'

for (const [key, terms] of Object.entries(queries)) {
  out[key] = []
  for (const term of terms) {
    const params = new URLSearchParams({
      action: 'query',
      format: 'json',
      generator: 'search',
      gsrnamespace: '6',
      gsrlimit: '8',
      gsrsearch: `${term} filetype:bitmap`,
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: '1600',
    })
    try {
      const response = await fetch(`${api}?${params}`, {
        headers: { 'User-Agent': 'NexoMotoEducational/1.0 (contact: demo@example.com)' },
      })
      const text = await response.text()
      if (!text.trim().startsWith('{')) {
        out[key].push({ term, error: text.slice(0, 160) })
        continue
      }
      const json = JSON.parse(text)
      const pages = Object.values(json.query?.pages || {})
      for (const page of pages) {
        const info = page.imageinfo?.[0]
        if (!info) continue
        if (!/^image\/(jpeg|png|webp)$/.test(info.mime || '')) continue
        const meta = info.extmetadata || {}
        out[key].push({
          term,
          title: page.title,
          width: info.width,
          height: info.height,
          mime: info.mime,
          url: info.thumburl || info.url,
          descriptionUrl: info.descriptionurl,
          license: meta.LicenseShortName?.value || '',
          artist: (meta.Artist?.value || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 100),
          credit: (meta.Credit?.value || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 100),
        })
      }
    } catch (error) {
      out[key].push({ term, error: String(error) })
    }
    await new Promise((resolve) => setTimeout(resolve, 1400))
  }
}

fs.writeFileSync('scripts/commons-candidates.json', JSON.stringify(out, null, 2))
for (const [key, items] of Object.entries(out)) {
  console.log(`\n## ${key}`)
  for (const item of items.slice(0, 8)) {
    if (item.error) {
      console.log(`  ERROR ${item.term}: ${item.error}`)
      continue
    }
    console.log(`  ${item.title} | ${item.width}x${item.height} | ${item.license} | ${item.artist}`)
  }
}
