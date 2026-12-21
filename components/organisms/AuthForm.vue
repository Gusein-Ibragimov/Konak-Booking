<script setup lang="ts">
const props = defineProps<{ mode: 'login' | 'signup' | 'reset'; modal?: boolean }>()
const session = useNuxtApp().$session,
  route = useRoute(),
  ui = useUiStore(),
  config = useRuntimeConfig()
const email = ref(''),
  password = ref(''),
  name = ref(''),
  busy = ref(false),
  error = ref(''),
  success = ref('')
const { errors, validate } = useValidation()
const title = { login: 'Giriş yap', signup: 'Hesap oluştur', reset: 'Şifrenizi sıfırlayın' }[props.mode]
async function submit() {
  error.value = ''
  success.value = ''
  if (
    !validate({
      email: email.value,
      ...(props.mode === 'signup' ? { name: name.value } : {}),
      ...(props.mode !== 'reset' ? { password: password.value } : {})
    })
  )
    return
  busy.value = true
  try {
    if (props.mode === 'reset') {
      await session.reset(email.value)
      success.value =
        config.public.authMode === 'demo'
          ? 'Demo modu. E-posta gönderilmedi.'
          : 'Sıfırlama bağlantısı istendi.'
      return
    }
    await session.login(email.value, password.value, name.value.trim())
    ui.close()
    ui.toast('Hoş geldiniz!')
    const next = String(route.query.next || '')
    if (!props.modal) await navigateTo(/^\/(hesap|odeme|sepet|onay)(\/|$)/.test(next) ? next : '/hesap')
  } catch {
    error.value =
      props.mode === 'signup'
        ? 'Kayıt yapılamadı. E-posta kullanımda olabilir.'
        : 'İşlem başarısız. Bilgileri ve bağlantıyı kontrol edin.'
  } finally {
    busy.value = false
  }
}
function demo() {
  email.value = testEmail
  password.value = testPassword
  submit()
}
</script>
<template>
  <form class="stack" @submit.prevent="submit" novalidate>
    <h1>{{ title }}</h1>
    <small>Eğitim projesi · Yalnızca test bilgileri kullanın.</small
    ><FormField
      v-if="mode === 'signup'"
      label="Ad soyad"
      v-model="name"
      :error="errors.name"
    /><FormField label="E-posta adresi" type="email" v-model="email" :error="errors.email" /><FormField
      v-if="mode !== 'reset'"
      label="Şifre"
      type="password"
      v-model="password"
      :error="errors.password"
    /><UiAlert v-if="error" error>{{ error }}</UiAlert
    ><UiAlert v-if="success">{{ success }}</UiAlert
    ><UiButton type="submit" :disabled="busy">{{ mode === 'reset' ? 'Bağlantı iste' : title }}</UiButton
    ><UiButton
      v-if="mode === 'login' && config.public.authMode !== 'firebase'"
      kind="outline"
      :disabled="busy"
      @click="demo"
      >Demo hesabıyla devam et</UiButton
    ><NuxtLink v-if="mode === 'login'" to="/sifre">Şifremi unuttum</NuxtLink
    ><NuxtLink
      :to="{ path: mode === 'login' ? '/kayit' : '/giris', query: { next: route.query.next } }"
      >{{ mode === 'login' ? 'Yeni hesap oluştur' : 'Giriş yap' }}</NuxtLink
    >
  </form>
</template>
