import { defineStore } from 'pinia'
import type { Home, Trip } from '~/types'
export const useCatalogStore = defineStore('catalog', () => {
  const home = shallowRef<Home>()
  const trip = ref<Trip>(defaults())
  const facilities = ref<string[]>([])
  return { home, trip, facilities }
})
