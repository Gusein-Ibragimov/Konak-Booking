<script setup lang="ts">
withDefaults(
  defineProps<{ kind?: 'primary' | 'outline' | 'plain' | 'white'; type?: 'button' | 'submit' }>(),
  { kind: 'primary', type: 'button' }
)
</script>
<template>
  <button class="btn" :class="kind" :type="type"><slot /></button>
</template>
