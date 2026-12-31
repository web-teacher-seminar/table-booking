import type { ReservationInput } from '../../common/types'
import { validateReservation } from './validation'

const today = new Date(2027, 2, 1)

const valid: ReservationInput = {
  name: 'Dana Levi',
  phone: '050-1234567',
  guests: 4,
  date: '2027-03-05',
  time: '19:00',
}

describe('validateReservation', () => {
  it('returns no errors for a valid reservation', () => {
    expect(validateReservation(valid, today)).toEqual({})
  })

  it('requires a name of at least 2 characters', () => {
    const errors = validateReservation({ ...valid, name: ' a ' }, today)
    expect(errors.name).toBe('נא להזין שם (לפחות 2 תווים)')
  })

  it.each(['050-1234567', '0501234567', '03-1234567'])('accepts the phone %s', (phone) => {
    expect(validateReservation({ ...valid, phone }, today).phone).toBeUndefined()
  })

  it.each(['12345', '050-12345', 'abc', ''])('rejects the phone "%s"', (phone) => {
    expect(validateReservation({ ...valid, phone }, today).phone).toBe('מספר טלפון לא תקין')
  })

  it.each([0, 13, 2.5])('rejects %s guests', (guests) => {
    expect(validateReservation({ ...valid, guests }, today).guests).toBeDefined()
  })

  it('rejects a date in the past but accepts today', () => {
    expect(validateReservation({ ...valid, date: '2027-02-28' }, today).date).toBe('התאריך כבר עבר')
    expect(validateReservation({ ...valid, date: '2027-03-01' }, today).date).toBeUndefined()
  })

  it('accepts only opening hours', () => {
    expect(validateReservation({ ...valid, time: '11:59' }, today).time).toBeDefined()
    expect(validateReservation({ ...valid, time: '12:00' }, today).time).toBeUndefined()
    expect(validateReservation({ ...valid, time: '22:01' }, today).time).toBeDefined()
  })

  it('reports all the problems together', () => {
    const errors = validateReservation({ ...valid, name: '', phone: '', time: '' }, today)
    expect(Object.keys(errors).sort()).toEqual(['name', 'phone', 'time'])
  })
})
