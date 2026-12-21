import type { Ref } from 'vue'
export function useDebounce<T>(value: Ref<T>, ms = 250) {
  const result = shallowRef(value.value)
  watch(value, (v, _, clean) => {
    const timer = setTimeout(() => (result.value = v), ms)
    clean(() => clearTimeout(timer))
  })
  return result
}
