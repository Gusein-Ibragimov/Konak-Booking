<script setup lang="ts">
defineProps<{
  label: string
  type?: string
  placeholder?: string
  error?: string
  autocomplete?: string
}>()
const value = defineModel<string>({ required: true })
</script>
<template>
  <label class="field"
    ><UiLabel :text="label" /><UiInput
      v-model="value"
      :type="type || 'text'"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :aria-label="label"
      :aria-invalid="!!error"
    /><small v-if="error" class="red">{{ error }}</small></label
  >
</template>
