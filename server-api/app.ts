import express from 'express'
import cors from 'cors'
import { all, brands, campaigns, cities, types, list, normalize, facilities } from './catalog'
import type { Home, Review, ApiError } from '../types'
import type { Response } from 'express'
export const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/ }))
const missing = (res: Response<ApiError>) => res.status(404).json({ message: 'Kayıt bulunamadı' })
app.get('/health', (_, res) => res.json({ ok: true }))
app.get('/home', (_, res: Response<Home>) =>
  res.json({
    cities,
    types,
    brands,
    campaigns,
    featured: all.filter((_, i) => i % 13 === 0).slice(0, 8)
  })
)
app.get('/cities', (_, res) => res.json(cities))
app.get('/types', (_, res) => res.json(types))
app.get('/brands', (_, res) => res.json(brands))
app.get('/campaigns', (_, res) => res.json(campaigns))
app.get('/banners', (_, res) =>
  res.json(campaigns.map(({ image, slug }) => ({ image, url: '/firsatlar/' + slug })))
)
app.get('/facilities', (_, res) => res.json(facilities))
app.get('/suggest', ({ query }, res) =>
  res.json(
    cities
      .filter((c) => normalize(c.name + ' ' + c.country).includes(normalize(String(query.q || ''))))
      .slice(0, 6)
  )
)
app.get('/products', ({ query }, res) => res.json(list(query)))
app.get('/offers', ({ query }, res) =>
  res.json(
    list(
      query,
      all.filter((p) => p.discount)
    )
  )
)
app.get('/cities/:slug/products', ({ query, params }, res) =>
  cities.some((c) => c.slug === params.slug)
    ? res.json(list({ ...query, city: params.slug }))
    : missing(res)
)
app.get('/products/:id', ({ params }, res) => {
  const p = all.find((p) => p.id === Number(params.id))
  return p ? res.json(p) : missing(res)
})
app.get('/products/:id/related', ({ params }, res) => {
  const p = all.find((p) => p.id === Number(params.id))
  return p ? res.json(all.filter((o) => o.city === p.city && o.id !== p.id).slice(0, 4)) : missing(res)
})
app.get('/products/:id/reviews', ({ params }, res) => {
  const productId = Number(params.id)
  if (!all.some((p) => p.id === productId)) return missing(res)
  return res.json(
    [
      'Odalar tertemizdi. Girişte valizlerimizi bırakabildik.',
      'Merkeze ulaşım çok kolaydı, ekip çok ilgiliydi.',
      'Yatak rahattı. Biraz daha geç çıkmak isterdik.'
    ].map((text, i): Review => ({
      id: String(i),
      text,
      productId,
      name: ['Deniz', 'Selin', 'Can'][i]!,
      score: 10 - i
    }))
  )
})
app.use((_, res) => missing(res))
