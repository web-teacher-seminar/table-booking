import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { CartLine, MenuItem } from '../../common/types'
import type { RootState } from '../../app/store'
import { calcSubtotal } from '../pricing/pricing'

interface CartState {
  lines: CartLine[]
}

const initialState: CartState = { lines: [] }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<MenuItem>) {
      const item = action.payload
      const line = state.lines.find((l) => l.itemId === item.id)
      if (line) {
        line.qty += 1
      } else {
        state.lines.push({ itemId: item.id, name: item.name, price: item.price, qty: 1 })
      }
    },
    changeQty(state, action: PayloadAction<{ itemId: number; qty: number }>) {
      const { itemId, qty } = action.payload
      if (qty < 1) {
        state.lines = state.lines.filter((l) => l.itemId !== itemId)
        return
      }
      const line = state.lines.find((l) => l.itemId === itemId)
      if (line) line.qty = qty
    },
    removeItem(state, action: PayloadAction<number>) {
      state.lines = state.lines.filter((l) => l.itemId !== action.payload)
    },
    clearCart() {
      return initialState
    },
  },
})

export const { addItem, changeQty, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer

export const selectLines = (state: RootState) => state.cart.lines
export const selectSubtotal = (state: RootState) => calcSubtotal(state.cart.lines)
