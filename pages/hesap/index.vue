<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Kişisel bilgiler')
const user = useAuthStore()
const name = ref(user.profile.name),
  ui = useUiStore()
function save() {
  user.profile.name = name.value.trim()
  ui.toast('Profil güncellendi')
}
</script>
<template>
  <section class="stack">
    <h1>Kişisel bilgiler</h1>
    <form class="box stack" @submit.prevent="save">
      <FormField v-model="name" label="Ad soyad" />
      <p>E-posta · {{ user.profile.email }}</p>
      <UiButton type="submit" :disabled="name.trim().length < 2">Değişiklikleri kaydet</UiButton>
    </form>
  </section>
</template>
