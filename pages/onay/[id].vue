<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useMeta('Rezervasyon onayı')
const route = useRoute(),
  order = useAuthStore().orders.find((o) => o.id === route.params.id)
if (!order) throw createError({ statusCode: 404, fatal: true })
</script>
<template>
  <section class="wrap center stack" v-if="order">
    <UiIcon name="ShieldCheck" :size="56" class="green" />
    <h1>{{ order.cancelled ? 'Rezervasyon iptal edildi' : 'Rezervasyonunuz onaylandı!' }}</h1>
    <p>Rezervasyon numarası · {{ order.id }}</p>
    <p>Bu bir eğitim simülasyonudur.</p>
    <NuxtLink class="btn primary" :to="'/hesap/rezervasyonlar/' + order.id"
      >Rezervasyonu görüntüle</NuxtLink
    >
  </section>
</template>
