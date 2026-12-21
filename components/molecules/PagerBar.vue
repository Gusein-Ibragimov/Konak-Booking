<script setup lang="ts">
defineProps<{ page: number; pages: number }>()
defineEmits<{ change: [n: number] }>()
</script>
<template>
  <div class="row pager" v-if="pages > 1">
    <UiButton
      :disabled="page <= 1"
      aria-label="Önceki sayfa"
      kind="outline"
      @click="$emit('change', page - 1)"
      ><UiIcon name="ChevronLeft"
    /></UiButton>
    {{ page }} / {{ pages }}
    <UiButton
      :disabled="page >= pages"
      aria-label="Sonraki sayfa"
      kind="outline"
      @click="$emit('change', page + 1)"
      ><UiIcon name="ChevronRight"
    /></UiButton>
  </div>
</template>
