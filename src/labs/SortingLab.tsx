import { useEffect, useMemo, useState } from 'react'
import LabFrame from '../components/LabFrame'

type Algorithm = 'bubble' | 'selection' | 'insertion'

interface Frame {
  values: number[]
  comparing: number[]
  swapping: number[]
  sorted: number[]
  note: string
  comparisons: number
  swaps: number
}

const ALGORITHM_INFO: Record<Algorithm, { name: string; badge: string; idea: string }> = {
  bubble: {
    name: 'Bubble sort',
    badge: 'O(n²) time · O(1) space',
    idea: 'The biggest value bubbles to the end on every pass.',
  },
  selection: {
    name: 'Selection sort',
    badge: 'O(n²) time · O(1) space',
    idea: 'Each pass locks the smallest remaining value into place.',
  },
  insertion: {
    name: 'Insertion sort',
    badge: 'O(n²) worst · O(n) best · O(1) space',
    idea: 'Grow a sorted hand on the left, sliding each new value in.',
  },
}

function range(end: number): number[] {
  return Array.from({ length: end }, (_, i) => i)
}

function randomArray(): number[] {
  const values = new Set<number>()
  while (values.size < 7) {
    values.add(12 + Math.floor(Math.random() * 84))
  }
  return [...values]
}

function buildFrames(algorithm: Algorithm, values: number[]): Frame[] {
  const a = [...values]
  const n = a.length
  const frames: Frame[] = []
  let comparisons = 0
  let swaps = 0

  const push = (
    note: string,
    comparing: number[] = [],
    swapping: number[] = [],
    sorted: number[] = [],
  ) => {
    frames.push({
      values: [...a],
      comparing,
      swapping,
      sorted: [...sorted],
      note,
      comparisons,
      swaps,
    })
  }

  if (algorithm === 'bubble') {
    const sorted: number[] = []
    push('Ready! Compare each pair of neighbours.')
    for (let i = 0; i < n - 1; i++) {
      let didSwap = false
      for (let j = 0; j < n - 1 - i; j++) {
        comparisons++
        push(`Compare ${a[j]} and ${a[j + 1]}.`, [j, j + 1], [], sorted)
        if (a[j] > a[j + 1]) {
          ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
          swaps++
          didSwap = true
          push('Out of order — swap them!', [], [j, j + 1], sorted)
        }
      }
      sorted.unshift(n - 1 - i)
      push(`Pass done: ${a[n - 1 - i]} is locked at the end.`, [], [], sorted)
      if (!didSwap) break
    }
    push('Sorted! Every value is in order. 🎉', [], [], range(n))
  }

  if (algorithm === 'selection') {
    push('Ready! Scan the unsorted part for the smallest value.')
    for (let i = 0; i < n; i++) {
      let min = i
      for (let j = i + 1; j < n; j++) {
        comparisons++
        push(
          `Is ${a[j]} smaller than ${a[min]}?`,
          [min, j],
          [],
          range(i),
        )
        if (a[j] < a[min]) min = j
      }
      if (min !== i) {
        ;[a[i], a[min]] = [a[min], a[i]]
        swaps++
        push('The smallest is found — swap it into place.', [], [i, min], range(i))
      }
      push(`${a[i]} is now locked in at index ${i}.`, [], [], range(i + 1))
    }
    push('Sorted! The whole row is in order. 🎉', [], [], range(n))
  }

  if (algorithm === 'insertion') {
    push('Ready! Grow a sorted hand from the left.')
    for (let i = 1; i < n; i++) {
      const key = a[i]
      let j = i - 1
      push(`Pick up ${key} and find its spot.`, [i], [], range(i))
      while (j >= 0) {
        comparisons++
        push(`Compare ${key} with ${a[j]}.`, [j, j + 1], [], range(i))
        if (a[j] > key) {
          a[j + 1] = a[j]
          swaps++
          push(`Shift ${a[j]} right to make room.`, [], [j, j + 1], range(i))
          j--
        } else {
          break
        }
      }
      a[j + 1] = key
      push(`${key} is home. Sorted section is now ${i + 1} long.`, [], [], range(i + 1))
    }
    push('Sorted! Nice hand of cards. 🎉', [], [], range(n))
  }

  return frames
}

function barClass(frame: Frame, index: number): string {
  if (frame.sorted.includes(index)) {
    return 'bg-gradient-to-t from-mint-500 to-mint-300'
  }
  if (frame.swapping.includes(index)) {
    return 'bg-gradient-to-t from-coral-500 to-coral-300'
  }
  if (frame.comparing.includes(index)) {
    return 'bg-gradient-to-t from-sun-500 to-sun-300'
  }
  return 'bg-gradient-to-t from-grape-500 to-grape-300'
}

export default function SortingLab({ algorithm }: { algorithm: Algorithm }) {
  const info = ALGORITHM_INFO[algorithm]
  const [values, setValues] = useState<number[]>(randomArray)
  const frames = useMemo(() => buildFrames(algorithm, values), [algorithm, values])
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  useEffect(() => {
    if (!playing) return
    if (index >= frames.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(
      () => setIndex((i) => Math.min(i + 1, frames.length - 1)),
      620 / speed,
    )
    return () => window.clearTimeout(timer)
  }, [playing, index, frames.length, speed])

  const frame = frames[Math.min(index, frames.length - 1)]
  const atEnd = index >= frames.length - 1

  const step = (delta: number) => {
    setPlaying(false)
    setIndex((i) => Math.max(0, Math.min(i + delta, frames.length - 1)))
  }

  const shuffle = () => {
    setValues(randomArray())
    setIndex(0)
    setPlaying(false)
  }

  return (
    <LabFrame title={`${info.name} playground`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="pill border-2 border-grape-100 bg-white text-grape-700">
          ⏱️ {info.badge}
        </span>
        <span className="text-sm font-semibold text-ink-soft">{info.idea}</span>
      </div>

      <div className="mb-4 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{frame.note}</span>
      </div>

      <div className="flex h-64 items-stretch gap-1.5 rounded-2xl border-2 border-grape-100 bg-grape-50/40 p-3 sm:gap-2.5">
        {frame.values.map((value, i) => {
          const isCurrent = frame.comparing.includes(i) || frame.swapping.includes(i)
          return (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-[11px] font-black tabular-nums text-ink-soft">{value}</span>
              <div
                className={`w-full rounded-t-lg transition-all duration-300 ${barClass(frame, i)} ${
                  isCurrent ? '-translate-y-1 shadow-lg' : ''
                }`}
                style={{ height: `${Math.max(value, 4)}%` }}
              />
              <span className="text-[10px] font-bold text-ink-soft/50">{i}</span>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-grape-400" /> unsorted
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-sun-400" /> comparing
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-coral-400" /> swapping
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-mint-400" /> sorted
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => {
            if (atEnd) setIndex(0)
            setPlaying((p) => !p)
          }}
        >
          {playing ? '⏸ Pause' : atEnd ? '↺ Replay' : '▶ Play'}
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
        <button type="button" className="btn btn-ghost btn-sm" onClick={shuffle}>
          🔀 Shuffle
        </button>

        <div className="ml-auto flex items-center gap-1 rounded-xl border-2 border-grape-100 bg-white p-1">
          {[0.5, 1, 2].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={`rounded-lg px-2 py-1 text-xs font-black transition ${
                speed === s ? 'bg-grape-600 text-white' : 'text-ink-soft hover:bg-grape-50'
              }`}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <div className="rounded-xl border-2 border-grape-100 bg-white px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">Comparisons</p>
          <p className="text-xl font-black tabular-nums text-grape-700">{frame.comparisons}</p>
        </div>
        <div className="rounded-xl border-2 border-grape-100 bg-white px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
            {algorithm === 'insertion' ? 'Shifts' : 'Swaps'}
          </p>
          <p className="text-xl font-black tabular-nums text-coral-600">{frame.swaps}</p>
        </div>
        <div className="col-span-2 rounded-xl border-2 border-grape-100 bg-white px-3 py-2 sm:col-span-1">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">Step</p>
          <p className="text-xl font-black tabular-nums text-ink">
            {index + 1}
            <span className="text-sm font-bold text-ink-soft"> / {frames.length}</span>
          </p>
        </div>
      </div>
    </LabFrame>
  )
}
