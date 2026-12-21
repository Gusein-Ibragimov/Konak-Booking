<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Rezervasyon ayrıntıları')
const user = useAuthStore()
const route = useRoute(),
  money = useMoney(),
  confirming = ref(false)
const order = user.orders.find((o) => o.id === route.params.id)
if (!order) throw createError({ statusCode: 404, fatal: true })
</script>
<template>
  <section class="stack">
    <h1>Rezervasyon ayrıntıları</h1>
    <template v-if="order"
      ><p>{{ order.id }} · {{ order.created }} · {{ order.cancelled ? 'İptal edildi' : 'Onaylandı' }}</p>
      <CartLine
        v-for="item in order.items"
        :key="item.key"
        :item="item"
        :total="money(lineTotal(item))"
      />
      <p>{{ order.address.name }} · {{ order.address.line }}, {{ order.address.city }}</p>
      <p>{{ order.method }} · {{ order.transfer }}</p>
      <h2>Toplam {{ money(order.total) }}</h2>
      <template v-if="!order.cancelled"
        ><UiButton v-if="!confirming" kind="outline" @click="confirming = true">İptal et</UiButton>
        <div v-else class="row">
          <UiButton @click="order.cancelled = true">İptali onayla</UiButton
          ><UiButton kind="plain" @click="confirming = false">Vazgeç</UiButton>
        </div></template
      ></template
    >
  </section>
</template>
