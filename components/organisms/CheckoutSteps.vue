<script setup lang="ts">
const path = useRoute().path
</script>
<template>
  <nav class="steps wrap">
    <NuxtLink
      v-for="(s, i) in ['adres', 'teslim', 'odeme']"
      :key="s"
      :class="{ current: path.endsWith('/' + s) }"
      :to="'/odeme/' + s"
      ><span>{{ i + 1 }}</span
      >{{ ['Bilgileriniz', 'Teslimat', 'Ödeme'][i] }}</NuxtLink
    >
  </nav>
</template>
