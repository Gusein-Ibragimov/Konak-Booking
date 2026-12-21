import { defineStore } from 'pinia'
import type { Address, CartItem } from '~/types'
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]),
    address = ref<Address>(),
    transfer = ref('E-posta')
  const subtotal = computed(() => items.value.reduce((n, x) => n + lineTotal(x), 0))
  const total = computed(() => subtotal.value + (transfer.value === 'Özel transfer' ? 850 : 0))
  function add(item: CartItem) {
    items.value.push(item)
  }
  function remove(key: string) {
    items.value = items.value.filter((i) => i.key !== key)
  }
  function clear() {
    items.value = []
    address.value = undefined
    transfer.value = 'E-posta'
  }
  return { items, address, transfer, subtotal, total, add, remove, clear }
})
