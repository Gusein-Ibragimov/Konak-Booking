<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['cart', 'auth'] })
useMeta('Teslimat')
const cart = useCartStore(),
  money = useMoney()
</script>
<template>
  <div class="summary">
    <section class="stack">
      <h1>Rezervasyon teslimatı</h1>
      <RadioCard
        v-model="cart.transfer"
        title="E-posta"
        detail="Ücretsiz elektronik rezervasyon belgesi"
      /><RadioCard
        v-model="cart.transfer"
        title="Özel transfer"
        :detail="'E-posta ile belge ve havaalanından tesise araç · ' + money(transferFee)"
      /><UiAlert>Bu adım simülasyondur. E-posta gönderilmez.</UiAlert>
    </section>
    <PriceSummary><NuxtLink class="btn primary" to="/odeme/odeme">Ödemeye geç</NuxtLink></PriceSummary>
  </div>
</template>
