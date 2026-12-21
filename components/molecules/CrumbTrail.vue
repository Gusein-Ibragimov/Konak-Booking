<script setup lang="ts">
defineProps<{ name: string }>()
</script>
<template>
  <nav class="row crumbs">
    <NuxtLink to="/">Ana sayfa</NuxtLink><UiIcon name="ChevronRight" :size="14" />{{ name }}
  </nav>
</template>
