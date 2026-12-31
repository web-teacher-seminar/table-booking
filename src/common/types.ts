export interface MenuItem {
  id: number
  name: string
  price: number
}

export interface CartLine {
  itemId: number
  name: string
  price: number
  qty: number
}

export interface ReservationInput {
  name: string
  phone: string
  guests: number
  date: string
  time: string
}

export type ReservationErrors = Partial<Record<keyof ReservationInput, string>>
