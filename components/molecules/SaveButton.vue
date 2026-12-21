<script setup lang="ts">
defineProps<{ active: boolean }>()
</script>
<template>
  <button
    type="button"
    class="round"
    :class="{ liked: active }"
    :aria-pressed="active"
    :aria-label="active ? 'Listemden çıkar' : 'Kaydet'"
  >
    <UiIcon name="Heart" />
  </button>
</template>
