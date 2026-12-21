<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['cart', 'auth'] })
useMeta('Bilgileriniz')
const cart = useCartStore(),
  user = useAuthStore(),
  ui = useUiStore()
if (!cart.address) cart.address = user.addresses[0]
</script>
<template>
  <div class="summary">
    <section class="stack">
      <h1>Misafir ve fatura bilgileri</h1>
      <label
        class="choice box row"
        v-for="a in user.addresses"
        :key="a.id"
        :class="{ selected: cart.address?.id === a.id }"
        ><input
          type="radio"
          name="adres"
          :checked="cart.address?.id === a.id"
          @change="cart.address = a"
        /><span
          ><b>{{ a.name }}</b>
          <p>{{ a.line }}, {{ a.city }}</p>
          {{ a.phone }}</span
        ><UiButton kind="plain" @click.prevent="ui.edit(a)">Düzenle</UiButton></label
      ><UiButton kind="outline" @click="ui.edit()">Adres ekle</UiButton>
    </section>
    <PriceSummary
      ><UiButton :disabled="!cart.address" @click="navigateTo('/odeme/teslim')"
        >Teslimata geç</UiButton
      ></PriceSummary
    >
  </div>
</template>
