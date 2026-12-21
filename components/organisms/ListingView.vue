<script setup lang="ts">
const props = defineProps<{ listing: Awaited<ReturnType<typeof useListing>> }>()
const { data, status, refresh, filters: f, clear } = props.listing
const ui = useUiStore(),
  store = useCatalogStore(),
  money = useMoney()
function page(n: number) {
  f.page = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
<template>
  <div>
    <div class="blue compact">
      <div class="wrap"><SearchBar /></div>
    </div>
    <div class="wrap section">
      <CrumbTrail :name="data?.title || 'Arama'" />
      <div class="split">
        <aside class="filters box stack" :class="{ opened: ui.panel === 'filters' }">
          <div class="between">
            <h3>Filtrele</h3>
            <UiButton kind="plain" @click="clear">Sıfırla</UiButton>
          </div>
          <label
            ><b>Gecelik bütçe</b>
            <p>En fazla {{ money(f.max) }}</p>
            <input type="range" min="1300" max="7500" step="100" v-model.number="f.max"
          /></label>
          <hr />
          <label
            ><UiLabel text="Değerlendirme puanı" /><select v-model.number="f.score">
              <option value="0">Tümü</option>
              <option v-for="s in [9, 8, 7]" :key="s" :value="s">{{ ratingText(s) }} {{ s }}+</option>
            </select></label
          >
          <label
            ><UiLabel text="Tesis sınıfı" /><select v-model.number="f.stars">
              <option value="0">Tümü</option>
              <option v-for="s in [5, 4, 3]" :key="s" :value="s">{{ s }} yıldız ve üzeri</option>
            </select></label
          >
          <hr />
          <b>Olanaklar</b>
          <label class="check" v-for="a in store.facilities" :key="a"
            ><input type="checkbox" v-model="f.amenities" :value="a" />{{ a }}</label
          ><UiButton class="mobile" @click="ui.close">Sonuçları gör</UiButton>
        </aside>
        <section class="stack">
          <h1>{{ data?.title }} · {{ data?.total || 0 }} tesis bulundu</h1>
          <div class="between">
            <select v-model="f.sort" aria-label="Sıralama" class="sort">
              <option value="">En iyi seçimlerimiz</option>
              <option value="low">En düşük fiyat</option>
              <option value="high">En yüksek fiyat</option>
              <option value="score">En yüksek puan</option>
              <option value="near">Merkeze uzaklık</option></select
            ><UiButton class="mobile" kind="outline" @click="ui.panel = 'filters'"
              ><UiIcon name="SlidersHorizontal" />Filtrele</UiButton
            >
          </div>
          <DataState :status="status" :empty="!data?.items.length" @retry="refresh()"
            ><template #empty
              ><EmptyBox title="Bu aramada tesis bulunamadı" to="/ara" action="Tüm tesisler"
                ><UiButton kind="plain" @click="clear">Filtreleri kaldır</UiButton></EmptyBox
              ></template
            >
            <HotelCard v-for="p in data?.items" :key="p.id" :p="p" wide /><PagerBar
              v-if="data"
              :page="data.page"
              :pages="data.pages"
              @change="page"
          /></DataState>
        </section>
      </div>
    </div>
  </div>
</template>
