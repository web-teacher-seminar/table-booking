import type { CartLine } from '../../common/types'
import { calcDiscountRate, calcSubtotal, calcTotal, formatPrice } from './pricing'

const pasta: CartLine = { itemId: 2, name: 'pasta', price: 68, qty: 2 }
const pizza: CartLine = { itemId: 3, name: 'pizza', price: 95, qty: 1 }

describe('formatPrice', () => {
  it('shows two decimals and the shekel sign', () => {
    expect(formatPrice(42)).toBe('42.00 ₪')
  })

  it('rounds to two decimals', () => {
    expect(formatPrice(10.456)).toBe('10.46 ₪')
  })
})

describe('calcSubtotal', () => {
  it('returns 0 for an empty cart', () => {
    expect(calcSubtotal([])).toBe(0)
  })

  it('multiplies price by quantity and sums the lines', () => {
    expect(calcSubtotal([pasta, pizza])).toBe(231)
  })

  it('throws when a line has a quantity below 1', () => {
    const broken: CartLine = { ...pasta, qty: 0 }
    expect(() => calcSubtotal([broken])).toThrow('qty must be at least 1')
  })
})

describe('calcDiscountRate', () => {
  it.each([
    { subtotal: 100, guests: 2, rate: 0 },
    { subtotal: 499.99, guests: 2, rate: 0 },
    { subtotal: 500, guests: 2, rate: 0.05 },
    { subtotal: 100, guests: 8, rate: 0.1 },
    { subtotal: 600, guests: 8, rate: 0.1 },
  ])('subtotal $subtotal and $guests guests gives $rate', ({ subtotal, guests, rate }) => {
    expect(calcDiscountRate(subtotal, guests)).toBe(rate)
  })
})

describe('calcTotal', () => {
  it('returns the subtotal when there is no discount', () => {
    expect(calcTotal([pasta, pizza], 2)).toBe(231)
  })

  it('applies the group discount', () => {
    expect(calcTotal([pasta, pizza], 8)).toBe(207.9)
  })

  it('rounds the result to two decimals', () => {
    const line: CartLine = { itemId: 9, name: 'dessert', price: 33.33, qty: 3 }
    expect(calcTotal([line], 8)).toBeCloseTo(89.99, 2)
  })
})
