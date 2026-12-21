<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Kaydedilenler')

const favorites = useFavoritesStore()
</script>
<template>
  <section class="stack">
    <h1>Kaydedilenler</h1>
    <HotelCard v-for="p in favorites.items" :key="p.id" :p="p" wide /><EmptyBox
      v-if="!favorites.items.length"
      title="Henüz tesis kaydetmediniz"
    />
  </section>
</template>
