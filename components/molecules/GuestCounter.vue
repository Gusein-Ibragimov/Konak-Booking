<script setup lang="ts">
defineProps<{ label: string; min: number }>()
const n = defineModel<number>({ required: true })
</script>
<template>
  <div class="between">
    <span>{{ label }}</span>
    <div class="counter">
      <UiButton kind="plain" :aria-label="label + ' azalt'" :disabled="n <= min" @click="n--"
        ><UiIcon name="Minus" :size="16" /></UiButton
      >{{ n
      }}<UiButton kind="plain" :aria-label="label + ' artır'" :disabled="n >= 30" @click="n++"
        ><UiIcon name="Plus" :size="16"
      /></UiButton>
    </div>
  </div>
</template>
