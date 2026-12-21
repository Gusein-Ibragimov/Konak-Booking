import { defineStore } from 'pinia'
import type { Address, Order, Profile, Review } from '~/types'
export const useAuthStore = defineStore('auth', () => {
  const uid = ref(''),
    profile = ref<Profile>({ name: '', email: '' }),
    addresses = ref<Address[]>([]),
    orders = ref<Order[]>([]),
    reviews = ref<Review[]>([])
  const logged = computed(() => Boolean(uid.value))
  return { uid, profile, addresses, orders, reviews, logged }
})
