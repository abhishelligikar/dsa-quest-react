import { useEffect, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { bugHunterProblems } from '../data/bug-hunter'
import { celebrate } from '../lib/confetti'
import { runStriverTests } from '../lib/runCode'
import { useProgress } from '../lib/progress'
import type { RunResult } from '../lib/runCode'
import Mascot from '../components/Mascot'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

function formatValue(value: unknown): string {
  if (typeof value === 'string') return `"${value}"`
  if (value === undefined) return 'undefined'
  try {
    const text = JSON.stringify(value)
    if (text === undefined) return String(value)
    return text.length > 160 ? `${text.slice(0, 157)}…` : text
  } catch {
    return String(value)
  }
}

function BugHunterCard({
  problem,
  solved,
  onSolve,
}: {
  problem: (typeof bugHunterProblems)[number]
  solved: boolean
  onSolve: (problemId: number, xp: number) => void
}) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<RunResult | null>(null)
  const [justFixed, setJustFixed] = useState(false)
  const [code, setCode] = useState(() => problem.buggyCode)
  const [mascotMood, setMascotMood] = useState<
    'happy' | 'thinking' | 'sad' | 'celebrating'
  >('happy')

  const jsStorageKey = `dsa-quest-bug-hunter-${problem.id}`
  const allPassed =
    !!result?.ok && result.results.length > 0 && result.results.every((test) => test.pass)
  const passedCount = result?.results.filter((test) => test.pass).length ?? 0

  const totalBugs = problem.buggyCode.split('\n').filter((line) => line.includes('BUG')).length

  useEffect(() => {
    try {
      window.localStorage.setItem(jsStorageKey, code)
    } catch {
      // Ignore storage failures
    }
  }, [jsStorageKey, code])

  useEffect(() => {
    if (allPassed && result && !solved) {
      setMascotMood('celebrating')
      setTimeout(() => setMascotMood('happy'), 2000)
    }
  }, [allPassed, result, solved])

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(code)
      ok = true
    } catch {
      const area = document.createElement('textarea')
      area.value = code
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      document.body.removeChild(area)
    }
    setCopied('code')
    if (ok) window.setTimeout(() => setCopied(null), 1600)
  }

  const handleRun = async () => {
    if (running) return
    setRunning(true)
    setResult(null)
    setJustFixed(false)
    setMascotMood('thinking')

    const tests = problem.tests.map((t) => ({
      label: t.label,
      run: t.run,
      expected: t.expected,
    }))
    const outcome = await runStriverTests(code, tests)
    setResult(outcome)
    setRunning(false)
    setMascotMood('happy')

    const success =
      outcome.ok && outcome.results.length > 0 && outcome.results.every((test) => test.pass)
    if (success && !solved) {
      onSolve(problem.id, problem.xp)
      setJustFixed(true)
      celebrate(100, 0.4)
    } else if (!success && !solved) {
      setMascotMood('sad')
      setTimeout(() => setMascotMood('happy'), 1500)
    }
  }

  const handleReset = () => {
    setCode(problem.buggyCode)
    setResult(null)
    setJustFixed(false)
    setMascotMood('happy')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault()
      const el = event.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      setCode((current) => current.slice(0, start) + '  ' + current.slice(end))
      window.requestAnimationFrame(() => {
        el.selectionStart = start + 2
        el.selectionEnd = start + 2
      })
      return
    }
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      void handleRun()
    }
  }

  return (
    <article className={`card overflow-hidden ${solved ? 'border-mint-200' : ''}`}>
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-coral-100 bg-coral-50 font-mono text-xs font-black text-coral-700">
            🐛
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://takeuforward.org/practice/dsa"
                target="_blank"
                rel="noreferrer"
                className="font-display text-lg font-semibold leading-tight text-ink underline-offset-4 transition hover:text-coral-700 hover:underline"
              >
                {problem.title} <span className="text-sm">↗</span>
              </a>
              <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ +{problem.xp} XP
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-ink/85">
              {problem.summary}
            </p>
            <button
              type="button"
              onClick={() => {
                setJustFixed(false)
                setOpen((value) => !value)
              }}
              className={`mt-2 inline-flex items-center gap-1 rounded-full border-2 px-2 py-0.5 text-[11px] font-black transition ${
                solved
                  ? 'border-mint-300 bg-mint-100 text-mint-700'
                  : 'border-coral-100 bg-white text-ink-soft hover:border-coral-200 hover:text-coral-700'
              }`}
            >
              {solved ? '✓ Bug fixed' : '○ Find the bug'}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <Mascot className="w-12 h-12 shrink-0" mood={mascotMood} />
        </div>

        <div className="mt-3 space-y-1.5 rounded-xl border-2 border-coral-100 bg-coral-50 p-3">
          {problem.tests.map((test, index) => (
            <div
              key={index}
              className="grid gap-x-2 gap-y-0.5 font-mono text-[11px] leading-relaxed text-ink/80 sm:grid-cols-[auto_1fr]"
            >
              <span className="font-black text-coral-600">Test</span>
              <span className="break-all">{test.label}</span>
            </div>
          ))}
        </div>

        {open && (
          <div className="animate-fade-up border-t-2 border-coral-100 bg-coral-50/20 p-4 sm:p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-semibold">
              <span aria-hidden>🔍</span> Spot the bug
            </h4>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-ink/85">
              The code below has {totalBugs} deliberate bug{totalBugs !== 1 ? 's' : ''}.
              Fix it so all tests pass.
            </p>

            <div className="mt-4 overflow-hidden rounded-2xl border-2 border-[#3a2b5c] bg-[#241b3a] p-4">
              <textarea
                value={code}
                onChange={(event) => setCode(event.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                aria-label={`Buggy code for ${problem.title}`}
                className="block min-h-56 w-full resize-y bg-transparent px-0 font-mono text-[12px] leading-relaxed outline-none text-[#ede7ff] caret-coral-300 sm:text-[13px]"
              />
              <div className="flex items-center gap-2 border-t border-white/10 px-2 py-2">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => void handleRun()}
                  disabled={running}
                >
                  {running ? '⏳ Running…' : '▶ Run tests'}
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                  ↺ Reset
                </button>
                <button
                  type="button"
                  onClick={() => void copy()}
                  disabled={!code}
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition ${
                    copied === 'code'
                      ? 'bg-mint-400 text-white'
                      : 'bg-white/10 text-white/60 border border-white/10 hover:bg-white/20'
                  }`}
                >
                  {copied === 'code' ? '✓ Copied' : 'Copy'}
                </button>
                <span className="ml-auto text-[11px] font-bold text-coral-400">
                  Hint: {problem.hint}
                </span>
              </div>
            </div>

            {result?.error && (
              <div className="mt-3 rounded-2xl border-2 border-coral-200 bg-coral-50 p-3 text-sm font-bold text-coral-600">
                {result.error}
              </div>
            )}

            {result && result.results.length > 0 && (
              <div className="mt-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-black uppercase tracking-wider text-ink-soft">
                    Test results
                  </p>
                  <span
                    className={`pill ${
                      allPassed ? 'bg-mint-100 text-mint-700' : 'bg-white text-ink-soft'
                    }`}
                  >
                    {passedCount} / {result.results.length} passing
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {result.results.map((test, index) => (
                    <li
                      key={`${test.label}-${index}`}
                      className={`rounded-xl border-2 p-2.5 text-sm ${
                        test.pass ? 'border-mint-200 bg-mint-50' : 'border-coral-200 bg-coral-50'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 font-bold">
                        <span aria-hidden>{test.pass ? '✅' : '❌'}</span>
                        <span className="font-mono text-xs">{test.label}</span>
                        <span
                          className={`ml-auto text-[10px] font-black uppercase tracking-wider ${
                            test.pass ? 'text-mint-700' : 'text-coral-600'
                          }`}
                        >
                          {test.pass ? 'passed' : 'failed'}
                        </span>
                      </div>
                      {!test.pass && (
                        <div className="mt-1 space-y-0.5 font-mono text-[11px] font-semibold text-ink/70">
                          {test.error ? (
                            <p className="break-all text-coral-600">error: {test.error}</p>
                          ) : (
                            <>
                              <p className="break-all">
                                expected: {formatValue(test.expected)}
                              </p>
                              <p className="break-all">got: {formatValue(test.actual)}</p>
                            </>
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>

                {allPassed && (
                  <div className="animate-pop mt-3 rounded-2xl border-2 border-mint-300 bg-mint-100 p-3 text-sm font-bold text-mint-700">
                    🎉 All {result.results.length} tests passed! You fixed the bug!{' '}
                    {justFixed ? `+${problem.xp} XP earned.` : 'Nice debugging.'}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function BugHunterPage() {
  const { data, solveBugHunter } = useProgress()
  const solved = new Set(data.bugHunterSolved)

  const solvedTotal = solved.size
  const totalPercent = Math.round((solvedTotal / bugHunterProblems.length) * 100)

  return (
    <div className="pb-6">
      <section className="pt-8">
        <div className="card relative overflow-hidden border-coral-200">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-coral-200/50 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-grape-200/40 blur-3xl" />
          </div>

          <div className="relative p-5 sm:p-8">
            <span className="pill border-2 border-coral-200 bg-coral-50 text-coral-600">
              🐛 Debug Dojo
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Bug Hunter
              <span className="block text-xl text-grape-600 sm:text-2xl">Find and fix the bugs</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Each problem has deliberately buggy code. Your job: spot the error, fix it, and make
              all tests pass. Earn bonus XP for every bug you squash.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                🧩 {bugHunterProblems.length} bugs to fix
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                ✅ {solvedTotal} fixed
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ {totalPercent}% complete
              </span>
            </div>

            <div className="mt-4 max-w-xl">
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-ink-soft">
                <span>Bug Hunter progress</span>
                <span>{solvedTotal} / {bugHunterProblems.length} · {totalPercent}%</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-2 border-grape-100 bg-grape-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-coral-400 to-grape-400 transition-all duration-500"
                  style={{ width: `${totalPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-6">
        {bugHunterProblems.map((problem) => (
          <BugHunterCard
            key={problem.id}
            problem={problem}
            solved={solved.has(problem.id)}
            onSolve={(id, xp) => {
              solveBugHunter(id, xp)
            }}
          />
        ))}
      </section>

      <section className="mt-10">
        <div className="card flex flex-col gap-3 border-coral-100 bg-coral-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold">Want more debugging?</p>
            <p className="text-sm font-semibold text-ink-soft">
              Try the Striver sheet to practice writing correct code from scratch.
            </p>
          </div>
          <a href="/striver" className="btn btn-ghost btn-sm self-start sm:self-auto">
            🎯 Open Striver sheet
          </a>
        </div>
      </section>
    </div>
  )
}
