export default defineNuxtRouteMiddleware((to) => {
  const c = useCartStore()
  if (!c.items.length) return navigateTo('/sepet')
  if (to.path !== '/odeme/adres' && !c.address) return navigateTo('/odeme/adres')
})
