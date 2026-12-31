import { useState } from 'react'
import type { ChangeEvent, SyntheticEvent } from 'react'
import type { ReservationErrors, ReservationInput } from '../../common/types'
import { validateReservation } from './validation'

interface ReservationFormProps {
  onSubmit: (reservation: ReservationInput) => void
  today?: Date
}

const FIELDS = [
  { name: 'name', label: 'שם מלא', type: 'text' },
  { name: 'phone', label: 'טלפון', type: 'tel' },
  { name: 'guests', label: 'מספר סועדים', type: 'number' },
  { name: 'date', label: 'תאריך', type: 'date' },
  { name: 'time', label: 'שעה', type: 'time' },
] as const

const EMPTY = { name: '', phone: '', guests: '2', date: '', time: '' }

export function ReservationForm({ onSubmit, today }: ReservationFormProps) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState<ReservationErrors>({})

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()
    const input: ReservationInput = { ...values, guests: Number(values.guests) }
    const found = validateReservation(input, today)
    setErrors(found)
    if (Object.keys(found).length === 0) onSubmit(input)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {FIELDS.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            value={values[field.name]}
            onChange={handleChange}
            aria-invalid={errors[field.name] ? true : undefined}
          />
          {errors[field.name] && (
            <p className="error" role="alert">
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}
      <button type="submit">שליחת הזמנה</button>
    </form>
  )
}
