import type { Product } from '~/types'
export function useSave() {
  const favorites = useFavoritesStore(),
    ui = useUiStore()
  function toggle(p: Product) {
    favorites.toggle(p)
    ui.toast(favorites.has(p.id) ? 'Kaydedilenlere eklendi' : 'Listenizden çıkarıldı')
  }
  return { toggle, has: favorites.has }
}
