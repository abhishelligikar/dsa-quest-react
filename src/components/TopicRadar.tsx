import { useProgress } from '../lib/progress'
import { striverModules } from '../data/striver'

interface TopicRadarProps {
  className?: string
}

export default function TopicRadar({ className = '' }: TopicRadarProps) {
  const { data } = useProgress()
  const striverDone = new Set(data.striverSolved)

  // Calculate completion % per module
  const modules = striverModules.map((module) => {
    const total = module.patterns.reduce(
      (sum, p) => sum + p.problems.length,
      0
    )
    const solved = module.patterns.reduce(
      (sum, p) => sum + p.problems.filter((prob) => striverDone.has(prob.id)).length,
      0
    )
    const pct = total > 0 ? Math.round((solved / total) * 100) : 0
    return { name: module.name, pct, emoji: module.emoji }
  })

  if (modules.every((m) => m.pct === 0)) {
    return (
      <div className={className}>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">📊</div>
          <p className="font-semibold text-ink">No Striver activity yet</p>
          <p className="text-sm text-ink-soft mt-1">
            Solve Striver problems to see your topic radar.
          </p>
        </div>
      </div>
    )
  }

  const maxPct = Math.max(...modules.map((m) => m.pct), 1)
  const barColor = (pct: number) =>
    pct >= 80
      ? 'bg-mint-400'
      : pct >= 50
      ? 'bg-sun-400'
      : pct > 0
      ? 'bg-coral-400'
      : 'bg-grape-100'

  return (
    <div className={className}>
      <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
        <span aria-hidden>📊</span> Topic Radar
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {modules.map((mod) => {
          const pct = mod.pct
          const height = Math.max(20, (pct / maxPct) * 100)
          return (
            <div
              key={mod.name}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 border-grape-100 bg-white"
            >
              <div className="text-2xl">{mod.emoji}</div>
              <div className="w-full h-24 flex flex-col-reverse gap-1">
                <div
                  className={`h-full w-full rounded-t-sm transition-all duration-500 ${barColor(pct)}`}
                  style={{ height: `${height}%` }}
                />
              </div>
              <div className="text-[10px] font-bold text-center text-ink leading-tight">
                {mod.name}
              </div>
              <div className="text-[11px] font-black text-ink/60">
                {pct}%
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex justify-between text-[10px] font-bold text-ink-soft">
        <span>Needs work</span>
        <span>Mastered</span>
      </div>
    </div>
  )
}
