import type { ReservationErrors, ReservationInput } from '../../common/types'

const PHONE = /^0\d{1,2}-?\d{7}$/

function toIsoDate(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

export function validateReservation(
  input: ReservationInput,
  today: Date = new Date(),
): ReservationErrors {
  const errors: ReservationErrors = {}

  if (input.name.trim().length < 2) {
    errors.name = 'נא להזין שם (לפחות 2 תווים)'
  }
  if (!PHONE.test(input.phone)) {
    errors.phone = 'מספר טלפון לא תקין'
  }
  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 12) {
    errors.guests = 'מספר סועדים בין 1 ל-12'
  }
  if (!input.date) {
    errors.date = 'נא לבחור תאריך'
  } else if (input.date < toIsoDate(today)) {
    errors.date = 'התאריך כבר עבר'
  }
  if (!input.time) {
    errors.time = 'נא לבחור שעה'
  } else if (input.time < '12:00' || input.time > '22:00') {
    errors.time = 'שעות הפעילות: 12:00 עד 22:00'
  }

  return errors
}
