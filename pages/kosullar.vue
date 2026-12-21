<script setup lang="ts">
useMeta(
  'Kullanım koşulları',
  'Bu uygulama yalnızca yerel ders gösterimleri içindir. Ticari kullanım ve kamuya açık yayın için tasarlanmamıştır.'
)
const rows = [
  [
    'Kapsam',
    'Bu uygulama yalnızca yerel ders gösterimleri içindir. Ticari kullanım ve kamuya açık yayın için tasarlanmamıştır.'
  ],
  [
    'Sınırlamalar',
    'Gösterilen fiyatlar, kurlar ve uygunluk bilgileri temsilidir. Bir tesiste konaklama hakkı sağlamaz.'
  ]
]
</script>
<template>
  <article class="wrap section info stack">
    <CrumbTrail name="Kullanım koşulları" />
    <h1>Kullanım koşulları</h1>
    <details class="box" v-for="[question, answer] in rows" :key="question" open>
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
    <NuxtLink to="/yardim">Yardım merkezi</NuxtLink>
  </article>
</template>
