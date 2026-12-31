import type { CartLine } from '../../common/types'

export function formatPrice(amount: number): string {
  return `${amount.toFixed(2)} ₪`
}

export function calcSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => {
    if (line.qty < 1) {
      throw new RangeError('qty must be at least 1')
    }
    return sum + line.price * line.qty
  }, 0)
}

export function calcDiscountRate(subtotal: number, guests: number): number {
  if (guests >= 8) return 0.1
  if (subtotal >= 500) return 0.05
  return 0
}

export function calcTotal(lines: CartLine[], guests: number): number {
  const subtotal = calcSubtotal(lines)
  const rate = calcDiscountRate(subtotal, guests)
  return Math.round(subtotal * (1 - rate) * 100) / 100
}
