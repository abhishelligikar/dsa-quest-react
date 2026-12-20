import { useEffect, useMemo, useState } from 'react'
import LabFrame from '../components/LabFrame'

const VALUES = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 91, 100]

function linearPath(target: number): number[] {
  const path: number[] = []
  for (let i = 0; i < VALUES.length; i++) {
    path.push(i)
    if (VALUES[i] === target) break
  }
  return path
}

function binaryPath(target: number): number[] {
  const path: number[] = []
  let lo = 0
  let hi = VALUES.length - 1
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    path.push(mid)
    if (VALUES[mid] === target) break
    if (VALUES[mid] < target) lo = mid + 1
    else hi = mid - 1
  }
  return path
}

export default function SearchLab() {
  const [target, setTarget] = useState(72)
  const [tick, setTick] = useState(-1)
  const [running, setRunning] = useState(false)

  const paths = useMemo(
    () => ({ linear: linearPath(target), binary: binaryPath(target) }),
    [target],
  )
  const maxTick = Math.max(paths.linear.length, paths.binary.length) - 1

  useEffect(() => {
    if (!running) return
    if (tick >= maxTick) {
      setRunning(false)
      return
    }
    const timer = window.setTimeout(() => setTick((current) => current + 1), 560)
    return () => window.clearTimeout(timer)
  }, [running, tick, maxTick])

  const linearChecks = Math.max(0, Math.min(tick + 1, paths.linear.length))
  const binaryChecks = Math.max(0, Math.min(tick + 1, paths.binary.length))
  const linearDone = tick >= paths.linear.length - 1 && tick >= 0
  const binaryDone = tick >= paths.binary.length - 1 && tick >= 0
  const linearVisited = paths.linear.slice(0, linearChecks)
  const binaryVisited = paths.binary.slice(0, binaryChecks)
  const linearCurrent =
    running && !linearDone ? paths.linear[Math.max(0, Math.min(tick, paths.linear.length - 1))] : -1
  const binaryCurrent =
    running && !binaryDone ? paths.binary[Math.max(0, Math.min(tick, paths.binary.length - 1))] : -1

  const finished = !running && tick >= maxTick && tick >= 0
  const binaryWins = paths.binary.length <= paths.linear.length
  const winnerChecks = Math.min(paths.linear.length, paths.binary.length)

  const start = () => {
    setTick(0)
    setRunning(true)
  }

  const pickTarget = (value: number) => {
    setRunning(false)
    setTick(-1)
    setTarget(value)
  }

  const randomTarget = () => {
    const options = VALUES.filter((value) => value !== target)
    pickTarget(options[Math.floor(Math.random() * options.length)])
  }

  let status: string
  if (finished) {
    status = binaryWins
      ? `🏆 Binary search won! It found ${target} in ${paths.binary.length} checks, while linear search needed ${paths.linear.length}.`
      : `🏆 Linear search got lucky! ${target} was near the front. Try a target near the end to see binary win.`
  } else if (running && binaryDone && !linearDone) {
    status = `⚡ Binary search already found ${target} in ${binaryChecks} checks. Linear search is still going...`
  } else if (running) {
    status = `🏁 Racing! Linear has checked ${linearChecks}; binary has checked ${binaryChecks}.`
  } else if (tick < 0) {
    status = 'Press Start race, or click a number to choose a new target.'
  } else {
    status = 'Paused — press Start race to begin again.'
  }

  return (
    <LabFrame title="Search race: linear vs binary">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <span className="pill border-2 border-grape-100 bg-grape-50 text-grape-700">
            <span className="h-2.5 w-2.5 rounded-full bg-grape-500" /> Linear
          </span>
          <span className="pill border-2 border-sky-100 bg-sky-50 text-sky-600">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" /> Binary
          </span>
        </div>
        <span className="text-sm font-semibold text-ink-soft">
          Target: <span className="font-black text-ink">🎯 {target}</span>
        </span>
      </div>

      <div className="mb-4 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{status}</span>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max items-end justify-center gap-1.5 px-1 pt-6">
          {VALUES.map((value, index) => {
            const inLinear = linearVisited.includes(index)
            const inBinary = binaryVisited.includes(index)
            const isTarget = value === target
            const isCurrent = linearCurrent === index || binaryCurrent === index
            return (
              <button
                key={value}
                type="button"
                onClick={() => pickTarget(value)}
                className={`relative flex w-11 flex-col items-center gap-1 rounded-xl border-2 px-0.5 pt-1 pb-1 transition-all sm:w-12 ${
                  isCurrent
                    ? '-translate-y-1 border-sun-400 bg-sun-50 ring-4 ring-sun-200'
                    : inBinary && inLinear
                      ? 'border-sky-300 bg-gradient-to-br from-grape-50 to-sky-100'
                      : inBinary
                        ? 'border-sky-300 bg-sky-50'
                        : inLinear
                          ? 'border-grape-300 bg-grape-50'
                          : 'border-grape-100 bg-white hover:border-grape-300'
                }`}
                aria-label={`Value ${value} at index ${index}${isTarget ? ', target' : ''}`}
              >
                {isTarget && (
                  <span className="absolute -top-6 text-sm" aria-hidden>
                    🎯
                  </span>
                )}
                <span className="font-display text-sm font-semibold text-ink sm:text-base">
                  {value}
                </span>
                <span className="text-[9px] font-bold text-ink-soft/60">{index}</span>
                <span className="flex h-2 items-center gap-1">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      inLinear ? 'bg-grape-500' : 'bg-transparent'
                    }`}
                  />
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      inBinary ? 'bg-sky-500' : 'bg-transparent'
                    }`}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={start}>
          {running ? '🏁 Racing...' : finished ? '↺ Race again' : '🏁 Start race'}
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={randomTarget}>
          🎲 Random target
        </button>
        <span className="text-xs font-semibold text-ink-soft">
          Click a number to make it the target.
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <div className="rounded-xl border-2 border-grape-100 bg-white px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">Linear checks</p>
          <p className="text-xl font-black tabular-nums text-grape-700">{linearChecks}</p>
        </div>
        <div className="rounded-xl border-2 border-sky-100 bg-white px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">Binary checks</p>
          <p className="text-xl font-black tabular-nums text-sky-600">{binaryChecks}</p>
        </div>
        <div className="col-span-2 rounded-xl border-2 border-mint-100 bg-white px-3 py-2 sm:col-span-1">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">Winner</p>
          <p className="text-sm font-black text-mint-700">
            {finished
              ? binaryWins
                ? `${winnerChecks} vs ${paths.linear.length} checks`
                : 'Linear got lucky!'
              : 'Not yet...'}
          </p>
        </div>
      </div>
    </LabFrame>
  )
}
