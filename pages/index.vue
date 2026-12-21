<script setup lang="ts">
useMeta('Otel, daire ve tatil evi rezervasyonu')
const { load, store } = useCatalog()
const { data, status, refresh } = await useAsyncData('home', load)
</script>
<template>
  <div>
    <section class="blue hero">
      <div class="wrap">
        <h1>Bir sonraki konaklamanızı bulun</h1>
        <p>Otellerde, tatil evlerinde ve daha birçok tesiste fırsatları keşfedin</p>
        <SearchBar />
      </div>
    </section>
    <div class="wrap home">
      <UiCheck v-model="store.trip.flights">Uçak bileti de arıyorum</UiCheck
      ><DataState :status="status" :empty="!data?.types.length" @retry="refresh()"
        ><template v-if="data">
          <section>
            <UiTitle>Fırsatlar</UiTitle>
            <p class="sub">Sizin için seçtiğimiz promosyonlar ve özel teklifler</p>
            <OfferBand :offer="data.campaigns[0]!" />
          </section>
          <TypeRail :types="data.types" />
          <section>
            <UiTitle>Popüler seyahat noktaları</UiTitle>
            <p class="sub">Gezginlerin favori şehirlerini keşfedin</p>
            <div class="cities">
              <NuxtLink v-for="c in data.cities.slice(0, 5)" :key="c.slug" :to="'/sehir/' + c.slug"
                ><UiPhoto :id="c.image" :alt="c.name" /><strong
                  >{{ c.name }} {{ c.flag }}</strong
                ></NuxtLink
              >
            </div>
          </section>
          <section>
            <UiTitle>Gezginlerin sevdiği tesisler</UiTitle>
            <div class="grid">
              <HotelCard v-for="p in data.featured.slice(0, 4)" :key="p.id" :p="p" />
            </div>
          </section>
          <section class="box">
            <UiTitle>En sevdiğiniz otel zincirleri</UiTitle>
            <div class="row wrapline">
              <NuxtLink
                v-for="b in data.brands"
                :key="b.slug"
                class="btn outline"
                :to="'/marka/' + b.slug"
                >{{ b.name }}</NuxtLink
              >
            </div>
          </section>
        </template></DataState
      >
    </div>
  </div>
</template>
