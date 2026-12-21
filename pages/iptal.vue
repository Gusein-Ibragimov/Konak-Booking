<script setup lang="ts">
useMeta(
  'İptal ve iade koşulları',
  'Tarihleri değiştirmek için mevcut deneme rezervasyonunu iptal edin ve yeni tarihleri seçin.'
)
const rows = [
  [
    'Rezervasyon değişikliği',
    'Tarihleri değiştirmek için mevcut deneme rezervasyonunu iptal edin ve yeni tarihleri seçin.'
  ],
  ['İade', 'Ödeme alınmadığı için iade yapılmaz. İptal edilen kayıt geçmişte görünür.']
]
</script>
<template>
  <article class="wrap section info stack">
    <CrumbTrail name="İptal ve iade koşulları" />
    <h1>İptal ve iade koşulları</h1>
    <details class="box" v-for="[question, answer] in rows" :key="question" open>
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
    <NuxtLink to="/yardim">Yardım merkezi</NuxtLink>
  </article>
</template>
