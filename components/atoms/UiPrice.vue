<script setup lang="ts">
defineProps<{ value: string }>()
</script>
<template>
  <strong class="price">{{ value }}</strong>
</template>
