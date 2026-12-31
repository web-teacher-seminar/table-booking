import { useState } from 'react'
import { useAppDispatch, useAppSelector } from './app/hooks'
import type { MenuItem, ReservationInput } from './common/types'
import { addItem, removeItem, selectLines } from './features/cart/cartSlice'
import { calcDiscountRate, calcSubtotal, calcTotal, formatPrice } from './features/pricing/pricing'
import { ReservationForm } from './features/reservation/ReservationForm'
import { AvailableTimes } from './features/slots/AvailableTimes'

const MENU: MenuItem[] = [
  { id: 1, name: 'סלט ירקות', price: 42 },
  { id: 2, name: 'פסטה ברוטב עגבניות', price: 68 },
  { id: 3, name: 'פיצה משפחתית', price: 95 },
  { id: 4, name: 'קינוח שוקולד', price: 38 },
]

export default function App() {
  const dispatch = useAppDispatch()
  const lines = useAppSelector(selectLines)
  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState('')
  const [confirmed, setConfirmed] = useState<ReservationInput | null>(null)

  const subtotal = calcSubtotal(lines)
  const rate = calcDiscountRate(subtotal, guests)

  return (
    <main>
      <h1>הזמנת שולחן</h1>

      <section>
        <h2>תפריט מוזמן מראש</h2>
        <ul>
          {MENU.map((item) => (
            <li key={item.id}>
              <span>
                {item.name} - {formatPrice(item.price)}
              </span>
              <button type="button" onClick={() => dispatch(addItem(item))}>
                הוספה
              </button>
            </li>
          ))}
        </ul>
        {lines.length > 0 && (
          <>
            <h2>ההזמנה שלך</h2>
            <ul>
              {lines.map((line) => (
                <li key={line.itemId}>
                  <span>
                    {line.name} x {line.qty}
                  </span>
                  <button type="button" onClick={() => dispatch(removeItem(line.itemId))}>
                    הסרה
                  </button>
                </li>
              ))}
            </ul>
            <label htmlFor="guests-count">מספר סועדים (להנחה)</label>
            <input
              id="guests-count"
              type="number"
              min={1}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            />
            <p>
              סה"כ: {formatPrice(calcTotal(lines, guests))}
              {rate > 0 && ` (הנחה של ${rate * 100}%)`}
            </p>
          </>
        )}
      </section>

      <section>
        <h2>שעות פנויות</h2>
        <label htmlFor="slots-date">תאריך</label>
        <input id="slots-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        {date && <AvailableTimes date={date} onPick={(time) => alert(time)} />}
      </section>

      <section>
        <h2>פרטי ההזמנה</h2>
        {confirmed ? (
          <p className="ok">
            ההזמנה התקבלה: {confirmed.name}, {confirmed.guests} סועדים, {confirmed.date} בשעה{' '}
            {confirmed.time}
          </p>
        ) : (
          <ReservationForm onSubmit={setConfirmed} />
        )}
      </section>
    </main>
  )
}
