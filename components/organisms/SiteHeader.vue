<script setup lang="ts">
defineProps<{ simple?: boolean }>()
const user = useAuthStore(),
  ui = useUiStore(),
  cart = useCartStore(),
  route = useRoute()
</script>
<template>
  <header class="blue">
    <div class="wrap">
      <div class="between top">
        <UiLogo />
        <div class="row tools">
          <button class="desk" @click="ui.panel = 'currency'">{{ ui.currency }}</button>
          <button aria-label="Dil" class="desk" @click="ui.panel = 'language'">
            <span class="flag">🇹🇷</span>
          </button>
          <NuxtLink class="desk" aria-label="Yardım" to="/yardim"><UiIcon name="CircleHelp" /></NuxtLink>
          <NuxtLink class="desk" v-if="!simple" to="/tesis-ekle">Tesisinizi kaydedin</NuxtLink>
          <button aria-label="Sepeti aç" class="bag" @click="ui.panel = 'cart'">
            <UiIcon name="ShoppingBag" /><ClientOnly
              ><sup v-if="cart.items.length">{{ cart.items.length }}</sup></ClientOnly
            >
          </button>
          <ClientOnly
            ><button class="row" v-if="user.logged" @click="ui.panel = 'account'">
              <UiAvatar :name="user.profile.name" /><span class="desk">{{ user.profile.name }}</span>
            </button>
            <template v-else
              ><NuxtLink to="/kayit" class="btn white desk">Kaydol</NuxtLink
              ><UiButton v-if="!simple" kind="white" @click="ui.panel = 'login'"
                >Giriş yap</UiButton
              ></template
            >
            <template #fallback
              ><NuxtLink to="/kayit" class="btn white desk">Kaydol</NuxtLink
              ><NuxtLink v-if="!simple" class="btn white" to="/giris">Giriş yap</NuxtLink></template
            ></ClientOnly
          >
          <button class="mobile" aria-label="Menü" @click="ui.panel = 'mobile'">
            <UiIcon name="Menu" />
          </button>
        </div>
      </div>
      <nav class="tabs" v-if="!simple">
        <NuxtLink
          v-for="[icon, label, url] in links"
          :key="url"
          :to="url"
          :class="{ active: route.path === url || (url === '/' && !route.path.startsWith('/seyahat')) }"
          ><UiIcon :name="icon" />{{ label }}</NuxtLink
        >
      </nav>
    </div>
  </header>
</template>
