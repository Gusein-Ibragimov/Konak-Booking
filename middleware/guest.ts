export default defineNuxtRouteMiddleware(() => {
  if (useAuthStore().logged) return navigateTo('/hesap')
})
