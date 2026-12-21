export function useMoney() {
  const ui = useUiStore()
  const rates: Record<string, number> = { TRY: 1, EUR: 50, USD: 44, GBP: 58 }
  return (n: number) =>
    new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: ui.currency,
      maximumFractionDigits: 0
    }).format(n / (rates[ui.currency] || 1))
}
