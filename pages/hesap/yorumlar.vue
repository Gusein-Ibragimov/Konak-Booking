<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Değerlendirmelerim')
const user = useAuthStore()
</script>
<template>
  <section class="stack">
    <h1>Değerlendirmelerim</h1>
    <div v-for="r in user.reviews" :key="r.id">
      <ReviewCard :review="r" />
      <div class="between">
        <NuxtLink :to="'/otel/' + r.productId">Tesise git</NuxtLink
        ><UiButton kind="plain" @click="user.reviews = user.reviews.filter((x) => x.id !== r.id)"
          >Sil</UiButton
        >
      </div>
    </div>
    <EmptyBox v-if="!user.reviews.length" title="Henüz yorumunuz yok" />
  </section>
</template>
