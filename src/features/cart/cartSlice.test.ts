import type { MenuItem } from '../../common/types'
import { setupStore } from '../../app/store'
import reducer, { addItem, changeQty, clearCart, removeItem, selectSubtotal } from './cartSlice'

const pasta: MenuItem = { id: 2, name: 'pasta', price: 68 }
const pizza: MenuItem = { id: 3, name: 'pizza', price: 95 }

describe('cartSlice reducer', () => {
  it('starts with an empty cart', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({ lines: [] })
  })

  it('adds a new item with quantity 1', () => {
    const state = reducer({ lines: [] }, addItem(pasta))
    expect(state.lines).toEqual([{ itemId: 2, name: 'pasta', price: 68, qty: 1 }])
  })

  it('increases the quantity when the item is already in the cart', () => {
    let state = reducer({ lines: [] }, addItem(pasta))
    state = reducer(state, addItem(pasta))
    expect(state.lines).toHaveLength(1)
    expect(state.lines[0].qty).toBe(2)
  })

  it('does not change the previous state object', () => {
    const before = { lines: [] }
    reducer(before, addItem(pasta))
    expect(before.lines).toHaveLength(0)
  })

  it('removes the line when the quantity drops below 1', () => {
    let state = reducer({ lines: [] }, addItem(pasta))
    state = reducer(state, changeQty({ itemId: 2, qty: 0 }))
    expect(state.lines).toEqual([])
  })

  it('removes only the requested item', () => {
    let state = reducer({ lines: [] }, addItem(pasta))
    state = reducer(state, addItem(pizza))
    state = reducer(state, removeItem(2))
    expect(state.lines.map((l) => l.name)).toEqual(['pizza'])
  })

  it('clears the cart', () => {
    const state = reducer({ lines: [] }, addItem(pasta))
    expect(reducer(state, clearCart())).toEqual({ lines: [] })
  })
})

describe('selectSubtotal', () => {
  it('sums the lines of the store state', () => {
    const store = setupStore()
    store.dispatch(addItem(pasta))
    store.dispatch(addItem(pasta))
    store.dispatch(addItem(pizza))
    expect(selectSubtotal(store.getState())).toBe(231)
  })
})
