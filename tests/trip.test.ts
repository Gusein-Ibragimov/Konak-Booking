import { expect, it } from 'vitest'
import { readTrip, nights, day } from '../utils/trip'
it('gece sayısını tarihlerden hesaplar', () =>
  expect(nights(readTrip({ start: day(2), end: day(5) }))).toBe(3))
it('ters tarihleri ve negatif oda sayısını düzeltir', () =>
  expect(readTrip({ start: day(4), end: day(3), rooms: -2 })).toMatchObject({ end: '', rooms: 1 }))

import { transferPrice } from '../utils/trip'
it('özel transfer ücretini yalnızca bir kez ekler', () => {
  expect(transferPrice('E-posta')).toBe(0)
  expect(transferPrice('Özel transfer')).toBe(850)
})
