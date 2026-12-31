import { formatPrice } from './pricing'

describe('formatPrice', () => {
  it('shows two decimals and the shekel sign', () => {
    expect(formatPrice(42)).toBe('42.00 ₪')
  })
})
