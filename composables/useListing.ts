import type { Product, Result, Query } from '~/types'
export async function useListing(group: 'type' | 'brand' | 'city' | 'deal' | 'search') {
  const route = useRoute(),
    { get, load, store } = useCatalog()
  const slug = String(route.params.slug || '')

  const scope: Query = group === 'search' ? {} : { [group]: slug }
  const filters = reactive({
    sort: '',
    max: 7500,
    score: 0,
    stars: 0,
    amenities: [] as string[],
    page: 1
  })
  const query = computed(() => ({
    ...scope,
    ...filters,
    amenities: filters.amenities.join('|'),
    q: group === 'search' ? String(route.query.q || '') : ''
  }))
  const request = useDebounce(query, 160)
  watch(
    () => [filters.max, filters.score, filters.stars, filters.sort, filters.amenities, route.query],
    () => (filters.page = 1),
    { deep: true }
  )
  watch(
    () => route.query,
    (q) => {
      if (group === 'search') Object.assign(store.trip, readTrip(q as Query))
    },
    { immediate: true }
  )
  const state = await useAsyncData(
    'list-' + group + slug,
    async () => {
      const home = await load()
      const section = {
        type: home.types,
        brand: home.brands,
        city: home.cities,
        deal: home.campaigns,
        search: []
      }[group]
      const entry = section.find((x) => x.slug === slug)
      if (group !== 'search' && !entry) return { title: '', items: [], total: 0, pages: 0, page: 1 }
      const title = entry?.name || query.value.q || 'Tüm tesisler'
      const results = await get<Result<Product>>('/products', query.value)
      return { ...results, title }
    },
    { watch: [request] }
  )
  if (state.data.value?.title === '') throw createError({ statusCode: 404, fatal: true })
  function clear() {
    Object.assign(filters, { max: 7500, score: 0, stars: 0, amenities: [], sort: '', page: 1 })
  }
  return { ...state, filters, clear }
}
