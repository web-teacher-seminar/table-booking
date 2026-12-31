import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Provider } from 'react-redux'
import { setupStore } from '../app/store'
import type { RootState } from '../app/store'

export function renderWithProviders(ui: ReactElement, preloadedState?: Partial<RootState>) {
  const store = setupStore(preloadedState)
  return { store, ...render(<Provider store={store}>{ui}</Provider>) }
}
