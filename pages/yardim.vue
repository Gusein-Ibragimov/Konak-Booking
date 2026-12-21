<script setup lang="ts">
useMeta(
  'Yardım merkezi',
  'Şehir ve tarih seçin. Tesisi açın, oda tipini belirleyin ve sepete ekleyin. Hesabınıza giriş yaptıktan sonra teslimat ve ödeme adımlarını tamamlayın.'
)
const rows = [
  [
    'Nasıl rezervasyon yaparım?',
    'Şehir ve tarih seçin. Tesisi açın, oda tipini belirleyin ve sepete ekleyin. Hesabınıza giriş yaptıktan sonra teslimat ve ödeme adımlarını tamamlayın.'
  ],
  [
    'Nasıl iptal ederim?',
    'Hesabım → Rezervasyonlarım bölümünde ayrıntıları açın. İptal et seçeneğini onaylayın.'
  ],
  ['Kartım ücretlendirilir mi?', 'Hayır. Ödeme ekranı yalnızca deneme sonuçları üretir.'],
  [
    'Kaydettiklerim nerede?',
    'Kalp simgesini seçtiğiniz tesisler hesabınızdaki Kaydedilenler listesinde görünür.'
  ]
]
</script>
<template>
  <article class="wrap section info stack">
    <CrumbTrail name="Yardım merkezi" />
    <h1>Yardım merkezi</h1>
    <details class="box" v-for="[question, answer] in rows" :key="question">
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
    <NuxtLink to="/iletisim">İletişim</NuxtLink>
  </article>
</template>
