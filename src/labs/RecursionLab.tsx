import { useEffect, useMemo, useState } from 'react'
import LabFrame from '../components/LabFrame'

interface CallFrame {
  n: number
  value?: number
}

interface FactorialStep {
  stack: CallFrame[]
  note: string
  done?: boolean
  result?: number
}

function buildSteps(n: number): FactorialStep[] {
  const steps: FactorialStep[] = []
  const stack: CallFrame[] = []

  for (let k = n; k >= 1; k--) {
    stack.push({ n: k })
    steps.push({
      stack: stack.map((frame) => ({ ...frame })),
      note:
        k === 1
          ? 'factorial(1) is the base case — it stops calling itself.'
          : `factorial(${k}) calls factorial(${k - 1}) and waits.`,
    })
  }

  let returned = 1
  for (let k = 1; k <= n; k++) {
    const top = stack[stack.length - 1]
    top.value = returned
    steps.push({
      stack: stack.map((frame) => ({ ...frame })),
      note: `factorial(${k}) returns ${returned}. The caller can continue now.`,
    })
    returned = returned * (k + 1)
    stack.pop()
  }

  let total = 1
  for (let k = 2; k <= n; k++) total *= k
  steps.push({
    stack: [],
    note: `All calls finished. factorial(${n}) = ${total}. 🎉`,
    done: true,
    result: total,
  })

  return steps
}

export default function RecursionLab() {
  const [n, setN] = useState(4)
  const steps = useMemo(() => buildSteps(n), [n])
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing || index >= steps.length - 1) return
    const timer = window.setTimeout(() => setIndex((current) => current + 1), 750)
    return () => window.clearTimeout(timer)
  }, [playing, index, steps.length])

  const frame = steps[Math.min(index, steps.length - 1)]
  const atEnd = index >= steps.length - 1
  const playingNow = playing && !atEnd
  const topN = frame.stack.length > 0 ? frame.stack[frame.stack.length - 1].n : null
  const displayed = [...frame.stack].reverse()

  const chooseN = (value: number) => {
    setN(value)
    setIndex(0)
    setPlaying(false)
  }

  const step = (delta: number) => {
    setPlaying(false)
    setIndex((current) => Math.max(0, Math.min(current + delta, steps.length - 1)))
  }

  return (
    <LabFrame title="Call stack playground">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="pill border-2 border-grape-100 bg-grape-50 text-grape-700">
          🌀 factorial(n) calls itself
        </span>
        <span className="text-sm font-semibold text-ink-soft">
          Each waiting call sits on the stack above its caller.
        </span>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2.5">
        <span className="text-[11px] font-black uppercase tracking-wider text-ink-soft">Pick n</span>
        <div className="flex gap-1">
          {[3, 4, 5, 6].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => chooseN(value)}
              className={`grid h-8 w-8 place-items-center rounded-lg text-sm font-black transition ${
                n === value
                  ? 'bg-grape-600 text-white'
                  : 'bg-grape-50 text-ink-soft hover:bg-grape-100'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        <span className="ml-auto font-mono text-sm font-bold text-ink-soft">
          factorial({n})
        </span>
      </div>

      <div className="mb-4 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{frame.note}</span>
      </div>

      <div className="flex min-h-64 flex-col items-center justify-start gap-2 rounded-2xl border-2 border-grape-100 bg-grape-50/40 p-4">
        {displayed.length === 0 && (
          <div className="my-auto text-center">
            <p className="text-4xl">🎉</p>
            <p className="mt-2 text-sm font-bold text-ink-soft">
              The stack is empty — every call has returned.
            </p>
          </div>
        )}
        {displayed.map((item, position) => {
          const isTop = position === 0
          return (
            <div
              key={`${item.n}-${position}`}
              className={`flex w-full max-w-sm items-center justify-between rounded-xl border-2 px-4 py-2.5 transition-all ${
                isTop
                  ? 'border-sun-400 bg-sun-50 shadow-[0_3px_0_#fde68a]'
                  : 'border-grape-200 bg-white'
              }`}
            >
              <span className="flex items-center gap-2 font-mono text-sm font-bold">
                <span aria-hidden>📞</span>
                factorial({item.n})
              </span>
              <span className="flex items-center gap-2">
                {isTop && (
                  <span className="pill bg-sun-400 text-[10px] text-ink">top</span>
                )}
                {item.value !== undefined ? (
                  <span className="pill bg-mint-100 text-mint-700">= {item.value}</span>
                ) : (
                  <span className="text-xs font-bold text-ink-soft/50">waiting…</span>
                )}
              </span>
            </div>
          )
        })}
        {topN === 1 && !frame.done && (
          <p className="mt-1 text-xs font-bold text-mint-700">
            ⬆ factorial(1) is on top — it is the base case.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => {
            if (atEnd) {
              setIndex(0)
              setPlaying(true)
            } else {
              setPlaying((value) => !value)
            }
          }}
        >
          {playingNow ? '⏸ Pause' : atEnd ? '↺ Replay' : '▶ Play'}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => step(-1)}
          disabled={index === 0}
        >
          ◀ Back
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => step(1)}
          disabled={atEnd}
        >
          Step ▶
        </button>
        <span className="ml-auto pill border-2 border-grape-100 bg-white text-ink-soft">
          Step {index + 1} / {steps.length}
        </span>
      </div>
    </LabFrame>
  )
}
