<script setup lang="ts">
const listing = await useListing('city')
useMeta(() => listing.data.value?.title || 'Arama')
</script>
<template>
  <ListingView :listing="listing" />
</template>
