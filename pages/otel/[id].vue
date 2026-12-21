<script setup lang="ts">
import type { Product, Review, Query } from '~/types'
const route = useRoute(),
  { get, store } = useCatalog(),
  user = useAuthStore(),
  ui = useUiStore(),
  { has, toggle } = useSave()
if (route.query.adults) Object.assign(store.trip, readTrip(route.query as Query))
const path = '/products/' + route.params.id
const { data, status, refresh, error } = await useAsyncData(path, async () => {
  const [p, related, reviews] = await Promise.all([
    get<Product>(path),
    get<Product[]>(path + '/related'),
    get<Review[]>(path + '/reviews')
  ])
  return { p, related, reviews }
})
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, fatal: true })
const p = computed(() => data.value?.p)
useMeta(() => p.value?.name || 'Tesis')
const comment = ref(''),
  score = ref(10)
function review() {
  if (!user.logged) {
    ui.panel = 'login'
    return
  }
  if (!p.value || comment.value.trim().length < 4) return
  user.reviews.unshift({
    id: crypto.randomUUID(),
    productId: p.value.id,
    name: user.profile.name,
    text: comment.value,
    score: score.value
  })
  comment.value = ''
  ui.toast('Değerlendirmeniz kaydedildi.')
}
</script>
<template>
  <div class="wrap section">
    <DataState :status="status" :empty="!p" @retry="refresh()"
      ><div v-if="p && data" class="stack">
        <CrumbTrail :name="p.city.name" />
        <div class="between wrapline">
          <div>
            <UiStars :n="p.stars" />
            <h1>{{ p.name }}</h1>
            <NuxtLink :to="'/sehir/' + p.city.slug"
              >{{ p.city.area }}, {{ p.city.name }}, {{ p.city.country }}</NuxtLink
            >
          </div>
          <div class="row">
            <ClientOnly><SaveButton :active="has(p.id)" @click="toggle(p)" /></ClientOnly
            ><a class="btn primary" href="#odalar">Rezervasyon yap</a>
          </div>
        </div>
        <HotelGallery :p="p" />
        <div class="summary">
          <div class="stack">
            <RatingLine :score="p.score" :count="p.count" />
            <h2>Tesis hakkında</h2>
            <p>
              {{ p.city.name }} merkezine {{ p.distance }} km uzaklıktaki {{ p.name }},
              {{ p.city.area }} bölgesinde konaklamak isteyenler için farklı oda seçenekleri sunuyor.
              Giriş 14.00'ten itibaren, çıkış 12.00'ye kadar yapılabilir.
            </p>
            <NuxtLink :to="'/marka/' + p.brand.slug"
              >{{ p.brand.name }} zincirinin diğer tesisleri</NuxtLink
            >
            <h3>En popüler özellikler</h3>
            <div class="row wrapline">
              <span v-for="a in p.amenities" :key="a" class="green">✓ {{ a }}</span>
            </div>
            <hr />
            <h2>Konuk değerlendirmeleri</h2>
            <div class="reviews"><ReviewCard v-for="r in data.reviews" :key="r.id" :review="r" /></div>
            <ClientOnly
              ><ReviewCard
                v-for="r in user.reviews.filter((r) => r.productId === p?.id)"
                :key="r.id"
                :review="r"
            /></ClientOnly>
            <form @submit.prevent="review" class="stack">
              <FormField label="Değerlendirmeniz" v-model="comment" /><select
                v-model.number="score"
                aria-label="Puan"
              >
                <option v-for="s in 10" :key="s" :value="s">{{ s }} / 10</option></select
              ><UiButton type="submit" :disabled="comment.trim().length < 4">Değerlendir</UiButton>
            </form>
          </div>
          <RoomBooking :p="p" />
        </div>
        <h2>Benzer tesisler</h2>
        <div class="grid">
          <HotelCard v-for="hotel in data.related" :key="hotel.id" :p="hotel" />
        </div></div
    ></DataState>
  </div>
</template>
