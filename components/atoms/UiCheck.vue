<script setup lang="ts">
const model = defineModel<boolean>()
</script>
<template>
  <label class="check"><input v-model="model" type="checkbox" /><slot /></label>
</template>
