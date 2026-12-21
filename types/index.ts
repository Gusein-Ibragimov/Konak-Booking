export interface Destination {
  slug: string
  name: string
  image: number
  country: string
  flag: string
  area: string
}
export interface Category {
  slug: string
  name: string
  image: number
}
export interface Brand {
  slug: string
  name: string
}
export interface Campaign extends Category {
  description: string
}
export interface Product {
  id: number
  name: string
  city: Destination
  type: Category
  brand: Brand
  images: number[]
  score: number
  count: number
  price: number
  stars: number
  distance: number
  amenities: string[]
  deal: string
  discount: number
}
export interface Result<T> {
  items: T[]
  total: number
  page: number
  pages: number
}
export interface ApiError {
  message: string
}
export interface Home {
  cities: Destination[]
  types: Category[]
  brands: Brand[]
  campaigns: Campaign[]
  featured: Product[]
}
export interface Trip {
  q: string
  start: string
  end: string
  adults: number
  children: number
  rooms: number
  flights: boolean
}
export interface CartItem {
  key: string
  product: Product
  trip: Trip
  variant: string
  rate: number
}
export interface Address {
  id: string
  name: string
  phone: string
  city: string
  line: string
}
export interface Review {
  id: string
  productId: number
  name: string
  text: string
  score: number
}
export interface Order {
  id: string
  items: CartItem[]
  total: number
  created: string
  address: Address
  transfer: string
  method: string
  cancelled: boolean
}
export interface Profile {
  name: string
  email: string
}
export interface UserData {
  users: Profile
  carts: CartItem[]
  favorites: Product[]
  addresses: Address[]
  orders: Order[]
  reviews: Review[]
}
export type Panel =
  | 'login'
  | 'cart'
  | 'mobile'
  | 'filters'
  | 'address'
  | 'preview'
  | 'currency'
  | 'language'
  | 'gallery'
  | 'account'
  | ''
export type Query = Record<string, string | number | boolean | undefined>
