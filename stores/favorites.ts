import { defineStore } from 'pinia'
import type { Product } from '~/types'
export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])
  function has(id: number) {
    return items.value.some((p) => p.id === id)
  }
  function toggle(p: Product) {
    if (has(p.id)) items.value = items.value.filter((i) => i.id !== p.id)
    else items.value.unshift(p)
  }
  return { items, has, toggle }
})
