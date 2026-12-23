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
function describeFailure(cause: unknown) {
  if (cause instanceof Error && cause.message === 'exists')
    return 'Bu e-posta ile yerel bir hesap var. Giriş yap seçeneğini kullanın.'
  if (cause instanceof Error && cause.message === 'invalid')
    return props.mode === 'signup'
      ? 'Bu adres demo hesabına ait. Giriş yap seçeneğini kullanın.'
      : 'E-posta veya şifre hatalı.'
  const rawCode =
    typeof cause === 'object' && cause !== null && 'code' in cause && typeof cause.code === 'string'
      ? cause.code
      : ''
  // Sunucunun serbest metnini ve istek ayrıntılarını ekrana yazma.
  const code = /api.key.not.valid|api.key.invalid|api.key.expired/i.test(rawCode)
    ? 'auth/invalid-api-key'
    : /refer+er|http.referrer.blocked/i.test(rawCode)
      ? 'konak/referrer-blocked'
      : /blocked|service.disabled|access.not.configured|has.not.been.used/i.test(rawCode)
        ? 'konak/api-blocked'
        : rawCode
  const messages: Record<string, string> = {
    'konak/mode': 'NUXT_PUBLIC_AUTH_MODE değerini kontrol edin.',
    'konak/missing-api-key': 'NUXT_PUBLIC_FIREBASE_API_KEY eksik.',
    'konak/missing-app-id': 'NUXT_PUBLIC_FIREBASE_APP_ID eksik.',
    'konak/missing-project-id': 'NUXT_PUBLIC_FIREBASE_PROJECT_ID eksik.',
    'konak/missing-auth-domain': 'NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN eksik.',
    'konak/init': 'Firebase başlatılamadı. Web uygulaması ayarlarını ve bağlantıyı kontrol edin.',
    'konak/referrer-blocked':
      'Bu site için API anahtarı erişimi reddedildi. İzin verilen web sitelerini kontrol edin.',
    'konak/api-blocked':
      'Firebase Authentication API erişimini ve anahtar kısıtlamalarını kontrol edin.',
    'konak/profile': 'Kimlik doğrulandı. Profil yüklenemedi. Yeniden kayıt olmayın.',
    'auth/unauthorized-domain': 'Alan adı için izin verilmedi.',
    'auth/app-not-authorized': 'Bu uygulama için erişim izni yok.',
    'auth/email-already-in-use': 'Bu e-posta ile bir hesap var. Giriş yap seçeneğini kullanın.',
    'auth/invalid-email': 'E-posta adresini kontrol edin.',
    'auth/invalid-credential': 'E-posta veya şifre hatalı.',
    'auth/wrong-password': 'E-posta veya şifre hatalı.',
    'auth/user-not-found': 'E-posta veya şifre hatalı.',
    'auth/weak-password': 'Daha güçlü bir şifre seçin.',
    'auth/password-does-not-meet-requirements': 'Şifre, güvenlik koşullarını karşılamıyor.',
    'auth/operation-not-allowed':
      'Firebase Authentication ayarlarında Email/Password yöntemini kontrol edin.',
    'auth/configuration-not-found': 'Firebase Authentication yapılandırmasını kontrol edin.',
    'auth/invalid-api-key': 'Firebase web uygulaması ayarlarını kontrol edin.',
    'auth/network-request-failed': 'Firebase bağlantısı kurulamadı. İnternet bağlantısını kontrol edin.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı. Bir süre sonra tekrar deneyin.',
    'permission-denied': 'Profil erişimi reddedildi. Firestore kurallarını kontrol edin.',
    unavailable: 'Firestore bağlantısı kurulamadı. Bağlantıyı ve veritabanını kontrol edin.',
    'not-found': 'Firestore kaynağı bulunamadı. Projeyi ve veritabanını kontrol edin.',
    'failed-precondition': 'Firestore yapılandırmasını kontrol edin.'
  }
  const message = Object.hasOwn(messages, code) ? messages[code] : 'İşlem tamamlanamadı.'
  const hint =
    props.mode === 'signup' &&
    ['permission-denied', 'unavailable', 'not-found', 'failed-precondition'].includes(code)
      ? ' Hesabınız oluşturulmuş olabilir. Tekrar kayıt olmadan önce giriş yapmayı deneyin.'
      : ''
  // Yalnızca hata kodunu göster. İstek içeriğini veya kimlik bilgilerini yazdırma.
  const safeCode =
    Object.hasOwn(messages, code) || /^auth\/[a-z][a-z-]{1,64}$/.test(code)
      ? code
      : config.public.authMode === 'firebase'
        ? code.startsWith('auth/')
          ? 'konak/auth-response'
          : cause instanceof TypeError
            ? 'konak/client-type'
            : 'konak/client'
        : 'session-unknown'
  return message + hint + ' (' + safeCode + ')'
}
async function submit() {
  if (busy.value) return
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
    await session.login(email.value, password.value, props.mode === 'signup' ? name.value.trim() : '')
    ui.close()
    ui.toast('Hoş geldiniz!')
    const next = String(route.query.next || '')
    if (!props.modal) await navigateTo(/^\/(hesap|odeme|sepet|onay)(\/|$)/.test(next) ? next : '/hesap')
  } catch (cause) {
    error.value = describeFailure(cause)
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
