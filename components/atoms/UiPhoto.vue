<script setup lang="ts">
defineProps<{ id: number; alt: string }>()
</script>
<template>
  <img :src="photo(id)" :alt="alt" />
</template>
