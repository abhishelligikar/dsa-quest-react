import { useProgress } from '../lib/progress'
import { todayKey } from '../lib/progress'

interface StreakCalendarProps {
  className?: string
}

export default function StreakCalendar({ className = '' }: StreakCalendarProps) {
  const { data } = useProgress()

  // Build a map of active dates from dailyByte history and striver solve dates
  // We approximate activity from dailyByte history entries
  const activeDates = new Set<string>()
  for (const entry of data.dailyByte.history) {
    const [date] = entry.split(':')
    if (date) activeDates.add(date)
  }

  // Generate the last 90 days
  const days: string[] = []
  for (let i = 89; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(todayKey(d))
  }

  // Activity level: 0 = none, 1 = low, 2 = medium, 3 = high
  const getLevel = (date: string): number => {
    if (!activeDates.has(date)) return 0
    // Count how many activities on this day (approximate from history)
    const count = data.dailyByte.history.filter((e) => e.startsWith(date + ':')).length
    return count >= 3 ? 3 : count >= 2 ? 2 : 1
  }

  const levelColors: Record<number, string> = {
    0: 'bg-grape-50',
    1: 'bg-mint-100',
    2: 'bg-mint-200',
    3: 'bg-mint-300',
  }

  return (
    <div className={className}>
      <div className="flex items-end gap-1 h-32">
        {days.map((date) => {
          const level = getLevel(date)
          const isToday = date === todayKey()
          return (
            <div
              key={date}
              className={`w-2 rounded-sm transition-all ${
                levelColors[level]
              } ${isToday ? 'ring-2 ring-grape-400' : ''}`}
              title={`${date}: ${level > 0 ? 'Active' : 'No activity'}`}
            />
          )
        })}
      </div>
      <div className="flex justify-between mt-2 text-[10px] font-bold text-ink-soft">
        <span>{days[0]}</span>
        <span>{days[Math.floor(days.length / 2)]}</span>
        <span>{days[days.length - 1]}</span>
      </div>
    </div>
  )
}
