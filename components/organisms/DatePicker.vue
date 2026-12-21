<script setup lang="ts">
const t = useCatalogStore().trip
const offset = ref(0)
const month = computed(() => {
  const d = new Date(day() + 'T12:00:00')
  d.setDate(1)
  d.setMonth(d.getMonth() + offset.value)
  return d
})
const days = computed(() => {
  const m = month.value
  const n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()
  return Array.from({ length: n }, (_, i) =>
    [m.getFullYear(), String(m.getMonth() + 1).padStart(2, '0'), String(i + 1).padStart(2, '0')].join(
      '-'
    )
  )
})
const emit = defineEmits<{ done: [] }>()
function pick(d: string) {
  if (!t.start || t.end || d <= t.start) {
    t.start = d
    t.end = ''
  } else {
    t.end = d
    emit('done')
  }
}
</script>
<template>
  <div class="calendar">
    <div class="between">
      <UiButton kind="plain" :disabled="!offset" aria-label="Önceki ay" @click="offset--"
        ><UiIcon name="ChevronLeft" /></UiButton
      ><b>{{ month.toLocaleString('tr-TR', { month: 'long', year: 'numeric' }) }}</b
      ><UiButton kind="plain" aria-label="Sonraki ay" @click="offset++"
        ><UiIcon name="ChevronRight"
      /></UiButton>
    </div>
    <div class="days">
      <small v-for="label in ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']" :key="label">{{ label }}</small
      ><span v-for="n in (month.getDay() + 6) % 7" :key="n" /><button
        type="button"
        v-for="(d, i) in days"
        :key="d"
        :disabled="d < day()"
        :aria-label="d"
        :class="{ picked: d === t.start || d === t.end, range: d > t.start && d < t.end }"
        @click="pick(d)"
      >
        {{ i + 1 }}
      </button>
    </div>
    <small>{{ t.start && !t.end ? 'Çıkış tarihini seçin' : 'Giriş tarihini seçin' }}</small>
  </div>
</template>
