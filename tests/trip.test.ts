import { expect, it } from 'vitest'
import { readTrip, nights, day } from '../utils/trip'
it('gece sayısını tarihlerden hesaplar', () =>
  expect(nights(readTrip({ start: day(2), end: day(5) }))).toBe(3))
it('ters tarihleri ve negatif oda sayısını düzeltir', () =>
  expect(readTrip({ start: day(4), end: day(3), rooms: -2 })).toMatchObject({ end: '', rooms: 1 }))
