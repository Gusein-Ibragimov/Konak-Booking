<script setup lang="ts">
defineProps<{ error?: boolean }>()
</script>
<template>
  <p class="alert" :class="{ error }" role="status"><slot /></p>
</template>
