<script setup lang="ts">
useMeta(
  'İletişim',
  'Örnek destek adresi destek@konak.test gerçek bir posta kutusu değildir. Rezervasyon ayrıntılarınızı hesabınızdan kontrol edebilirsiniz.'
)
const rows = [
  [
    'Rezervasyon desteği',
    'Örnek destek adresi destek@konak.test gerçek bir posta kutusu değildir. Rezervasyon ayrıntılarınızı hesabınızdan kontrol edebilirsiniz.'
  ],
  [
    'Teknik destek',
    'Bağlantı hatası alırsanız yerel katalog sunucusunun açık olduğundan emin olun. Kurulum adımları proje README belgesindedir.'
  ]
]
</script>
<template>
  <article class="wrap section info stack">
    <CrumbTrail name="İletişim" />
    <h1>İletişim</h1>
    <details class="box" v-for="[question, answer] in rows" :key="question" open>
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
    <NuxtLink to="/yardim">Yardım merkezi</NuxtLink>
  </article>
</template>
