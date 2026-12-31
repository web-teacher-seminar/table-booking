import { combineReducers, configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import { slotsApi } from '../features/slots/slotsApi'

const rootReducer = combineReducers({
  cart: cartReducer,
  [slotsApi.reducerPath]: slotsApi.reducer,
})

export function setupStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(slotsApi.middleware),
  })
}

export const store = setupStore()

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']
