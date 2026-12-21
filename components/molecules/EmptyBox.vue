<script setup lang="ts">
defineProps<{ title: string; to?: string; action?: string }>()
</script>
<template>
  <section class="box center">
    <UiIcon name="Search" :size="32" /><UiTitle>{{ title }}</UiTitle
    ><slot /><NuxtLink class="btn primary" :to="to || '/'">{{ action || 'Tesisleri keşfet' }}</NuxtLink>
  </section>
</template>
