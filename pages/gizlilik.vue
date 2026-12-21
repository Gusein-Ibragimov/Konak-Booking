<script setup lang="ts">
useMeta(
  'Gizlilik',
  'Gerçek kimlik, adres veya ödeme bilgisi girmeyin. Demo modunda kayıtlar bu tarayıcıda saklanır. Site verilerini temizleyerek silebilirsiniz.'
)
const rows = [
  [
    'Test verileri',
    'Gerçek kimlik, adres veya ödeme bilgisi girmeyin. Demo modunda kayıtlar bu tarayıcıda saklanır. Site verilerini temizleyerek silebilirsiniz.'
  ],
  [
    'Firebase modu',
    'Oturum Firebase Authentication ile yönetilir. Profil, sepet, adres, favori, yorum ve sipariş belgeleri kullanıcı kimliğiyle ayrılır.'
  ]
]
</script>
<template>
  <article class="wrap section info stack">
    <CrumbTrail name="Gizlilik" />
    <h1>Gizlilik</h1>
    <details class="box" v-for="[question, answer] in rows" :key="question" open>
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
    <NuxtLink to="/yardim">Yardım merkezi</NuxtLink>
  </article>
</template>
