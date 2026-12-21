<script setup lang="ts">
const route = useRoute()
const label = links.find((l) => l[2] === route.path)?.[1]
if (!label) throw createError({ statusCode: 404, fatal: true })
useMeta(label || 'Seyahat')
const from = ref('İstanbul'),
  to = ref(String(route.query.q || '')),
  date = ref(String(route.query.start || day(1))),
  done = ref(false)
const money = useMoney()
const variants: Record<string, string[]> = {
  ucak: ['Ekonomi', 'Premium', 'Business'],
  paket: ['Ekonomi + Otel', 'Aktarmasız + Otel'],
  arac: ['Ekonomik', 'SUV', 'Minibüs'],
  gezi: ['Şehir turu', 'Müze turu', 'Rehberli yürüyüş'],
  taksi: ['Standart', 'Konfor', 'Minibüs']
}
const chosen = ref('')
function search() {
  done.value = true
  chosen.value = ''
}
</script>
<template>
  <div class="wrap section info stack">
    <h1>{{ label }}</h1>
    <UiAlert>Örnek fiyatlar · Yalnızca konaklama rezervasyonu yapılabilir.</UiAlert>
    <form class="box stack" @submit.prevent="search">
      <FormField v-if="route.params.slug !== 'gezi'" label="Nereden?" v-model="from" /><FormField
        label="Nereye?"
        v-model="to"
      /><FormField label="Tarih" type="date" v-model="date" /><UiButton
        type="submit"
        :disabled="!from.trim() || !to.trim() || date < day()"
        >Ara</UiButton
      >
    </form>
    <template v-if="done"
      ><RadioCard
        v-for="(v, i) in variants[String(route.params.slug)]"
        :key="v"
        :title="v"
        :detail="to + ' · ' + date + ' · ' + money(950 + i * 720 + to.length * 42)"
        v-model="chosen"
      /><NuxtLink class="btn primary" :to="{ path: '/ara', query: { q: to, start: date } }"
        >Bu konumda tesis ara</NuxtLink
      ></template
    >
  </div>
</template>
