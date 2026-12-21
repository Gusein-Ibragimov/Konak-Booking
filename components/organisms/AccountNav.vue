<script setup lang="ts">
const session = useNuxtApp().$session
</script>
<template>
  <nav class="account box">
    <NuxtLink v-for="[i, l, url] in accountLinks" :key="url" :to="url"
      ><UiIcon :name="i" />{{ l }}</NuxtLink
    ><button class="row" @click="session.logout"><UiIcon name="LogOut" />Çıkış yap</button>
  </nav>
</template>
