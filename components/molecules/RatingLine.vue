<script setup lang="ts">
defineProps<{ score: number; count: number }>()
</script>
<template>
  <div class="row rating">
    <UiRate :score="score" /><span
      >{{ ratingText(score) }} <small>· {{ count.toLocaleString('tr-TR') }} değerlendirme</small></span
    >
  </div>
</template>
