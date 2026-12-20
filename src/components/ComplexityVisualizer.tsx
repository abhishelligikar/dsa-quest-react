import { useState, useEffect } from 'react'

/**
 * ComplexityVisualizer — animated comparison of algorithm complexities.
 * Shows how O(1), O(log n), O(n), O(n log n), O(n²) grow as input size increases.
 */
const COMPLEXITIES: Array<{
  id: string
  name: string
  color: string
  fn: (n: number) => number
  description: string
}> = [
  {
    id: 'O(1)',
    name: 'O(1) — Constant',
    color: '#10b981',
    fn: () => 1,
    description: 'Time stays the same regardless of input size. Example: accessing an array element by index.',
  },
  {
    id: 'O(log n)',
    name: 'O(log n) — Logarithmic',
    color: '#34d399',
    fn: (n) => Math.max(1, Math.round(Math.log2(n))),
    description: 'Grows very slowly. Example: binary search halves the search space each step.',
  },
  {
    id: 'O(n)',
    name: 'O(n) — Linear',
    color: '#fbbf24',
    fn: (n) => n,
    description: 'Grows proportionally with input size. Example: linear scan through an array.',
  },
  {
    id: 'O(n log n)',
    name: 'O(n log n) — Linearithmic',
    color: '#fbbf24',
    fn: (n) => Math.max(1, Math.round(n * Math.log2(n))),
    description: 'Slightly worse than linear. Example: efficient sorting algorithms (merge sort, heap sort).',
  },
  {
    id: 'O(n²)',
    name: 'O(n²) — Quadratic',
    color: '#fb7185',
    fn: (n) => n * n,
    description: 'Grows quickly. Example: nested loops like bubble sort or checking all pairs.',
  },
]

interface ComplexityVisualizerProps {
  className?: string
}

export default function ComplexityVisualizer({ className = '' }: ComplexityVisualizerProps) {
  const [inputSize, setInputSize] = useState(10)
  const [selectedId, setSelectedId] = useState('O(n)')

  const selected = COMPLEXITIES.find((c) => c.id === selectedId)!

  const maxN = 50
  const maxY = COMPLEXITIES.reduce((max, c) => Math.max(max, c.fn(maxN)), maxN)

  // Compute bar heights scaled to container height (~200px)
  const getBarHeight = (n: number, complexityFn: (n: number) => number) => {
    const rawHeight = complexityFn(n)
    const scaledHeight = Math.min(180, (rawHeight / maxY) * 180)
    return Math.max(scaledHeight, 4) // minimum visible height
  }

  useEffect(() => {
    // Animate input size from 1 to 50
    let n = 1
    const interval = setInterval(() => {
      n += 1
      if (n > maxN) n = 1
      setInputSize(n)
    }, 80)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`${className} rounded-xl border-2 border-grape-100 bg-white overflow-hidden`}>
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display text-sm font-semibold">{selected.name}</h3>
            <p className="text-[11px] font-semibold text-ink/70 leading-relaxed">
              {selected.description}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-ink-soft">Input size (n)</span>
            <span className="text-xl font-mono font-bold text-grape-700">{inputSize}</span>
          </div>
        </div>

        <div className="flex flex-col items-end h-[200px] mb-4">
          {COMPLEXITIES.map((c) => {
            const height = getBarHeight(inputSize, c.fn)
            const isSelected = c.id === selectedId
            return (
              <div
                key={c.id}
                className="flex items-end gap-1 w-full group"
              >
                <div className="w-full flex flex-col items-end h-full">
                  <div
                    className={`w-full bg-grape-100/30 rounded-t-sm transition-all duration-100 ${isSelected ? 'border-t-2 border-grape-400' : ''}`}
                    style={{ height: `${getBarHeight(maxN, c.fn)}px` }}
                  />
                  <div
                    className={`w-full rounded-t-sm transition-all duration-100 ${isSelected ? 'border-t-2 border-grape-400 shadow-[0_0_10px_rgba(124,58,237,0.4)]' : ''}`}
                    style={{
                      height: `${height}px`,
                      backgroundColor: c.color,
                      opacity: isSelected ? 1 : 0.4,
                    }}
                  />
                  <span className="text-[10px] font-bold text-ink-soft mt-1">
                    {c.fn(inputSize)}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-ink-soft whitespace-nowrap mt-1">
                  {c.name.split(' ')[0]}
                </span>
              </div>
            )
          })}
        </div>

        <div className="flex gap-2">
          {COMPLEXITIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                selectedId === c.id
                  ? 'bg-grape-100 text-grape-700 border border-grape-200'
                  : 'bg-white text-ink-soft border border-grape-100 hover:border-grape-200 hover:bg-grape-50'
              }`}
            >
              {c.id}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
