import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * StepVisualizer renders an animated, step-by-step walkthrough of an algorithm.
 *
 * `steps` is an array of frames. Each frame describes the full array state plus
 * a set of highlighted indices and an optional message. The player advances one
 * frame at a time, with a configurable delay between frames, and draws the array
 * as coloured bars so pointer movement and swaps are visible.
 *
 * Example frame for Dutch National Flag (sort 0/1/2):
 *   { array: [2,0,1], low: 0, mid: 0, high: 2, active: [0, 2], message: 'mid sees 2 — swap with high' }
 */
interface StepVisualizerProps {
  /** Title shown above the animation. */
  title: string
  /** The frames of the animation, in order. */
  steps: Array<{
    array: number[]
    /** Value of the low pointer (shown as a blue label). */
    low?: number | null
    /** Value of the mid pointer (shown as a green label). */
    mid?: number | null
    /** Value of the high pointer (shown as a red label). */
    high?: number | null
    /** Indices to highlight with a coloured outline. */
    active?: number[]
    /** Human-readable description of this step. */
    message: string
  }>
  /** Milliseconds to wait between auto-advancing frames. */
  stepDelay?: number
}

export default function StepVisualizer({
  title,
  steps,
  stepDelay = 900,
}: StepVisualizerProps) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)
  const finishedRef = useRef(false)

  const step = steps[index]
  const isLast = index >= steps.length - 1

  const next = useCallback(() => {
    if (isLast) return
    setIndex((i) => (i < steps.length - 1 ? i + 1 : i))
  }, [isLast, steps.length])

  const previous = useCallback(() => {
    setIndex((i) => (i > 0 ? i - 1 : 0))
  }, [])

  const restart = useCallback(() => {
    setIndex(0)
    setPlaying(false)
    finishedRef.current = false
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current)
      timerRef.current = undefined
    }
  }, [])

  const togglePlay = useCallback(() => {
    setPlaying((p) => !p)
  }, [])

  useEffect(() => {
    if (!playing || isLast) {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current)
        timerRef.current = undefined
      }
      return
    }

    timerRef.current = window.setTimeout(() => {
      setIndex((i) => {
        if (i >= steps.length - 1) {
          finishedRef.current = true
          setPlaying(false)
          return i
        }
        return i + 1
      })
    }, stepDelay)

    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current)
        timerRef.current = undefined
      }
    }
  }, [playing, isLast, stepDelay, steps.length])

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  if (!steps || steps.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-grape-100 bg-grape-50 p-6 text-center">
        <p className="text-ink-soft">No animation steps available.</p>
      </div>
    )
  }

  const { array, message, active = [], low, mid, high } = step
  const activeSet = new Set(active)
  const maxValue = Math.max(...array, 1)

  return (
    <div className="rounded-2xl border-2 border-grape-100 bg-grape-50 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            Step {index + 1} of {steps.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={previous}
            className="btn btn-ghost btn-sm"
          >
            ←
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className={`btn btn-sm ${
              playing ? 'btn-mint' : 'btn-primary'
            }`}
          >
            {playing ? '⏸' : '▶'}
          </button>
          <button
            type="button"
            disabled={isLast || !playing}
            onClick={next}
            className="btn btn-ghost btn-sm"
          >
            →
          </button>
          <button
            type="button"
            onClick={restart}
            className="btn btn-ghost btn-sm"
          >
            ↺
          </button>
        </div>
      </div>

      {/* Array bars */}
      <div className="mb-4 flex items-end justify-center gap-1.5 sm:gap-2 h-48">
        {array.map((value, i) => {
          const heightPct = Math.max(10, (value / maxValue) * 100)
          const isActive = activeSet.has(i)
          const isPointer =
            i === low || i === mid || i === high
          return (
            <div
              key={i}
              className={`flex flex-col items-center gap-1 transition-all duration-500 ${
                isActive ? 'ring-2 ring-coral-400' : ''
              } ${isPointer ? 'opacity-100' : 'opacity-90'}`}
            >
              <div
                className={`w-full rounded-t-sm transition-all duration-500 ${isActive ? 'bg-coral-100' : 'bg-indigo-200'}`}
                style={{ height: `${heightPct}%` }}
              />
              <span className="text-[10px] font-bold text-ink/60">{value}</span>
            </div>
          )
        })}
      </div>

      {/* Pointer labels */}
      <div className="flex justify-center gap-4 mb-3 text-xs font-bold">
        {low !== null && low !== undefined && (
          <span className="flex items-center gap-1 text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-500" /> low
          </span>
        )}
        {mid !== null && mid !== undefined && (
          <span className="flex items-center gap-1 text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> mid
          </span>
        )}
        {high !== null && high !== undefined && (
          <span className="flex items-center gap-1 text-rose-700">
            <span className="h-2 w-2 rounded-full bg-rose-500" /> high
          </span>
        )}
      </div>

      {/* Step message */}
      <div className="rounded-xl border-2 border-grape-100 bg-white p-3">
        <p className="text-sm font-semibold text-ink/85">{message}</p>
      </div>

      {finishedRef.current && (
        <p className="mt-3 text-center text-xs font-bold text-mint-700">
          ✓ Animation complete
        </p>
      )}
    </div>
  )
}
