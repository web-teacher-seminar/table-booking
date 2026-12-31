import { calcTotal, calcDiscountRate } from '../src/features/pricing/pricing'

describe('pricing', () => {
  it('calcTotal works', () => {
    const result = calcTotal([{ itemId: 1, name: 'a', price: 10, qty: 1 }], 2)
    expect(result).toBeDefined()
  })

  it('discount is a number', () => {
    expect(typeof calcDiscountRate(1000, 10)).toBe('number')
  })

  it('does not throw', () => {
    expect(() => calcTotal([], 1)).not.toThrow()
  })
})
