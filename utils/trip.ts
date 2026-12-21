import type { Trip, CartItem, Query } from '../types'
export const day = (offset = 0) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10)
export const defaults = (): Trip => ({
  q: '',
  start: '',
  end: '',
  adults: 2,
  children: 0,
  rooms: 1,
  flights: false
})
export function readTrip(query: Query): Trip {
  const num = (key: string, min: number) =>
    Math.min(30, Math.max(min, Math.trunc(Number(query[key])) || min))
  const date = (value: string) =>
    /^\d{4}-\d\d-\d\d$/.test(value) && Number.isFinite(Date.parse(value)) && value >= day() ? value : ''
  const start = date(String(query.start)),
    end = date(String(query.end))
  return {
    q: String(query.q || ''),
    start,
    end: start && end > start ? end : '',
    adults: num('adults', 1),
    children: num('children', 0),
    rooms: num('rooms', 1),
    flights: String(query.flights) === 'true'
  }
}
export const nights = (t: Trip) => Math.max(1, (Date.parse(t.end) - Date.parse(t.start)) / 86400000 || 1)
export const shortDate = (s: string) =>
  new Date(s + 'T12:00:00').toLocaleDateString('tr-TR', {
    month: 'short',
    day: 'numeric',
    weekday: 'short'
  })
export const lineTotal = (item: CartItem) => item.rate * item.trip.rooms * nights(item.trip)
export const photo = (n: number) => '/img/' + n + '.jpg'
export const ratingText = (n: number) =>
  n >= 9 ? 'Fevkalade' : n >= 8.5 ? 'Harika' : n >= 8 ? 'Çok iyi' : 'İyi'

export const transferFee = 850
export const transferPrice = (option: string) => option === 'Özel transfer' ? transferFee : 0
