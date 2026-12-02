const queries = [
  'Yamaha YZF-R1 2023',
  'Yamaha YZF-R1 2024',
  'Yamaha YZF-R1 2020',
  'BMW R 1250 GS Adventure 2022',
  'BMW R 1250 GS Adventure 2024',
  'Yamaha XTZ 150 Colombia',
  'Yamaha XTZ 150 motorcycle',
  'motor oil bottle',
  'motor oil can',
  'engine oil bottle',
  'brake pads',
  'brake pad motorcycle',
  'motorcycle chain',
  'chain sprocket',
  'motorcycle sprocket',
  'Givi top case',
  'motorcycle top box',
  'Shoei full face helmet',
  'Alpinestars gloves',
  'Dainese gloves',
]

for (const term of queries) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', generator: 'search', gsrnamespace: '6',
    gsrlimit: '8', gsrsearch: `${term} filetype:bitmap`, prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1600',
  })
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': 'NexoMotoEducational/1.0 (contact: demo@example.com)' },
  })
  const text = await response.text()
  console.log(`\n## ${term}`)
  if (!text.trim().startsWith('{')) { console.log('  ' + text.slice(0, 120)); await new Promise(r => setTimeout(r, 1500)); continue }
  const pages = Object.values(JSON.parse(text).query?.pages || {})
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    if (!info) continue
    const meta = info.extmetadata || {}
    console.log(`  ${page.title} | ${info.width}x${info.height} | ${meta.LicenseShortName?.value || ''}`)
  }
  await new Promise(r => setTimeout(r, 1500))
}
