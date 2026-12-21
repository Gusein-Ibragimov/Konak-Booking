<script setup lang="ts">
const listing = await useListing('search')
useMeta(() => listing.data.value?.title || 'Arama')
</script>
<template>
  <ListingView :listing="listing" />
</template>
