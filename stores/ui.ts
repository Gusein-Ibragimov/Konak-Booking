import { defineStore } from 'pinia'
import type { Panel, Product, Address } from '~/types'
export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel>(''),
    message = ref(''),
    currency = ref('TRY'),
    preview = ref<Product>(),
    address = ref<Address>(),
    index = ref(0)
  let timer: ReturnType<typeof setTimeout>
  function toast(text: string) {
    message.value = text
    clearTimeout(timer)
    timer = setTimeout(() => (message.value = ''), 3700)
  }
  function close() {
    panel.value = ''
  }
  function show(p: Product, mode: 'preview' | 'gallery' = 'preview', i = 0) {
    preview.value = p
    index.value = i
    panel.value = mode
  }
  function edit(a?: Address) {
    address.value = a
    panel.value = 'address'
  }
  return { panel, message, currency, preview, address, index, toast, close, show, edit }
})
