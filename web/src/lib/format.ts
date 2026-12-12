import type { PackageCategory } from '@/lib/packages'

export const CATEGORY_LABELS: Record<PackageCategory, string> = {
  CULTURAL: 'Cultural',
  TREKKING: 'Trekking',
  FESTIVAL: 'Festival',
  PILGRIMAGE: 'Pilgrimage',
  ADVENTURE: 'Adventure',
  WELLNESS: 'Wellness',
}

export function formatDuration(days: number): string {
  return days === 1 ? '1 day' : `${days} days`
}

export function formatPrice(amount: string, currency: string): string {
  const value = Number(amount)
  if (Number.isNaN(value)) {
    return `${currency} ${amount}`
  }
  return `${currency} ${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
}

/** "Paro", "Paro and Thimphu", or "Paro, Thimphu and Punakha". An empty list reads as Bhutan. */
export function formatPlaces(places: readonly string[]): string {
  if (places.length === 0) return 'Bhutan'
  if (places.length === 1) return places[0]
  return `${places.slice(0, -1).join(', ')} and ${places[places.length - 1]}`
}
