import { writeFileSync } from 'node:fs'
const save = (name, rows) =>
  writeFileSync('server-api/data/' + name + '.json', JSON.stringify(rows, null, 2) + '\n')
const cities = [
  ['istanbul', 'İstanbul', 0, 'Türkiye', '🇹🇷', 'Beyoğlu'],
  ['kapadokya', 'Kapadokya', 4, 'Türkiye', '🇹🇷', 'Göreme'],
  ['paris', 'Paris', 14, 'Fransa', '🇫🇷', 'Montmartre'],
  ['roma', 'Roma', 12, 'İtalya', '🇮🇹', 'Prati'],
  ['londra', 'Londra', 13, 'Birleşik Krallık', '🇬🇧', 'Soho'],
  ['dubai', 'Dubai', 10, 'BAE', '🇦🇪', 'Marina'],
  ['venedik', 'Venedik', 9, 'İtalya', '🇮🇹', 'San Marco'],
  ['santorini', 'Santorini', 8, 'Yunanistan', '🇬🇷', 'Oia'],
  ['agra', 'Agra', 5, 'Hindistan', '🇮🇳', 'Tajganj'],
  ['antalya', 'Antalya', 32, 'Türkiye', '🇹🇷', 'Lara'],
  ['bodrum', 'Bodrum', 29, 'Türkiye', '🇹🇷', 'Gümbet'],
  ['fethiye', 'Fethiye', 41, 'Türkiye', '🇹🇷', 'Çalış']
].map(([slug, name, image, country, flag, area]) => ({ slug, name, image, country, flag, area }))
const types = [
  ['otel', 'Oteller', 20],
  ['daire', 'Daireler', 25],
  ['tatil-koyu', 'Tatil köyleri', 32],
  ['villa', 'Villalar', 24],
  ['dag-evi', 'Dağ evleri', 36],
  ['pansiyon', 'Pansiyonlar', 35],
  ['butik', 'Butik oteller', 18],
  ['bungalov', 'Bungalovlar', 16],
  ['hostel', 'Hosteller', 17],
  ['apart', 'Apart oteller', 26],
  ['suit', 'Süitler', 34],
  ['konukevi', 'Konukevleri', 19]
].map(([slug, name, image]) => ({ slug, name, image }))
const brands = 'Mira Luma Arven Pera Arden Lotus Nova Riva Duru Palm'
  .split(' ')
  .map((name) => ({ slug: name.toLowerCase(), name }))
const campaigns = [
  {
    slug: 'kisa-tatil',
    name: 'Kısa tatil fırsatları',
    description: 'Seçili tesislerde %15 indirimle birkaç günlüğüne uzaklaşın.',
    image: 4
  },
  {
    slug: 'erken',
    name: 'Erken rezervasyon',
    description: 'Tatilinizi önceden planlayın, seçili odalarda %20 kazanın.',
    image: 33
  }
]
const facilities = [
  'Ücretsiz WiFi',
  'Kahvaltı dahil',
  'Ücretsiz iptal',
  'Otopark',
  'Yüzme havuzu',
  'Evcil hayvan kabul edilir',
  'Havaalanı servisi',
  'Spa'
]
const names = [
  'Grand Hotel',
  'City Apartments',
  'Resort & Spa',
  'Garden Villa',
  'Chalet',
  'Pansiyon',
  'Boutique Hotel',
  'Bungalows',
  'Hostel',
  'Apart',
  'Suites',
  'Guest House'
]
const products = cities.flatMap((city, i) =>
  types.map((type, j) => {
    const id = 12 * i + j + 1,
      brand = brands[(i * 3 + j) % brands.length],
      deal = (i + j) % 3
    return {
      id,
      name: brand.name + ' ' + city.name + ' ' + names[j],
      city: city.slug,
      type: type.slug,
      brand: brand.slug,
      images: [
        ...new Set([
          j === 0 ? [31, 15, 21, 29][i % 4] : type.image,
          [18, 21, 19, 34, 40][id % 5],
          20,
          26,
          17,
          22,
          15
        ])
      ].slice(0, 5),
      score: (99 - ((id * 7) % 25)) / 10,
      count: 164 + id * 41,
      price: 1350 + ((id * 753) % 5600),
      stars: 5 - (j % 3),
      distance: (((id * 7) % 45) + 1) / 10,
      amenities: facilities.filter((_, k) => !k || (id + k * 3) % 7 < 4),
      deal: campaigns[deal]?.slug || '',
      discount: [15, 20, 0][deal]
    }
  })
)
for (const [name, rows] of Object.entries({ cities, types, brands, campaigns, products, facilities }))
  save(name, rows)
