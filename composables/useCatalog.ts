import type { Home, Query } from '~/types'
export function useCatalog() {
  const baseURL = useRuntimeConfig().public.catalogUrl
  const store = useCatalogStore()
  const get = <T>(path: string, query?: Query) => $fetch<T>(path, { baseURL, query })
  async function load() {
    if (!store.home) {
      const [home, facilities] = await Promise.all([get<Home>('/home'), get<string[]>('/facilities')])
      store.home = home
      store.facilities = facilities
    }
    return store.home
  }
  return { store, get, load }
}
