import type { CartLine } from '../src/common/types'
import { calcDiscountRate, calcTotal } from '../src/features/pricing/pricing'

const line: CartLine = { itemId: 1, name: 'pasta', price: 100, qty: 5 }

describe('pricing (reviewed tests)', () => {
  it('gives the group discount of 10% from 8 guests', () => {
    expect(calcDiscountRate(100, 8)).toBe(0.1)
    expect(calcTotal([line], 8)).toBe(450)
  })

  it('gives 5% from a subtotal of 500 for small groups', () => {
    expect(calcTotal([line], 2)).toBe(475)
  })

  it('gives no discount below the thresholds', () => {
    expect(calcTotal([{ ...line, qty: 1 }], 2)).toBe(100)
  })
})
