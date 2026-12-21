<script setup lang="ts">
const ui = useUiStore(),
  cart = useCartStore(),
  user = useAuthStore(),
  money = useMoney(),
  p = computed(() => ui.preview)
const dialog = ref<HTMLDialogElement>()
const route = useRoute()
watch(
  () => route.fullPath,
  () => ui.close()
)
function step(n: number) {
  const len = p.value?.images.length || 1
  ui.index = (ui.index + n + len) % len
}
watch(
  () => ui.panel,
  async (panel) => {
    await nextTick()
    if (!panel || panel === 'filters') dialog.value?.close()
    else if (!dialog.value?.open) dialog.value?.showModal()
  }
)
function currency(c: string) {
  ui.currency = c
  ui.close()
}
</script>
<template>
  <div>
    <dialog
      ref="dialog"
      :class="{
        drawer: ['mobile', 'account', 'cart'].includes(ui.panel),
        gallery: ui.panel === 'gallery'
      }"
      @cancel="ui.close"
      @click.self="ui.close"
      @keydown.left="step(-1)"
      @keydown.right="step(1)"
    >
      <div class="dialogBody stack">
        <button class="round close" aria-label="Kapat" @click="ui.close"><UiIcon name="X" /></button>
        <AuthForm v-if="ui.panel === 'login'" mode="login" modal /><AddressForm
          v-if="ui.panel === 'address'"
        />
        <template v-if="ui.panel === 'cart'"
          ><h2>Sepetim</h2>
          <CartList editable /><PriceSummary v-if="cart.items.length"
            ><NuxtLink class="btn primary" to="/sepet" @click="ui.close"
              >Sepete git</NuxtLink
            ></PriceSummary
          ></template
        >
        <template v-if="ui.panel === 'account' || ui.panel === 'mobile'"
          ><h2>Menü</h2>
          <AccountNav v-if="user.logged" /><NuxtLink v-else to="/giris">Giriş yap</NuxtLink
          ><NuxtLink v-for="[, l, url] in links" :key="url" :to="url">{{ l }}</NuxtLink
          ><NuxtLink to="/tesis-ekle">Tesisinizi kaydedin</NuxtLink
          ><NuxtLink to="/yardim">Yardım</NuxtLink
          ><UiButton kind="outline" @click="ui.panel = 'currency'">{{ ui.currency }}</UiButton></template
        >
        <template v-if="ui.panel === 'currency'"
          ><h2>Para birimini seçin</h2>
          <small>Fiyatlar sabit örnek kurlarla gösterilir.</small
          ><UiButton
            kind="outline"
            v-for="c in ['TRY', 'USD', 'EUR', 'GBP']"
            :key="c"
            @click="currency(c)"
            >{{ c }} {{ ui.currency === c ? '✓' : '' }}</UiButton
          ></template
        >
        <template v-if="ui.panel === 'language'"
          ><h2>Dil</h2>
          <UiButton kind="outline" @click="ui.close">🇹🇷 Türkçe ✓</UiButton
          ><small>Bu eğitim sürümü Türkçe olarak hazırlanmıştır.</small></template
        >
        <template v-if="p && (ui.panel === 'preview' || ui.panel === 'gallery')"
          ><h2>{{ p.name }}</h2>
          <UiPhoto class="large" :id="p.images[ui.index]!" :alt="p.name" />
          <div class="between">
            <UiButton kind="outline" aria-label="Önceki fotoğraf" @click="step(-1)"
              ><UiIcon name="ChevronLeft" /></UiButton
            >{{ ui.index + 1 }} / {{ p.images.length
            }}<UiButton kind="outline" aria-label="Sonraki fotoğraf" @click="step(1)"
              ><UiIcon name="ChevronRight"
            /></UiButton>
          </div>
          <RatingLine :score="p.score" :count="p.count" />
          <p>{{ p.city.name }} · {{ money(p.price) }} / gece</p>
          <NuxtLink v-if="ui.panel === 'preview'" class="btn primary" :to="'/otel/' + p.id"
            >Tesisi incele</NuxtLink
          ></template
        >
      </div>
    </dialog>
    <div class="toast" v-if="ui.message" role="status">{{ ui.message }}</div>
  </div>
</template>
