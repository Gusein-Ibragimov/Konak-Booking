import products from './data/products.json'
import cities from './data/cities.json'
import types from './data/types.json'
import brands from './data/brands.json'
import campaigns from './data/campaigns.json'
import facilities from './data/facilities.json'
import type { Result, Product } from '../types'
import type { Request } from 'express'
export { types, cities, brands, campaigns, facilities }
export const all: Product[] = products.map((p) => ({
  ...p,
  city: cities.find((c) => c.slug === p.city)!,
  type: types.find((t) => t.slug === p.type)!,
  brand: brands.find((b) => b.slug === p.brand)!
}))
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('ı', 'i')
    .trim()
export function list(query: Request['query'], scope: Product[] = all): Result<Product> {
  const str = (key: string) => String(query[key] ?? '')
  const q = normalize(str('q'))
  const amenities = str('amenities').split('|').filter(Boolean)
  const filtered = scope.filter(
    (p) =>
      normalize([p.name, p.city.country, p.city.area, p.type.name].join(' ')).includes(q) &&
      (!str('city') || p.city.slug === str('city')) &&
      (!str('brand') || p.brand.slug === str('brand')) &&
      (!str('type') || p.type.slug === str('type')) &&
      (!str('deal') || (str('deal') === 'all' ? p.discount > 0 : p.deal === str('deal'))) &&
      p.price <= Number(query.max || 100000) &&
      p.score >= Number(query.score || 0) &&
      p.stars >= Number(query.stars || 0) &&
      amenities.every((a) => p.amenities.includes(a))
  )
  const sort = str('sort')
  filtered.sort((a, b) =>
    sort === 'low'
      ? a.price - b.price
      : sort === 'high'
        ? b.price - a.price
        : sort === 'score'
          ? b.score - a.score
          : sort === 'near'
            ? a.distance - b.distance
            : 0
  )
  const limit = Math.max(1, Math.min(24, parseInt(str('limit')) || 6))
  const pages = Math.ceil(filtered.length / limit)
  const page = Math.max(1, Math.min(pages, parseInt(str('page')) || 1))
  return { items: filtered.slice((page - 1) * limit, page * limit), page, pages, total: filtered.length }
}
