import { useEffect, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { CodeChallenge } from '../types'
import { celebrate } from '../lib/confetti'
import { useProgress, XP_PER_CHALLENGE } from '../lib/progress'
import { runChallenge } from '../lib/runCode'
import type { RunResult } from '../lib/runCode'

function formatValue(value: unknown): string {
  if (typeof value === 'string') return `"${value}"`
  if (value === undefined) return 'undefined'
  try {
    const text = JSON.stringify(value)
    if (text === undefined) return String(value)
    return text.length > 140 ? `${text.slice(0, 137)}…` : text
  } catch {
    return String(value)
  }
}

interface CodeChallengeProps {
  lessonId: string
  challenge: CodeChallenge
}

export default function CodeChallenge({ lessonId, challenge }: CodeChallengeProps) {
  const { data, completeChallenge } = useProgress()
  const storageKey = `dsa-quest-code-${lessonId}`
  const [code, setCode] = useState(() => {
    try {
      return window.localStorage.getItem(storageKey) ?? challenge.starter
    } catch {
      return challenge.starter
    }
  })
  const [result, setResult] = useState<RunResult | null>(null)
  const [running, setRunning] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [justEarned, setJustEarned] = useState(false)

  const passed = data.challenges.includes(lessonId)
  const allPassed =
    !!result?.ok && result.results.length > 0 && result.results.every((test) => test.pass)
  const passedCount = result?.results.filter((test) => test.pass).length ?? 0

  useEffect(() => {
    try {
      if (code === challenge.starter) {
        window.localStorage.removeItem(storageKey)
      } else {
        window.localStorage.setItem(storageKey, code)
      }
    } catch {
      // Code still works this session if storage is unavailable.
    }
  }, [storageKey, code, challenge.starter])

  const handleRun = async () => {
    if (running) return
    setRunning(true)
    setResult(null)

    const outcome = await runChallenge(code, challenge)
    setResult(outcome)
    setRunning(false)

    const success =
      outcome.ok && outcome.results.length > 0 && outcome.results.every((test) => test.pass)
    if (success && !passed) {
      completeChallenge(lessonId)
      setJustEarned(true)
      celebrate(110, 0.45)
    }
  }

  const handleReset = () => {
    if (
      code !== challenge.starter &&
      !window.confirm('Replace your code with the starter code?')
    ) {
      return
    }
    setCode(challenge.starter)
    setResult(null)
    setJustEarned(false)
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
    <section className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
            Bonus round
          </p>
          <h2 className="text-2xl">Code challenge</h2>
        </div>
        <div className="flex items-center gap-2">
          {passed && (
            <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
              ✓ Completed
            </span>
          )}
          <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
            ⚡ +{XP_PER_CHALLENGE} XP
          </span>
        </div>
      </div>

      <div className="card mt-3 overflow-hidden">
        <div className="border-b-2 border-grape-100 bg-grape-50/50 p-5">
          <p className="text-sm font-semibold leading-relaxed text-ink/85">{challenge.prompt}</p>
        </div>

        <div className="p-4 sm:p-5">
          <div className="overflow-hidden rounded-2xl border-2 border-[#3a2b5c] bg-[#241b3a]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-coral-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-sun-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint-400" />
              <span className="ml-2 font-mono text-[11px] font-bold text-grape-200/70">
                challenge.js
              </span>
              <span className="ml-auto rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-grape-100">
                JavaScript
              </span>
            </div>
            <textarea
              value={code}
              onChange={(event) => setCode(event.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              aria-label={`Code editor for ${challenge.functionName}`}
              className="block min-h-56 w-full resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-relaxed text-[#ede7ff] caret-sun-300 outline-none sm:text-sm"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-mint btn-sm"
              onClick={() => void handleRun()}
              disabled={running}
            >
              {running ? '⏳ Running tests…' : '▶ Run tests'}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowHint((value) => !value)}
            >
              {showHint ? '🙈 Hide hint' : '💡 Hint'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
              ↺ Reset code
            </button>
            <span className="ml-auto text-[11px] font-semibold text-ink-soft">
              Runs safely in your browser · Ctrl/⌘ + Enter
            </span>
          </div>

          {showHint && (
            <div className="animate-fade-up mt-3 rounded-2xl border-2 border-sun-200 bg-sun-50 p-4 text-sm font-semibold text-ink/85">
              <span className="font-black text-sun-600">Hint: </span>
              {challenge.hint}
            </div>
          )}

          {result?.error && (
            <div className="mt-4 rounded-2xl border-2 border-coral-200 bg-coral-50 p-4 text-sm font-bold text-coral-600">
              {result.error}
            </div>
          )}

          {result && result.results.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[11px] font-black uppercase tracking-wider text-ink-soft">
                  Test results
                </p>
                <span
                  className={`pill ${
                    allPassed ? 'bg-mint-100 text-mint-700' : 'bg-grape-50 text-ink-soft'
                  }`}
                >
                  {passedCount} / {result.results.length} passing
                </span>
              </div>
              <ul className="space-y-2">
                {result.results.map((test, index) => (
                  <li
                    key={`${test.label}-${index}`}
                    className={`rounded-xl border-2 p-3 text-sm ${
                      test.pass
                        ? 'border-mint-200 bg-mint-50'
                        : 'border-coral-200 bg-coral-50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 font-bold">
                      <span aria-hidden>{test.pass ? '✅' : '❌'}</span>
                      <span className="font-mono text-xs sm:text-sm">{test.label}</span>
                      <span
                        className={`ml-auto text-[11px] font-black uppercase tracking-wider ${
                          test.pass ? 'text-mint-700' : 'text-coral-600'
                        }`}
                      >
                        {test.pass ? 'passed' : 'failed'}
                      </span>
                    </div>
                    {!test.pass && (
                      <div className="mt-1.5 space-y-0.5 font-mono text-[11px] font-semibold text-ink/70">
                        {test.error ? (
                          <p className="text-coral-600">error: {test.error}</p>
                        ) : (
                          <>
                            <p className="break-all">expected: {formatValue(test.expected)}</p>
                            <p className="break-all">got: {formatValue(test.actual)}</p>
                          </>
                        )}
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              {allPassed && (
                <div className="animate-pop mt-3 rounded-2xl border-2 border-mint-300 bg-mint-100 p-4 text-sm font-bold text-mint-700">
                  🎉 All {result.results.length} tests passed!{' '}
                  {justEarned
                    ? `+${XP_PER_CHALLENGE} XP added to your quest.`
                    : 'Challenge complete — nice work.'}
                </div>
              )}

              {result.logs.length > 0 && (
                <div className="mt-3 rounded-xl bg-[#241b3a] p-3 font-mono text-xs text-grape-100">
                  <p className="mb-1 text-[10px] font-black uppercase tracking-wider text-grape-300">
                    console
                  </p>
                  {result.logs.map((line, index) => (
                    <p key={index} className="break-all">
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
