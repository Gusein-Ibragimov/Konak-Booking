export function useValidation() {
  const errors = ref<Record<string, string>>({})
  function validate(fields: Record<string, string>) {
    const e: Record<string, string> = {}
    for (const [key, raw] of Object.entries(fields)) {
      const v = raw.trim()
      if (!v) e[key] = 'Bu alan zorunlu.'
      else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        e[key] = 'Geçerli bir e-posta girin.'
      else if (key === 'password' && v.length < 6) e[key] = 'En az 6 karakter girin.'
      else if (key === 'phone' && !/^\+?\d{10,15}$/.test(v.replaceAll(' ', '')))
        e[key] = '10–15 haneli telefon girin.'
      else if (key === 'line' && v.length < 8) e[key] = 'Açık adres yazın.'
      else if (v.length < 2) e[key] = 'En az iki karakter girin.'
    }
    errors.value = e
    return !Object.keys(e).length
  }
  return { errors, validate }
}
