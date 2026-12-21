<script setup lang="ts">
const user = useAuthStore(),
  ui = useUiStore(),
  cart = useCartStore()
const entry = reactive(
  ui.address
    ? { ...ui.address }
    : { id: crypto.randomUUID(), name: user.profile.name, phone: '', city: '', line: '' }
)
const { validate, errors } = useValidation()
function submit() {
  if (!validate(entry)) return
  user.addresses = [entry, ...user.addresses.filter((a) => a.id !== entry.id)]
  cart.address = entry
  ui.close()
  ui.toast('Adres kaydedildi')
}
</script>
<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <h2>{{ ui.address ? 'Adresi düzenle' : 'Adres ekle' }}</h2>
    <FormField
      v-for="(label, key) in { name: 'Ad soyad', phone: 'Telefon', city: 'Şehir', line: 'Açık adres' }"
      :key="key"
      :label="label"
      v-model="entry[key]"
      :error="errors[key]"
    /><UiButton type="submit">Adresi kaydet</UiButton>
  </form>
</template>
