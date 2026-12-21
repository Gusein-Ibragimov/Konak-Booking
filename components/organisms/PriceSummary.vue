<script setup lang="ts">
const cart = useCartStore(),
  money = useMoney()
</script>
<template>
  <aside class="box stack">
    <h2>Fiyat özeti</h2>
    <div class="between"><span>Konaklama</span>{{ money(cart.subtotal) }}</div>
    <div class="between" v-if="cart.transfer === 'Özel transfer'">
      Transfer <b>{{ money(transferFee) }}</b>
    </div>
    <hr />
    <div class="between">
      <h3>Toplam</h3>
      <UiPrice :value="money(cart.total)" />
    </div>
    <small>Vergiler ve ücretler dahil</small><slot />
  </aside>
</template>
