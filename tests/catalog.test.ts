import { it, expect } from 'vitest'
import { app } from '../server-api/app'
import request from 'supertest'
import { list, all } from '../server-api/catalog'
it('tüm ürünleri geçerli ilişkilerle getirir', () =>
  expect(all.every((p) => p.brand && p.type && p.city) && all.length >= 100).toBe(true))
it('Türkçe arar', () => expect(list({ q: 'Istanbul' }).total).toBe(12))
it('fiyatı sıralayıp sayfalar', () => {
  const a = list({ sort: 'low' }),
    b = list({ sort: 'low', page: '2' })
  expect(a.items[5]!.price).toBeLessThanOrEqual(b.items[0]!.price)
})
it('bilinmeyen tesis için 404 döner', async () => {
  await request(app).get('/products/999').expect(404)
})
it('fırsatları filtreler', async () => {
  const r = await request(app).get('/offers?stars=5&limit=2').expect(200)
  expect(r.body.items).toHaveLength(2)
  expect(r.body.items[0].stars).toBe(5)
})
