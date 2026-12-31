import { useGetSlotsQuery } from './slotsApi'

interface AvailableTimesProps {
  date: string
  onPick: (time: string) => void
}

export function AvailableTimes({ date, onPick }: AvailableTimesProps) {
  const { data: slots, isLoading, isError } = useGetSlotsQuery(date)

  if (isLoading) return <p>טוען שעות פנויות...</p>
  if (isError) return <p role="alert">לא הצלחנו לטעון שעות פנויות</p>
  if (!slots || slots.length === 0) return <p>אין שעות פנויות בתאריך הזה</p>

  return (
    <ul className="slots">
      {slots.map((time) => (
        <li key={time}>
          <button type="button" onClick={() => onPick(time)}>
            {time}
          </button>
        </li>
      ))}
    </ul>
  )
}
