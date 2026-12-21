<script setup lang="ts">
defineProps<{ status: string; empty?: boolean }>()
defineEmits<{ retry: [] }>()
</script>
<template>
  <div v-if="status === 'pending' || status === 'idle'" class="center"><UiLoader /></div>
  <section v-else-if="status === 'error'" class="box center">
    <UiAlert error>Veriler yüklenemedi. Katalog bağlantısını kontrol edin.</UiAlert
    ><UiButton @click="$emit('retry')">Tekrar dene</UiButton>
  </section>
  <slot v-else-if="empty" name="empty"><EmptyBox title="Sonuç bulunamadı" /></slot><slot v-else />
</template>
