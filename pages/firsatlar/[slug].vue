<script setup lang="ts">
const listing = await useListing('deal')
useMeta(() => listing.data.value?.title || 'Arama')
</script>
<template>
  <ListingView :listing="listing" />
</template>
