import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  striverCount,
  striverProblems,
} from '../data/striver'
import { celebrate } from '../lib/confetti'
import { playSound } from '../lib/sounds'
import { striverXpFor } from '../lib/progress'
import { runStriverTests } from '../lib/runCode'
import { useProgress } from '../lib/progress'
import type { RunResult } from '../lib/runCode'
import Mascot from '../components/Mascot'

const RACE_DURATIONS = [60, 180, 300] // seconds

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

interface RaceProblemCardProps {
  problem: (typeof striverProblems)[number]
  onSolve: (problemId: number, xp: number) => void
}

function RaceProblemCard({
  problem,
  onSolve,
}: RaceProblemCardProps) {
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<RunResult | null>(null)
  const [solved, setSolved] = useState(false)
  const [code, setCode] = useState(() => problem.code)

  const allPassed =
    !!result?.ok && result.results.length > 0 && result.results.every((test) => test.pass)

  useEffect(() => {
    if (allPassed && result && !solved) {
      setSolved(true)
      celebrate(80, 0.3)
      onSolve(problem.id, striverXpFor(problem.difficulty))
    }
  }, [allPassed, result, solved, problem.id, onSolve])

  const handleRun = async () => {
    if (running || solved) return
    setRunning(true)
    setResult(null)

    const tests = problem.tests ?? []
    const outcome = await runStriverTests(code, tests)
    setResult(outcome)
    setRunning(false)

    if (!outcome.ok || !outcome.results.every((t) => t.pass)) {
      setTimeout(() => {}, 1000)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      void handleRun()
    }
  }

  if (solved) {
    return (
      <div className="bg-mint-50 border-2 border-mint-200 rounded-xl p-3 animate-pop">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✅</span>
          <span className="font-semibold text-mint-700">{problem.title}</span>
          <span className="ml-auto text-xs font-bold text-mint-600">Solved!</span>
        </div>
      </div>
    )
  }

  return (
    <article className="card overflow-hidden border-grape-100">
      <div className="p-3 sm:p-4">
        <div className="flex items-start gap-2 mb-2">
          <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
            {problem.difficulty}
          </span>
          <span className="ml-auto text-[10px] font-bold text-ink-soft">
            ⚡ +{striverXpFor(problem.difficulty)} XP
          </span>
        </div>
        <h4 className="font-display text-sm font-semibold leading-tight text-ink">
          {problem.title}
        </h4>
        <p className="mt-1 text-[11px] font-semibold text-ink/70 leading-relaxed">
          {problem.summary}
        </p>

        <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#3a2b5c] bg-[#241b3a] p-3">
          <textarea
            value={code}
            onChange={(event) => setCode(event.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            className="block min-h-32 w-full resize-none bg-transparent px-0 font-mono text-[11px] leading-relaxed outline-none text-[#ede7ff] caret-sun-300"
            placeholder="Write your solution here…"
          />
          <div className="flex items-center gap-2 border-t border-white/10 px-2 py-1.5 mt-2">
            <button
              type="button"
              className="btn btn-primary btn-xs"
              onClick={() => void handleRun()}
              disabled={running}
            >
              {running ? '⏳' : '▶ Run'}
            </button>
            <span className="ml-auto text-[10px] font-bold text-white/60">
              Ctrl/⌘ + Enter
            </span>
          </div>
        </div>

        {result?.error && (
          <div className="mt-2 rounded-xl border-2 border-coral-200 bg-coral-50 p-2 text-[11px] font-bold text-coral-600">
            {result.error}
          </div>
        )}

        {result && result.results.length > 0 && !allPassed && (
          <div className="mt-2">
            <div className="mb-1 flex items-center gap-1 text-[10px] font-bold text-ink-soft">
              <span>{result.results.filter((t) => t.pass).length}</span>
              <span>/</span>
              <span>{result.results.length}</span>
              <span>passing</span>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default function RacePage() {
  const { data } = useProgress()
  const soundEnabled = data.soundEnabled
  const solved = new Set(data.striverSolved)
  const unsolved = striverProblems.filter((p) => !solved.has(p.id))

  const [duration, setDuration] = useState(180)
  const [timeLeft, setTimeLeft] = useState(duration)
  const [isRacing, setIsRacing] = useState(false)
  const [results, setResults] = useState<{
    solved: number
    xp: number
    timeRemaining: number
  } | null>(null)

  const timerRef = useRef<number | null>(null)
  const problemsSolvedRef = useRef<Set<number>>(new Set())

  const startRace = useCallback(() => {
    setResults(null)
    setTimeLeft(duration)
    setIsRacing(true)
    problemsSolvedRef.current = new Set()
    timerRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timerRef.current!)
          timerRef.current = null
          setIsRacing(false)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [duration])

  const handleSolve = useCallback((problemId: number) => {
    if (!isRacing) return
    if (problemsSolvedRef.current.has(problemId)) return
    problemsSolvedRef.current.add(problemId)
    celebrate(60, 0.3)
    playSound('badge', soundEnabled)
  }, [isRacing, soundEnabled])

  useEffect(() => {
    if (timeLeft === 0 && isRacing) {
      const xpEarned = [...problemsSolvedRef.current].reduce(
        (total, id) => total + striverXpFor(striverProblems.find((p) => p.id === id)!.difficulty),
        0
      )
      setResults({
        solved: problemsSolvedRef.current.size,
        xp: xpEarned,
        timeRemaining: 0,
      })
    }
  }, [timeLeft, isRacing])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`

  if (!isRacing && !results) {
    return (
      <div className="pb-6">
        <section className="pt-8">
          <div className="card relative overflow-hidden border-sun-200">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sun-200/50 blur-3xl" />
              <div className="absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-grape-200/40 blur-3xl" />
            </div>
            <div className="relative p-5 sm:p-8">
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⏱️ Race Mode
              </span>
              <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
                Race the Clock
                <span className="block text-xl text-grape-600 sm:text-2xl">Solve as many as you can</span>
              </h1>
              <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
                Pick a time limit, then solve Striver problems as fast as you can. Every correct
                solution earns XP. How many can you finish before time runs out?
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                  🧩 {unsolved.length} problems remaining
                </span>
                <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                  ✅ {data.striverSolved.length} solved already
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
                Choose race length
              </p>
              <h2 className="text-2xl">Pick your challenge</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {RACE_DURATIONS.map((secs) => {
                const mins = secs / 60
                const active = duration === secs
                return (
                  <button
                    key={secs}
                    type="button"
                    onClick={() => setDuration(secs)}
                    aria-pressed={active}
                    className={`pill border-2 px-3 py-1 text-xs font-bold transition ${
                      active
                        ? 'border-sun-400 bg-sun-100 text-sun-700'
                        : 'border-grape-100 bg-white text-ink-soft hover:border-sun-200'
                    }`}
                  >
                    {mins} min
                  </button>
                )
              })}
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              className="btn btn-primary"
              onClick={startRace}
              disabled={unsolved.length === 0}
            >
              {unsolved.length === 0 ? 'All solved!' : '🚀 Start race'}
            </button>
          </div>
        </section>
      </div>
    )
  }

  if (results) {
    const percent = Math.round((results.solved / striverCount) * 100)
    return (
      <div className="pb-6">
        <section className="pt-8">
          <div className="card relative overflow-hidden border-mint-200">
            <div className="relative p-5 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                    🏁 Race complete!
                  </span>
                  <h2 className="mt-1 text-3xl font-display font-semibold">
                    {results.solved} problems solved
                  </h2>
                </div>
                <Mascot className="w-20 h-20" mood="celebrating" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-xl border-2 border-grape-100 bg-white p-4 text-center">
                  <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
                    Problems solved
                  </p>
                  <p className="mt-1 text-2xl font-display font-bold text-mint-700">
                    {results.solved}
                  </p>
                </div>
                <div className="rounded-xl border-2 border-grape-100 bg-white p-4 text-center">
                  <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
                    XP earned
                  </p>
                  <p className="mt-1 text-2xl font-display font-bold text-sun-700">
                    {results.xp}
                  </p>
                </div>
                <div className="rounded-xl border-2 border-grape-100 bg-white p-4 text-center">
                  <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
                    Time used
                  </p>
                  <p className="mt-1 text-2xl font-display font-bold text-coral-700">
                    {duration} seconds
                  </p>
                </div>
                <div className="rounded-xl border-2 border-grape-100 bg-white p-4 text-center">
                  <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
                    Sheet progress
                  </p>
                  <p className="mt-1 text-2xl font-display font-bold text-grape-700">
                    {percent}%
                  </p>
                </div>
              </div>
              <div className="mt-6 flex gap-2">
                <button
                  type="button"
                  className="btn btn-primary flex-1"
                  onClick={startRace}
                >
                  🔄 Race again
                </button>
                <Link
                  to="/striver"
                  className="btn btn-ghost flex-1"
                >
                  🎯 Open Striver sheet
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  // Racing in progress
  return (
    <div className="pb-6">
      <section className="pt-4">
        <div className="card flex items-center justify-between border-coral-200 bg-coral-50 p-3 sm:p-4">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-coral-700">
              Time remaining
            </p>
            <p className="text-4xl font-display font-bold text-coral-700 font-mono">
              {timeDisplay}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
              ✅ {problemsSolvedRef.current.size} solved
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                window.clearInterval(timerRef.current!)
                timerRef.current = null
                setIsRacing(false)
                setResults({
                  solved: problemsSolvedRef.current.size,
                  xp: 0,
                  timeRemaining: timeLeft,
                })
              }}
            >
              ⏹ Stop
            </button>
          </div>
        </div>
      </section>

      <section className="mt-6 space-y-4">
        <p className="text-sm font-semibold text-ink-soft">
          Solve as many problems as you can before time runs out!
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {unsolved.map((problem) => (
            <RaceProblemCard
              key={problem.id}
              problem={problem}
              onSolve={handleSolve}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
