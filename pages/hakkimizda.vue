<script setup lang="ts">
useMeta(
  'Hakkımızda',
  'Konak.com, Yalova Üniversitesi Web Programlama dersi için hazırlanmış bir rezervasyon simülasyonudur. Booking.com ile bağlantısı yoktur.'
)
const rows = [
  [
    'Konak.com nedir?',
    'Konak.com, Yalova Üniversitesi Web Programlama dersi için hazırlanmış bir rezervasyon simülasyonudur. Booking.com ile bağlantısı yoktur.'
  ],
  [
    'Deneme kataloğu',
    'Tesis adları, değerlendirmeler ve fiyatlar örnek veridir. Fotoğraflar temsilidir.'
  ]
]
</script>
<template>
  <article class="wrap section info stack">
    <CrumbTrail name="Hakkımızda" />
    <h1>Hakkımızda</h1>
    <details class="box" v-for="[question, answer] in rows" :key="question" open>
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
    <NuxtLink to="/yardim">Yardım merkezi</NuxtLink>
  </article>
</template>
