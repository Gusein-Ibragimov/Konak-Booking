<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ p: Product }>()
const t = useCatalogStore().trip,
  cart = useCartStore(),
  ui = useUiStore(),
  money = useMoney()
const room = ref('Standart oda'),
  error = ref('')
const variants = ['Standart oda', 'Deluxe oda', 'Aile süiti']
const rate = computed(() => props.p.price + [0, 650, 1350][variants.indexOf(room.value)]!)
function add() {
  if (!t.start || !t.end || t.start < day() || t.start >= t.end) {
    error.value = 'Geçerli giriş ve çıkış tarihleri seçin.'
    return
  }
  if (t.adults < t.rooms) {
    error.value = 'Oda başına en az bir yetişkin seçin.'
    return
  }
  error.value = ''
  cart.add({
    key: crypto.randomUUID(),
    product: props.p,
    variant: room.value,
    rate: rate.value,
    trip: { ...t }
  })
  ui.panel = 'cart'
}
</script>
<template>
  <form id="odalar" class="box stack reserve" @submit.prevent="add">
    <h2>Yer durumu</h2>
    <div class="datepair">
      <label>Giriş tarihi<input type="date" :min="day()" v-model="t.start" required /></label
      ><label>Çıkış tarihi<input type="date" :min="t.start || day()" v-model="t.end" required /></label>
    </div>
    <GuestCounter label="Yetişkin" v-model="t.adults" :min="1" /><GuestCounter
      label="Çocuk"
      v-model="t.children"
      :min="0"
    /><GuestCounter label="Oda" v-model="t.rooms" :min="1" />
    <label
      ><UiLabel text="Oda tipi" /><select v-model="room">
        <option v-for="v in variants" :key="v">{{ v }}</option>
      </select></label
    ><PriceLine
      :value="money(rate * nights(t) * t.rooms)"
      :hint="nights(t) + ' gece, ' + t.rooms + ' oda'"
    /><UiAlert v-if="error" error>{{ error }}</UiAlert
    ><UiButton type="submit">Sepete ekle</UiButton>
  </form>
</template>
