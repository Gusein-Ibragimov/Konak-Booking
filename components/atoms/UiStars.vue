<script setup lang="ts">
defineProps<{ n: number }>()
</script>
<template>
  <span class="stars" :aria-label="n + ' yıldız'">{{ '★'.repeat(n) }}</span>
</template>
