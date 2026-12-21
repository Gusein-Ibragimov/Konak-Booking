<script setup lang="ts">
defineProps<{ name: string }>()
</script>
<template>
  <span class="avatar">{{ name[0]?.toUpperCase() }}</span>
</template>
