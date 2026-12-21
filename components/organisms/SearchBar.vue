<script setup lang="ts">
const { get, store } = useCatalog()
const t = store.trip,
  ui = useUiStore()
const panel = ref(''),
  root = ref<HTMLElement>()
const query = useDebounce(toRef(t, 'q'))
const suggestions = ref<import('~/types').Destination[]>([])
watch([query, panel], async ([q, p], _, clean) => {
  if (p !== 'city') return
  let current = true
  clean(() => (current = false))
  const rows = await get<import('~/types').Destination[]>('/suggest', { q }).catch(() => [])
  if (current) suggestions.value = rows
})
function outside(e: Event) {
  if (!root.value?.contains(e.target as Node)) panel.value = ''
}
onMounted(() => document.addEventListener('pointerdown', outside))
onUnmounted(() => document.removeEventListener('pointerdown', outside))
function toggle(s: string) {
  panel.value = panel.value === s ? '' : s
}
function search() {
  if (t.start && !t.end) {
    panel.value = 'dates'
    return
  }
  if (t.adults < t.rooms) {
    panel.value = 'guests'
    ui.toast('Her odada en az bir yetişkin olmalı.')
    return
  }
  panel.value = ''
  return navigateTo({
    path: t.flights ? '/seyahat/paket' : '/ara',
    query: { ...t, flights: String(t.flights) }
  })
}
</script>
<template>
  <form ref="root" class="search" @submit.prevent="search" @keydown.esc="panel = ''">
    <div class="cell">
      <div class="searchInput">
        <UiIcon name="BedDouble" :size="24" /><input
          placeholder="Nereye gidiyorsunuz?"
          v-model="t.q"
          aria-label="Seyahat noktası"
          @focus="panel = 'city'"
          @click="panel = 'city'"
        /><button
          v-if="t.q"
          aria-label="Temizle"
          type="button"
          @click="
            t.q = ''
            panel = 'city'
          "
        >
          <UiIcon name="X" :size="17" />
        </button>
      </div>
      <div v-if="panel === 'city'" class="popover">
        <b>{{ t.q ? 'Öneriler' : 'Popüler destinasyonlar' }}</b
        ><CityOption
          v-for="city in suggestions"
          :key="city.slug"
          :city="city"
          @click="
            t.q = city.name
            panel = 'dates'
          "
        /><small v-if="!suggestions.length">Şehir veya tesis adına göre arayın.</small>
      </div>
    </div>
    <div class="cell">
      <button class="searchInput" type="button" @click="toggle('dates')">
        <UiIcon name="CalendarDays" :size="23" />{{ t.start ? shortDate(t.start) : 'Giriş tarihi' }} —
        {{ t.end ? shortDate(t.end) : 'Çıkış tarihi' }}
      </button>
      <div class="popover" v-if="panel === 'dates'"><DatePicker @done="panel = ''" /></div>
    </div>
    <div class="cell">
      <button class="searchInput" type="button" @click="toggle('guests')">
        <UiIcon name="UserRound" :size="23" />{{ t.adults }} yetişkin · {{ t.children }} çocuk ·
        {{ t.rooms }} oda<UiIcon name="ChevronDown" :size="17" />
      </button>
      <div class="popover stack" v-if="panel === 'guests'">
        <GuestCounter label="Yetişkin" v-model="t.adults" :min="1" /><GuestCounter
          label="Çocuk"
          v-model="t.children"
          :min="0"
        /><GuestCounter label="Oda" v-model="t.rooms" :min="1" /><UiButton
          kind="outline"
          @click="panel = ''"
          >Bitti</UiButton
        >
      </div>
    </div>
    <UiButton type="submit">Ara</UiButton>
  </form>
</template>
