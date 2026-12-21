<script setup lang="ts">
useMeta('Tesisinizi kaydedin')
const name = ref(''),
  city = ref(''),
  done = ref(false)
</script>
<template>
  <div class="wrap section info stack">
    <h1>Tesisinizi Konak.com'a ekleyin</h1>
    <form v-if="!done" class="stack" @submit.prevent="done = true">
      <UiAlert>Deneme başvurusu. İlan yayımlanmaz.</UiAlert
      ><FormField label="Tesis adı" v-model="name" /><FormField label="Şehir" v-model="city" /><UiButton
        type="submit"
        :disabled="!name.trim() || !city.trim()"
        >İlanı önizle</UiButton
      >
    </form>
    <article class="box stack" v-else>
      <h2>{{ name }}</h2>
      <p>{{ city }} · Taslak</p>
      <UiButton @click="done = false">Düzenle</UiButton>
    </article>
  </div>
</template>
