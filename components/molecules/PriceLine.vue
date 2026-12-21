<script setup lang="ts">
defineProps<{ value: string; old?: string; hint?: string }>()
</script>
<template>
  <div>
    <small v-if="hint">{{ hint }}</small>
    <div>
      <del v-if="old">{{ old }}</del> <UiPrice :value="value" />
    </div>
    <small>Vergiler ve ücretler dahil</small>
  </div>
</template>
