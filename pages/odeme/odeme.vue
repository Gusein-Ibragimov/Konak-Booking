<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['cart', 'auth'] })
useMeta('Ödeme')
const cart = useCartStore(),
  user = useAuthStore(),
  session = useNuxtApp().$session
const accepted = ref(false),
  method = ref('Tesiste ödeme'),
  holder = ref(''),
  result = ref('Başarılı'),
  error = ref(''),
  busy = ref(false)
const { validate, errors } = useValidation()
async function pay() {
  if (!cart.address || busy.value) return
  if (method.value === 'Test kartı' && !validate({ holder: holder.value })) return
  if (!accepted.value) {
    error.value = 'Devam etmek için koşulları kabul edin.'
    return
  }
  if (method.value === 'Test kartı' && result.value === 'Reddedildi') {
    error.value = 'Test ödemesi reddedildi. Başka bir yöntem deneyin.'
    return
  }
  busy.value = true
  const id = 'K' + Date.now().toString(36).toUpperCase()
  const order = {
    id,
    items: cart.items,
    created: day(),
    address: cart.address,
    transfer: cart.transfer,
    method: method.value,
    total: cart.total,
    cancelled: false
  }
  user.orders.unshift(order)
  cart.clear()
  try {
    await session.flush()
    await navigateTo('/onay/' + id, { replace: true })
  } catch {
    user.orders.shift()
    cart.items = order.items
    cart.address = order.address
    cart.transfer = order.transfer
    error.value = 'Kaydedilemedi. Tekrar deneyin.'
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <form class="summary" @submit.prevent="pay">
    <section class="stack">
      <h1>Ödeme yöntemi</h1>
      <UiAlert>Deneme rezervasyonu. Para çekilmez.</UiAlert
      ><RadioCard title="Tesiste ödeme" detail="Konaklama sırasında ödeyin" v-model="method" /><RadioCard
        title="Test kartı"
        detail="Sanal ödeme simülasyonu"
        v-model="method"
      /><template v-if="method === 'Test kartı'"
        ><FormField label="Örnek kart sahibi" v-model="holder" :error="errors.holder" /><label
          >Test sonucu<select v-model="result">
            <option>Başarılı</option>
            <option>Reddedildi</option>
          </select></label
        ></template
      ><CartList /><UiCheck v-model="accepted">Rezervasyon ve iptal koşullarını kabul ediyorum.</UiCheck
      ><UiAlert v-if="error" error>{{ error }}</UiAlert>
    </section>
    <PriceSummary><UiButton type="submit" :disabled="busy">Rezervasyonu tamamla</UiButton></PriceSummary>
  </form>
</template>
