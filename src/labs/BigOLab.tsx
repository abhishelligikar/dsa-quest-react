import { useState } from 'react'
import LabFrame from '../components/LabFrame'

interface Row {
  label: string
  calc: (n: number) => number
  color: string
  note: string
}

const ROWS: Row[] = [
  { label: 'O(1)', calc: () => 1, color: 'from-mint-400 to-mint-300', note: 'one step, always' },
  {
    label: 'O(log n)',
    calc: (n) => Math.ceil(Math.log2(n + 1)),
    color: 'from-sky-400 to-sky-300',
    note: 'halving the work',
  },
  { label: 'O(n)', calc: (n) => n, color: 'from-grape-400 to-grape-300', note: 'one pass' },
  {
    label: 'O(n log n)',
    calc: (n) => Math.ceil(n * Math.log2(n + 1)),
    color: 'from-sun-400 to-sun-300',
    note: 'good sorting',
  },
  {
    label: 'O(n²)',
    calc: (n) => n * n,
    color: 'from-coral-400 to-coral-300',
    note: 'nested loops',
  },
]

export default function BigOLab() {
  const [n, setN] = useState(10)
  const max = n * n

  return (
    <LabFrame title="Big-O explorer">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-wider text-ink-soft">
            Input size
          </p>
          <p className="font-display text-3xl font-semibold text-grape-700">n = {n}</p>
        </div>
        <input
          type="range"
          min={1}
          max={30}
          value={n}
          onChange={(event) => setN(Number(event.target.value))}
          className="h-2 w-full max-w-xs cursor-pointer accent-grape-600 sm:w-64"
          aria-label="Input size"
        />
      </div>

      <div className="space-y-3">
        {ROWS.map((row) => {
          const steps = row.calc(n)
          const width = Math.max((steps / max) * 100, 1.5)
          return (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-20 shrink-0 font-mono text-xs font-bold text-ink sm:text-sm">
                {row.label}
              </span>
              <div className="h-7 flex-1 overflow-hidden rounded-full border-2 border-grape-100 bg-white">
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-300 ${row.color}`}
                  style={{ width: `${width}%` }}
                />
              </div>
              <span className="w-14 shrink-0 text-right text-sm font-black tabular-nums text-ink">
                {steps.toLocaleString()}
              </span>
              <span className="hidden w-28 shrink-0 text-right text-[11px] font-bold text-ink-soft md:block">
                {row.note}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-5 rounded-2xl border-2 border-sun-200 bg-sun-50 p-4 text-sm font-semibold text-ink">
        💡 At n = {n}, an O(n²) algorithm does{' '}
        <span className="font-black text-coral-600">{max.toLocaleString()}</span> steps, while an
        O(log n) algorithm does just{' '}
        <span className="font-black text-sky-600">{Math.ceil(Math.log2(n + 1))}</span>. That gap
        is why Big-O matters.
      </div>
    </LabFrame>
  )
}
