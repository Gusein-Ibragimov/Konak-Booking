<script setup lang="ts">
const listing = await useListing('brand')
useMeta(() => listing.data.value?.title || 'Arama')
</script>
<template>
  <ListingView :listing="listing" />
</template>
