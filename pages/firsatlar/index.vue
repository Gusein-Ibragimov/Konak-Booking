<script setup lang="ts">
useMeta('Fırsatlar')
const { load } = useCatalog()
const { data, status, refresh } = await useAsyncData('home', load)
</script>
<template>
  <div class="wrap section stack">
    <h1>Fırsatlar</h1>
    <DataState :status="status" :empty="!data?.campaigns.length" @retry="refresh()"
      ><OfferBand v-for="offer in data?.campaigns" :key="offer.slug" :offer="offer"
    /></DataState>
  </div>
</template>
