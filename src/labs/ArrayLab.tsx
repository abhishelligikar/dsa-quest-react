import { useState } from 'react'
import LabFrame from '../components/LabFrame'

const MAX_LOCKERS = 8

function range(length: number): number[] {
  return Array.from({ length }, (_, i) => i)
}

export default function ArrayLab() {
  const [values, setValues] = useState<number[]>([12, 27, 34, 48, 55, 61])
  const [flash, setFlash] = useState<number[]>([])
  const [op, setOp] = useState(0)
  const [message, setMessage] = useState(
    'Click any locker to peek inside. Jumping straight to an index is O(1)!',
  )

  const commit = (next: number[], flashIndices: number[], note: string) => {
    setValues(next)
    setFlash(flashIndices)
    setOp((current) => current + 1)
    setMessage(note)
  }

  const nextValue = () => 10 + Math.floor(Math.random() * 89)

  const peek = (index: number) => {
    setFlash([index])
    setOp((current) => current + 1)
    setMessage(
      `Index ${index} holds ${values[index]}. The computer jumped straight there — O(1)!`,
    )
  }

  const insertFront = () => {
    if (values.length >= MAX_LOCKERS) {
      setMessage('This demo holds 8 lockers. Remove something first!')
      return
    }
    const value = nextValue()
    commit(
      [value, ...values],
      range(values.length + 1),
      `Inserted ${value} at index 0. All ${values.length} existing items shifted right — that is O(n) work.`,
    )
  }

  const insertEnd = () => {
    if (values.length >= MAX_LOCKERS) {
      setMessage('This demo holds 8 lockers. Remove something first!')
      return
    }
    const value = nextValue()
    commit(
      [...values, value],
      [values.length],
      `Appended ${value} at the end. Nothing shifted — usually O(1)!`,
    )
  }

  const removeMiddle = () => {
    if (values.length === 0) {
      setMessage('The array is empty. Nothing to remove!')
      return
    }
    const index = Math.floor(values.length / 2)
    const removed = values[index]
    const next = values.filter((_, i) => i !== index)
    commit(
      next,
      range(next.length + 1).slice(index),
      `Removed ${removed} from index ${index}. Every item after it shifted left — O(n) work.`,
    )
  }

  return (
    <LabFrame title="Array locker room">
      <div className="mb-4 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{message}</span>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-end justify-center gap-2 px-1 pt-2">
          {values.map((value, index) => {
            const isFlashing = flash.includes(index)
            return (
              <button
                key={`${op}-${index}`}
                type="button"
                onClick={() => peek(index)}
                className={`group flex w-14 flex-col items-center gap-1 sm:w-16 ${
                  isFlashing ? 'animate-pop' : ''
                }`}
                aria-label={`Index ${index}, value ${value}`}
              >
                <span className="text-[11px] font-black text-ink-soft/70">{index}</span>
                <span
                  className={`grid h-16 w-full place-items-center rounded-2xl border-2 font-display text-xl font-semibold transition-all group-hover:-translate-y-1 ${
                    isFlashing
                      ? 'border-sun-400 bg-sun-100 text-sun-600'
                      : 'border-grape-200 bg-white text-ink group-hover:border-grape-400 group-hover:bg-grape-50'
                  }`}
                >
                  {value}
                </span>
              </button>
            )
          })}
          {values.length === 0 && (
            <div className="grid h-16 w-56 place-items-center rounded-2xl border-2 border-dashed border-grape-200 text-sm font-bold text-ink-soft">
              Empty array
            </div>
          )}
        </div>
      </div>

      <p className="mt-3 overflow-x-auto rounded-xl bg-grape-50 px-3 py-2 font-mono text-xs font-bold text-grape-700">
        [{values.join(', ')}]
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-ghost btn-sm" onClick={insertFront}>
          ⬅ Insert at front
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={insertEnd}>
          Insert at end ➡
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={removeMiddle}>
          🗑 Remove middle
        </button>
        <span className="ml-auto pill border-2 border-grape-100 bg-white text-ink-soft">
          {values.length} / {MAX_LOCKERS} lockers
        </span>
      </div>
    </LabFrame>
  )
}
