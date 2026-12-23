import type { UserData, Product } from '~/types'
import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'
export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig().public,
    mode = config.authMode,
    demo = mode === 'demo',
    emulator = mode === 'emulator'
  const user = useAuthStore(),
    cart = useCartStore(),
    favorites = useFavoritesStore(),
    ui = useUiStore()
  const keys = ['users', 'orders', 'addresses', 'carts', 'favorites', 'reviews'] as const
  let auth: Auth, db: Firestore
  let fb: typeof import('firebase/auth'), fs: typeof import('firebase/firestore')
  const local = (id: string) => 'konak-v1:' + id
  let writing = Promise.resolve()
  function data(): UserData {
    return {
      users: user.profile,
      orders: user.orders,
      addresses: user.addresses,
      carts: cart.items,
      favorites: favorites.items,
      reviews: user.reviews
    }
  }
  async function save(id: string, value: UserData) {
    if (demo) {
      localStorage.setItem(local(id), JSON.stringify(value))
      return
    }
    const batch = fs.writeBatch(db)
    for (const key of keys) batch.set(fs.doc(db, key, id), { value: value[key] })
    await batch.commit()
  }
  let loading = false
  function apply(id: string, v: UserData) {
    loading = true
    user.uid = id
    user.profile = v.users
    user.addresses = v.addresses
    user.reviews = v.reviews
    user.orders = v.orders
    cart.clear()
    cart.items = v.carts
    favorites.items = v.favorites
    loading = false
  }
  async function restore(id: string, email: string, name = '', create = false) {
    let v: UserData | undefined
    if (demo) v = JSON.parse(localStorage.getItem(local(id)) || 'null')
    else {
      const docs = await Promise.all(keys.map((k) => fs.getDoc(fs.doc(db, k, id))))
      if (docs[0]?.exists())
        v = Object.fromEntries(
          keys.map((k, i) => [k, docs[i]?.data()?.value ?? []])
        ) as unknown as UserData
    }
    if (!v) {
      const hotel =
        email === testEmail && (demo || emulator)
          ? await $fetch<Product>(config.catalogUrl + '/products/1')
          : undefined
      v = sample(name || (hotel ? 'Deniz Yılmaz' : email.split('@')[0]!), email, hotel)
      await save(id, v)
    }
    if (create || !user.uid) {
      v.carts.push(...cart.items.filter((a) => !v.carts.some((i) => i.key === a.key)))
      v.favorites.push(...favorites.items.filter((a) => !v.favorites.some((i) => i.id === a.id)))
    }
    apply(id, v)
    if (demo) localStorage.setItem(local('active'), id)
    localStorage.removeItem(local('guest'))
    await save(id, v)
  }
  let ready = false
  let startupFailure: unknown
  function problem(code: string) {
    return Object.assign(new Error(code), { code })
  }
  function checkSession() {
    if (!demo && !ready) throw startupFailure || problem('konak/init')
  }
  async function setup() {
    if (!demo) {
      if (!emulator) {
        if (mode !== 'firebase') throw problem('konak/mode')
        if (!config.firebaseApiKey?.trim()) throw problem('konak/missing-api-key')
        if (!config.firebaseProjectId?.trim()) throw problem('konak/missing-project-id')
        if (!config.firebaseAppId?.trim()) throw problem('konak/missing-app-id')
        if (!config.firebaseAuthDomain?.trim()) throw problem('konak/missing-auth-domain')
      }
      const { initializeApp, getApps } = await import('firebase/app')
      fb = await import('firebase/auth')
      fs = await import('firebase/firestore')
      const app =
        getApps()[0] ||
        initializeApp(
          emulator
            ? { projectId: 'demo-konak', apiKey: 'demo-konak', authDomain: 'localhost' }
            : {
                projectId: config.firebaseProjectId,
                apiKey: config.firebaseApiKey,
                authDomain: config.firebaseAuthDomain,
                appId: config.firebaseAppId
              }
        )
      auth = fb.getAuth(app)
      db = fs.getFirestore(app)
      if (emulator) {
        fb.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
        fs.connectFirestoreEmulator(db, '127.0.0.1', 8080)
      }
      await auth.authStateReady()
      ready = true
      if (auth.currentUser) return restore(auth.currentUser.uid, auth.currentUser.email || '')
    } else {
      const id = localStorage.getItem(local('active'))
      if (id) return restore(id, id)
    }
    const guest = localStorage.getItem(local('guest'))
    if (guest) {
      const v = JSON.parse(guest) as Pick<UserData, 'carts' | 'favorites'>
      cart.items = v.carts
      favorites.items = v.favorites
    }
  }
  try {
    await setup()
  } catch (cause) {
    // İlk başlatma hatasını sakla. Profil yükleme hatası yeni girişe engel olmamalı.
    if (!ready && !demo) {
      startupFailure =
        cause && typeof cause === 'object' && 'code' in cause ? cause : problem('konak/init')
    }
    ui.toast('Oturum yüklenemedi. Bağlantıyı kontrol edin.')
  }
  function flush() {
    const id = user.uid
    const snapshot = JSON.parse(JSON.stringify(data())) as UserData
    if (!id) {
      localStorage.setItem(
        local('guest'),
        JSON.stringify({ carts: snapshot.carts, favorites: snapshot.favorites })
      )
      return Promise.resolve()
    }
    writing = writing.catch(() => {}).then(() => save(id, snapshot))
    return writing
  }
  watch(
    data,
    () => {
      if (!loading) flush().catch(() => ui.toast('Değişiklikler kaydedilemedi.'))
    },
    { deep: true, flush: 'post' }
  )
  async function login(email: string, password: string, name = '') {
    checkSession()
    email = email.trim().toLowerCase()
    if (demo) {
      const key = local('pass:' + email)
      if (email === testEmail) {
        if (name || password !== testPassword) throw Error('invalid')
      } else {
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email + password))
        const hash = Array.from(new Uint8Array(digest)).join('.')
        if (name) {
          if (localStorage.getItem(key)) throw Error('exists')
          localStorage.setItem(key, hash)
        } else if (localStorage.getItem(key) !== hash) throw Error('invalid')
      }
      await restore(email, email, name, true)
    } else {
      const result = await (name ? fb.createUserWithEmailAndPassword : fb.signInWithEmailAndPassword)(
        auth,
        email,
        password
      ).catch(async (err) => {
        if (emulator && !name && email === testEmail && password === testPassword)
          return fb.createUserWithEmailAndPassword(auth, email, password)
        throw err
      })
      try {
        await restore(result.user.uid, email, name, true)
      } catch (cause) {
        if (
          cause &&
          typeof cause === 'object' &&
          'code' in cause &&
          ['permission-denied', 'unavailable', 'not-found', 'failed-precondition'].includes(
            String(cause.code)
          )
        )
          throw cause
        throw problem('konak/profile')
      }
    }
  }
  async function logout() {
    await writing.catch(() => {})
    if (!demo) await fb.signOut(auth)
    localStorage.removeItem(local('active'))
    apply('', sample('', ''))
    ui.close()
    await navigateTo('/')
  }
  async function reset(email: string) {
    checkSession()
    if (!demo) await fb.sendPasswordResetEmail(auth, email)
  }
  return { provide: { session: { login, logout, reset, flush } } }
})
