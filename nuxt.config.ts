const staticPages = ['hakkimizda', 'yardim', 'iletisim', 'gizlilik', 'iptal', 'kosullar']
const privatePages = ['sepet', 'odeme/**', 'hesap', 'hesap/**', 'giris', 'kayit', 'sifre', 'onay/**']
const serverPages = [
  '',
  'ara',
  'otel/**',
  'sehir/**',
  'tur/**',
  'marka/**',
  'firsatlar',
  'firsatlar/**',
  'seyahat/**',
  'tesis-ekle'
]
export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },
  telemetry: false,
  modules: ['@pinia/nuxt'],
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['@fontsource-variable/inter', '~/assets/main.css'],
  typescript: { strict: true },
  app: {
    head: { htmlAttrs: { lang: 'tr' }, link: [{ rel: 'icon', href: '/k.svg' }] },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  runtimeConfig: {
    public: {
      catalogUrl: 'http://localhost:3001',
      authMode: 'demo',
      firebaseApiKey: '',
      firebaseProjectId: '',
      firebaseAuthDomain: '',
      firebaseAppId: ''
    }
  },
  routeRules: {
    ...Object.fromEntries(serverPages.map((p) => ['/' + p, { ssr: true }])),
    ...Object.fromEntries(staticPages.map((p) => ['/' + p, { prerender: true }])),
    ...Object.fromEntries(privatePages.map((p) => ['/' + p, { ssr: false }]))
  },
  nitro: { prerender: { crawlLinks: false, routes: staticPages.map((p) => '/' + p) } },
  vite: { optimizeDeps: { include: ['firebase/auth', 'firebase/firestore'] } }
})
