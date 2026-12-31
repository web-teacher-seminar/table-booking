import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReservationForm } from './ReservationForm'

const today = new Date(2027, 2, 1)

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('שם מלא'), 'Dana Levi')
  await user.type(screen.getByLabelText('טלפון'), '050-1234567')
  await user.type(screen.getByLabelText('תאריך'), '2027-03-05')
  await user.type(screen.getByLabelText('שעה'), '19:00')
}

describe('ReservationForm', () => {
  it('shows all the fields and the submit button', () => {
    render(<ReservationForm onSubmit={vi.fn()} today={today} />)

    expect(screen.getByLabelText('שם מלא')).toBeInTheDocument()
    expect(screen.getByLabelText('טלפון')).toBeInTheDocument()
    expect(screen.getByLabelText('מספר סועדים')).toHaveValue(2)
    expect(screen.getByRole('button', { name: 'שליחת הזמנה' })).toBeInTheDocument()
  })

  it('shows errors and does not submit an empty form', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<ReservationForm onSubmit={onSubmit} today={today} />)

    await user.click(screen.getByRole('button', { name: 'שליחת הזמנה' }))

    expect(screen.getByText('נא להזין שם (לפחות 2 תווים)')).toBeInTheDocument()
    expect(screen.getByText('מספר טלפון לא תקין')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits the typed details when the form is valid', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<ReservationForm onSubmit={onSubmit} today={today} />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'שליחת הזמנה' }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Dana Levi',
      phone: '050-1234567',
      guests: 2,
      date: '2027-03-05',
      time: '19:00',
    })
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('marks an invalid field and clears the error after a fix', async () => {
    const user = userEvent.setup()
    render(<ReservationForm onSubmit={vi.fn()} today={today} />)

    await user.click(screen.getByRole('button', { name: 'שליחת הזמנה' }))
    expect(screen.getByLabelText('טלפון')).toHaveAttribute('aria-invalid', 'true')

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'שליחת הזמנה' }))
    expect(screen.getByLabelText('טלפון')).not.toHaveAttribute('aria-invalid')
  })
})
