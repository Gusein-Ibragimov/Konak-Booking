<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Adreslerim')
const user = useAuthStore()
const ui = useUiStore(),
  cart = useCartStore()
function remove(id: string) {
  user.addresses = user.addresses.filter((a) => a.id !== id)
  if (cart.address?.id === id) cart.address = undefined
}
</script>
<template>
  <section class="stack">
    <h1>Adreslerim</h1>
    <article class="box" v-for="a in user.addresses" :key="a.id">
      <b>{{ a.name }}</b>
      <p>{{ a.line }}, {{ a.city }} · {{ a.phone }}</p>
      <UiButton kind="plain" @click="ui.edit(a)">Düzenle</UiButton
      ><UiButton kind="plain" @click="remove(a.id)">Sil</UiButton>
    </article>
    <p v-if="!user.addresses.length">Kayıtlı adresiniz yok.</p>
    <UiButton kind="outline" @click="ui.edit()">Adres ekle</UiButton>
  </section>
</template>
