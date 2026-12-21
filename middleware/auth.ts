export default defineNuxtRouteMiddleware((to) => {
  if (!useAuthStore().logged) return navigateTo({ path: '/giris', query: { next: to.fullPath } })
})
