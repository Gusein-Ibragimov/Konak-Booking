<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>
<template>
  <div>
    <header class="blue">
      <div class="wrap top row"><UiLogo /></div>
    </header>
    <main class="wrap center">
      <h1>{{ error.statusCode === 404 ? '404 · Sayfa bulunamadı' : 'Bir sorun oluştu' }}</h1>
      <p>Bağlantıyı kontrol edin veya yeniden başlayın.</p>
      <UiButton @click="clearError({ redirect: '/' })">Ana sayfaya dön</UiButton>
    </main>
  </div>
</template>
