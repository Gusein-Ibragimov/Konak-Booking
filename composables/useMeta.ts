import type { MaybeRefOrGetter } from 'vue'
export function useMeta(
  name: MaybeRefOrGetter<string>,
  description = 'Otelleri, daireleri ve tatil evlerini karşılaştırın. Konak ile seyahatinizi planlayın.'
) {
  const title = computed(() => toValue(name) + ' | Konak.com')
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogImage: '/img/0.jpg'
  })
}
