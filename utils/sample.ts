import type { UserData, Product } from '../types'
import { defaults, day } from './trip'
export const testEmail = 'demo@konak.test'
export const testPassword = 'Konak123!'
export function sample(name: string, email: string, p?: Product): UserData {
  const address = {
    id: 'a1',
    name,
    phone: '05550000000',
    city: 'Yalova',
    line: 'Örnek Mahallesi, Üniversite Sokak 1'
  }
  return {
    users: { name, email },
    orders: p
      ? [
          {
            id: 'K10001',
            created: day(),
            total: p.price,
            address,
            items: [
              {
                key: '1',
                product: p,
                rate: p.price,
                variant: 'Standart oda',
                trip: { ...defaults(), start: day(30), end: day(31) }
              }
            ],
            method: 'Tesiste ödeme',
            transfer: 'E-posta',
            cancelled: false
          }
        ]
      : [],
    addresses: p ? [address] : [],
    favorites: [],
    carts: [],
    reviews: []
  }
}
