<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ p: Product; wide?: boolean }>()
const money = useMoney(),
  ui = useUiStore(),
  { toggle, has } = useSave(),
  catalog = useCatalogStore()
const link = computed(() => ({
  path: '/otel/' + props.p.id,
  query: { ...catalog.trip, flights: String(catalog.trip.flights) }
}))
const units = computed(() => nights(catalog.trip) * catalog.trip.rooms)
</script>
<template>
  <article class="hotel box" :class="{ wide }">
    <div class="cover">
      <NuxtLink :to="link"><UiPhoto :id="p.images[0]!" :alt="p.name" /></NuxtLink
      ><ClientOnly><SaveButton :active="has(p.id)" @click="toggle(p)" /></ClientOnly
      ><button class="preview" @click="ui.show(p)"><UiIcon name="Eye" :size="17" />Hızlı bakış</button>
    </div>
    <div class="details">
      <div>
        <NuxtLink :to="link"
          ><h3>{{ p.name }} <UiStars v-if="wide" :n="p.stars" /></h3></NuxtLink
        ><small>{{ p.city.area }}, {{ p.city.name }} · Merkeze {{ p.distance }} km</small>
      </div>
      <RatingLine :score="p.score" :count="p.count" />
      <div v-if="wide">
        <b>Standart çift kişilik oda</b>
        <p>1 büyük çift kişilik yatak</p>
        <div class="green" v-for="a in p.amenities.slice(0, 3)" :key="a">✓ {{ a }}</div>
      </div>
      <div class="cost">
        <UiBadge v-if="p.discount">%{{ p.discount }} indirim</UiBadge
        ><PriceLine
          :hint="nights(catalog.trip) + ' gece, ' + catalog.trip.rooms + ' oda'"
          :value="money(p.price * units)"
          :old="p.discount ? money((p.price * units) / (1 - p.discount / 100)) : undefined"
        /><NuxtLink class="btn primary" v-if="wide" :to="link"
          >Yer durumuna bak <UiIcon name="ChevronRight" :size="16"
        /></NuxtLink>
      </div>
    </div>
  </article>
</template>
