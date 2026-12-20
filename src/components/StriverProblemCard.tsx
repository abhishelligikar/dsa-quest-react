import { useEffect, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { StriverLanguage, StriverProblem } from '../types'
import { celebrate } from '../lib/confetti'
import { striverXpFor } from '../lib/progress'
import { runStriverTests } from '../lib/runCode'
import StepVisualizer from './StepVisualizer'
import Mascot from './Mascot'
import ExplainBackCard from './ExplainBackCard'
import type { RunResult } from '../lib/runCode'
import { useProgress } from '../lib/progress'

const DIFFICULTY_STYLES: Record<StriverProblem['difficulty'], string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

const LANGUAGE_STYLES: Record<StriverLanguage, { label: string; color: string }> = {
  javascript: { label: 'JavaScript', color: 'border-mint-200 bg-mint-50 text-mint-700' },
  typescript: { label: 'TypeScript', color: 'border-sky-200 bg-sky-50 text-sky-600' },
  csharp: { label: 'C#', color: 'border-coral-200 bg-coral-50 text-coral-600' },
  python: { label: 'Python', color: 'border-sun-200 bg-sun-50 text-sun-600' },
}

const LANGUAGE_ORDER: StriverLanguage[] = [
  'javascript',
  'typescript',
  'csharp',
  'python',
]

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

/** Generate generic hints from the approach when per-problem hints are missing. */
function generateHints(problem: StriverProblem): string[] {
  const approach = problem.approach
  const firstSentence = approach.split(/[.!?]+/)[0]?.trim() || approach
  const difficulty = problem.difficulty

  return [
    `Gentle nudge: ${firstSentence}. Break it down into small steps.`,
    `Key idea: Think about what data structure or pattern fits best for a ${difficulty.toLowerCase()}-level problem like this.`,
    `Pseudocode outline: Read input → choose approach → iterate/compute → return result. Watch edge cases like empty input or single elements.`,
  ]
}

function problemHints(problem: StriverProblem): string[] {
  return problem.hints?.length ? problem.hints : generateHints(problem)
}

interface StriverProblemCardProps {
  problem: StriverProblem
  pattern: string
  solved: boolean
  onToggleSolved: () => void
}

function solutionForLanguage(
  problem: StriverProblem,
  language: StriverLanguage,
): string {
  switch (language) {
    case 'javascript':
      return problem.code
    case 'typescript':
      return problem.solutions?.find((s) => s.language === 'typescript')?.code ?? problem.code
    case 'csharp':
      return problem.solutions?.find((s) => s.language === 'csharp')?.code ?? ''
    case 'python':
      return problem.solutions?.find((s) => s.language === 'python')?.code ?? ''
    default:
      return problem.code
  }
}

export default function StriverProblemCard({
  problem,
  pattern,
  solved,
  onToggleSolved,
}: StriverProblemCardProps) {
  const { data, useHint, recordWrongAttempt, markFirstTrySolve, streakXpMultiplier, solveExplainBack, rateConceptUnderstanding } =
    useProgress()

  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<RunResult | null>(null)
  const [justEarned, setJustEarned] = useState(false)
  const [language, setLanguage] = useState<StriverLanguage>('javascript')
  const [hintLevel, setHintLevel] = useState(0) // 0 = none, 1, 2, 3
  const [mascotMood, setMascotMood] = useState<'happy' | 'thinking' | 'sad' | 'celebrating' | 'levelup'>('happy')
  const [firstAttempt, setFirstAttempt] = useState(true)
  const [conceptRating, setConceptRating] = useState<number>(() => {
    return data.conceptUnderstanding[problem.id] ?? 0
  })

  const jsStorageKey = `dsa-quest-striver-code-${problem.id}`
  const [jsCode, setJsCode] = useState(() => {
    try {
      return window.localStorage.getItem(jsStorageKey) ?? problem.code
    } catch {
      return problem.code
    }
  })

  const url = `https://takeuforward.org/practice/dsa/${problem.slug}`
  const tests = problem.tests ?? []
  const xp = striverXpFor(problem.difficulty)
  const multiplier = streakXpMultiplier()
  const bonusXp = Math.round(xp * multiplier)
  const allPassed =
    !!result?.ok && result.results.length > 0 && result.results.every((test) => test.pass)
  const passedCount = result?.results.filter((test) => test.pass).length ?? 0

  const currentCode = solutionForLanguage(problem, language)
  const runnable = language === 'javascript'
  const hints = problemHints(problem)
  const hintXpCost = 2

  useEffect(() => {
    if (language !== 'javascript') return
    try {
      if (jsCode === problem.code) {
        window.localStorage.removeItem(jsStorageKey)
      } else {
        window.localStorage.setItem(jsStorageKey, jsCode)
      }
    } catch {
      // The editor still works for this session if storage is unavailable.
    }
  }, [jsStorageKey, jsCode, problem.code, language])

  useEffect(() => {
    if (allPassed && result && !solved) {
      setMascotMood('celebrating')
      setTimeout(() => setMascotMood('happy'), 2000)
    }
  }, [allPassed, result, solved])

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(currentCode)
      ok = true
    } catch {
      const area = document.createElement('textarea')
      area.value = currentCode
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
    setCopied(language)
    if (ok) window.setTimeout(() => setCopied(null), 1600)
  }

  const handleRun = async () => {
    if (running || tests.length === 0 || language !== 'javascript') return
    setRunning(true)
    setResult(null)
    setJustEarned(false)
    setFirstAttempt(false)
    setMascotMood('thinking')

    const outcome = await runStriverTests(jsCode, tests)
    setResult(outcome)
    setRunning(false)
    setMascotMood('happy')

    const success =
      outcome.ok && outcome.results.length > 0 && outcome.results.every((test) => test.pass)
    if (success && !solved) {
      onToggleSolved()
      setJustEarned(true)
      if (firstAttempt) markFirstTrySolve(`striver-${problem.id}`)
      celebrate(110, 0.4)
    } else if (!success && !solved) {
      recordWrongAttempt(`striver-${problem.id}`)
      setMascotMood('sad')
      setTimeout(() => setMascotMood('happy'), 1500)
    }
  }

  const handleReset = () => {
    if (jsCode !== problem.code && !window.confirm('Replace your code with the solution?')) {
      return
    }
    setJsCode(problem.code)
    setResult(null)
    setJustEarned(false)
    setHintLevel(0)
    setFirstAttempt(true)
    setMascotMood('happy')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault()
      const el = event.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      setJsCode((current) => current.slice(0, start) + '  ' + current.slice(end))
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

  const revealHint = () => {
    if (hintLevel >= hints.length) return
    const used = useHint(`striver-${problem.id}`)
    if (used) {
      setHintLevel((prev) => prev + 1)
      setMascotMood('thinking')
      setTimeout(() => setMascotMood('happy'), 1000)
    }
  }

  return (
    <article className={`card overflow-hidden ${solved ? 'border-mint-200' : ''}`}>
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-grape-100 bg-grape-50 font-mono text-xs font-black text-grape-700">
            #{problem.id}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-lg font-semibold leading-tight text-ink underline-offset-4 transition hover:text-grape-700 hover:underline">
                {problem.title} <span className="text-sm">↗</span>
              </span>
              <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
              <span className="pill border-2 border-coral-100 bg-coral-50 text-coral-700 font-bold">
                📍 {pattern}
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ +{bonusXp} XP{multiplier > 1 ? ` (${multiplier}× streak)` : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setJustEarned(false)
                onToggleSolved()
              }}
              aria-pressed={solved}
              className={`mt-2 inline-flex items-center gap-1 rounded-full border-2 px-2 py-0.5 text-[11px] font-black transition ${
                solved
                  ? 'border-mint-300 bg-mint-100 text-mint-700'
                  : 'border-grape-100 bg-white text-ink-soft hover:border-mint-200 hover:text-mint-700'
              }`}
            >
              {solved ? '✓ Solved' : '○ Mark solved'}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <Mascot className="w-12 h-12 shrink-0" mood={mascotMood} />
        </div>

        <p className="mt-3 text-sm font-semibold leading-relaxed text-ink/85">{problem.summary}</p>

        {problem.pitfall && (
          <div className="mt-2 rounded-xl border-2 border-coral-200 bg-coral-50 p-3">
            <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-coral-700">
              ⚠️ Watch out
            </p>
            <p className="text-sm font-semibold leading-relaxed text-ink/85">
              {problem.pitfall}
            </p>
          </div>
        )}

        <div className="mt-3 space-y-1.5 rounded-xl border-2 border-grape-100 bg-cream/50 p-3">
          {problem.examples.map((example, index) => (
            <div
              key={index}
              className="grid gap-x-2 gap-y-0.5 font-mono text-[11px] leading-relaxed text-ink/80 sm:grid-cols-[auto_1fr]"
            >
              <span className="font-black text-grape-600">Input</span>
              <span className="break-all">{example.input}</span>
              <span className="font-black text-mint-700">Output</span>
              <span className="break-all">{example.output}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <a href={url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            Practice on takeUforward ↗
          </a>
          <button
            type="button"
            className={`btn btn-sm ${open ? 'btn-ghost' : 'btn-primary'}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            {open ? '🙈 Hide solution' : '💡 Solution & tests'}
          </button>
          <button
            type="button"
            disabled={hintLevel >= hints.length}
            onClick={revealHint}
            className={`btn btn-sm btn-ghost ${hintLevel >= hints.length ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            💡 Hint {hintLevel + 1}/{hints.length} (-{hintXpCost} XP)
          </button>
          <span className="ml-auto text-[11px] font-bold text-ink-soft">
            {problem.time} time · {problem.space} space
          </span>
        </div>

        {hintLevel > 0 && (
          <div className="mt-3 rounded-xl border-2 border-sky-200 bg-sky-50 p-3">
            <p className="mb-2 text-[11px] font-black uppercase tracking-wider text-sky-700">
              💡 Hint {hintLevel}
            </p>
            <p className="text-sm font-semibold leading-relaxed text-ink/85">
              {hints[hintLevel - 1]}
            </p>
          </div>
        )}

        {open && (
          <div className="animate-fade-up border-t-2 border-grape-100 bg-grape-50/30 p-4 sm:p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-semibold">
              <span aria-hidden>🧠</span> How it works
            </h4>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-ink/85">
              {problem.approach}
            </p>

            {problem.explanation && (
              <div className="mt-4 rounded-xl border-2 border-sun-200 bg-sun-50 p-3">
                <p className="mb-2 text-[11px] font-black uppercase tracking-wider text-sun-700">
                  📖 Detailed explanation
                </p>
                <p className="text-sm font-semibold leading-relaxed text-ink/85">
                  {problem.explanation}
                </p>
              </div>
            )}

            {problem.animation && (
              <div className="mt-4 rounded-xl border-2 border-mint-200 bg-mint-50 p-3">
                <p className="mb-2 text-[11px] font-black uppercase tracking-wider text-mint-700">
                  🎬 Step-by-step animation
                </p>
                <StepVisualizer
                  title={problem.animation.title}
                  steps={problem.animation.steps}
                  stepDelay={700}
                />
              </div>
            )}

            <div className="mt-4 overflow-hidden rounded-2xl border-2 border-[#3a2b5c] bg-[#241b3a]">
              {/* Language tabs */}
              <div className="flex border-b border-white/10 px-4 py-2 overflow-x-auto scrollbar-hide">
                {LANGUAGE_ORDER.map((lang) => {
                  const hasSolution =
                    lang === 'javascript' ||
                    !!problem.solutions?.find((s) => s.language === lang)
                  if (!hasSolution) return null
                  const style = LANGUAGE_STYLES[lang]
                  const active = language === lang
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      aria-pressed={active}
                      className={`shrink-0 px-3 py-1.5 text-xs font-bold rounded-t-lg transition-all ${
                        active
                          ? style
                          : 'border-transparent bg-white/5 text-white/50 hover:border-white/20 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {style.label}
                    </button>
                  )
                })}
              </div>

              <div className="px-4 py-3">
                <textarea
                  value={currentCode}
                  onChange={
                    language === 'javascript'
                      ? (event) => setJsCode(event.target.value)
                      : undefined
                  }
                  onKeyDown={language === 'javascript' ? handleKeyDown : undefined}
                  readOnly={language !== 'javascript'}
                  spellCheck={false}
                  aria-label={`Solution for ${problem.title} in ${LANGUAGE_STYLES[language].label}`}
                  className={`block min-h-56 w-full resize-y bg-transparent px-0 font-mono text-[12px] leading-relaxed outline-none sm:text-[13px] ${
                    language === 'javascript'
                      ? 'text-[#ede7ff] caret-sun-300'
                      : 'text-white/70 select-text'
                  }`}
                />
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider text-white/40`}>
                  {LANGUAGE_STYLES[language].label}
                </span>
                <span className={`ml-auto text-[10px] font-bold ${
                  runnable ? 'text-mint-400' : 'text-white/50'
                }`}>
                  {runnable ? 'Runnable · tests run here' : 'Reference only'}
                </span>
                <button
                  type="button"
                  onClick={() => void copy()}
                  disabled={!currentCode}
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition ${
                    copied === language
                      ? 'bg-mint-400 text-white'
                      : 'bg-white/10 text-white/60 border border-white/10 hover:bg-white/20'
                  }`}
                >
                  {copied === language ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              {runnable && (
                <>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-mint btn-sm"
                      onClick={() => void handleRun()}
                      disabled={running || tests.length === 0}
                    >
                      {running ? '⏳ Running tests…' : '▶ Run tests'}
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                      ↺ Reset code
                    </button>
                    {tests.length === 0 && (
                      <span className="text-xs font-bold text-ink-soft">Tests coming soon</span>
                    )}
                    <span className="ml-auto text-[11px] font-semibold text-ink-soft">
                      Edit the solution, then run it · Ctrl/⌘ + Enter
                    </span>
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
                              test.pass
                                ? 'border-mint-200 bg-mint-50'
                                : 'border-coral-200 bg-coral-50'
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
                          🎉 All {result.results.length} tests passed!{' '}
                          {justEarned
                            ? `+${bonusXp} XP added and the problem is marked solved.`
                            : 'Nice work — keep experimenting.'}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="pill border-2 border-sky-200 bg-sky-50 text-sky-600">
                  ⏱ Time {problem.time}
                </span>
                <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                  💾 Space {problem.space}
                </span>
                <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                  {tests.length} {tests.length === 1 ? 'test case' : 'test cases'}
                </span>
              </div>

              <p className="mt-3 rounded-xl border-2 border-sun-200 bg-sun-50 px-3 py-2 text-sm font-semibold leading-relaxed text-ink/85">
                <span className="font-black text-sun-600">Takeaway: </span>
                {problem.takeaway}
              </p>

              {solved && (
                <ExplainBackCard
                  problem={{
                    id: problem.id,
                    title: problem.title,
                    difficulty: problem.difficulty,
                    approach: problem.approach,
                  }}
                  solved={solved}
                  soundEnabled={data.soundEnabled}
                  onSolve={(id, xp) => solveExplainBack(id, xp)}
                />
              )}

              {solved && (
                <div className="mt-4 rounded-xl border-2 border-sky-200 bg-sky-50 p-3">
                  <p className="mb-2 text-[11px] font-black uppercase tracking-wider text-sky-700">
                    📊 Rate your understanding
                  </p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          setConceptRating(star)
                          rateConceptUnderstanding(problem.id, star)
                        }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-all ${
                          conceptRating >= star
                            ? 'bg-sky-400 text-white'
                            : 'bg-white text-sky-400 border border-sky-300 hover:bg-sky-200'
                        }`}
                      >
                        {star}
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-ink-soft">
                      {conceptRating > 0 ? `Rated ${conceptRating}/5` : 'Tap to rate'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
          )}
        </div>
      </article>
    )
  }
