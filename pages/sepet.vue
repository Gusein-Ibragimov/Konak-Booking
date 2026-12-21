<script setup lang="ts">
useMeta('Sepetim')
const cart = useCartStore()
</script>
<template>
  <div class="wrap section stack">
    <h1>Sepetim</h1>
    <div class="summary">
      <CartList editable /><PriceSummary v-if="cart.items.length"
        ><NuxtLink class="btn primary" to="/odeme/adres">Rezervasyona devam et</NuxtLink></PriceSummary
      >
    </div>
  </div>
</template>
