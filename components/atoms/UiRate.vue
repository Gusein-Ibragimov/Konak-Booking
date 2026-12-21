<script setup lang="ts">
defineProps<{ score: number }>()
</script>
<template>
  <span class="rate">{{ score.toFixed(1).replace('.', ',') }}</span>
</template>
