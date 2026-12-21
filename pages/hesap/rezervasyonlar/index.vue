<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Rezervasyonlarım')
const user = useAuthStore()
const money = useMoney()
</script>
<template>
  <section class="stack">
    <h1>Rezervasyonlarım</h1>
    <article v-for="o in user.orders" :key="o.id" class="box stack">
      <div class="between">
        <b>{{ o.id }} · {{ o.created }}</b
        ><UiBadge>{{ o.cancelled ? 'İptal edildi' : 'Onaylandı' }}</UiBadge>
      </div>
      <h3>{{ o.items[0]?.product.name }}</h3>
      <div class="between">
        <UiPrice :value="money(o.total)" /><NuxtLink :to="'/hesap/rezervasyonlar/' + o.id"
          >Ayrıntıları gör</NuxtLink
        >
      </div>
    </article>
    <EmptyBox v-if="!user.orders.length" title="Rezervasyonunuz yok" />
  </section>
</template>
