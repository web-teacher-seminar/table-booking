import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test/renderWithProviders'
import { AvailableTimes } from './AvailableTimes'

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('AvailableTimes', () => {
  it('shows a loading message and then the times', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(['12:00', '19:00'])))
    renderWithProviders(<AvailableTimes date="2027-03-05" onPick={vi.fn()} />)

    expect(screen.getByText('טוען שעות פנויות...')).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: '19:00' })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('asks the server for the chosen date', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(['12:00']))
    vi.stubGlobal('fetch', fetchMock)
    renderWithProviders(<AvailableTimes date="2027-03-05" onPick={vi.fn()} />)

    await screen.findByRole('button', { name: '12:00' })

    const request: Request = fetchMock.mock.calls[0][0]
    expect(request.url).toContain('date=2027-03-05')
  })

  it('calls onPick with the chosen time', async () => {
    const user = userEvent.setup()
    const onPick = vi.fn()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(['12:00', '19:00'])))
    renderWithProviders(<AvailableTimes date="2027-03-05" onPick={onPick} />)

    await user.click(await screen.findByRole('button', { name: '19:00' }))

    expect(onPick).toHaveBeenCalledWith('19:00')
  })

  it('shows a message when there are no times', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse([])))
    renderWithProviders(<AvailableTimes date="2027-03-05" onPick={vi.fn()} />)

    expect(await screen.findByText('אין שעות פנויות בתאריך הזה')).toBeInTheDocument()
  })

  it('shows an error when the server fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ message: 'boom' }, 500)))
    renderWithProviders(<AvailableTimes date="2027-03-05" onPick={vi.fn()} />)

    expect(await screen.findByRole('alert')).toHaveTextContent('לא הצלחנו לטעון שעות פנויות')
  })
})
