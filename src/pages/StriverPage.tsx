import { useMemo, useState } from 'react'
import StriverProblemCard from '../components/StriverProblemCard'
import PatternQuiz from '../components/PatternQuiz'

const PATTERN_ID_MAP: Record<string, string> = {
  'Linear Scan': 'linear-scan',
  'Two Pointers': 'two-pointers',
  'Hashing & Prefix Sums': 'hashing',
  'Binary Search': 'binary-search',
  'Sliding Window': 'sliding-window',
  'Subsets & Combinations': 'recursion-backtracking',
  'Fast & Slow Pointers': 'linked-list',
  'Monotonic Stack / Queue': 'stack-queue',
  'Greedy': 'greedy',
  'Heap / Priority Queue': 'heaps',
  'BFS': 'binary-trees',
  'Insertion': 'bst',
  'BFS / DFS': 'graphs',
  'State Transition DP': 'dp',
  'Trie': 'tries',
  'String Matching': 'strings',
  'Bit Manipulation': 'bit-manipulation',
  'Number Theory': 'mathematics'
}
import {
  moduleProblemCount,
  striverCount,
  striverModuleCount,
  striverModules,
  striverProblems,
} from '../data/striver'
import { striverXpFor, useProgress } from '../lib/progress'
import type { StriverDifficulty } from '../types'

const FILTERS: Array<'all' | StriverDifficulty> = ['all', 'Basic', 'Core', 'Pro']
const DIFFICULTY_BY_ID = new Map(
  striverProblems.map((problem) => [problem.id, problem.difficulty]),
)

export default function StriverPage() {
  const { data, toggleStriverSolved } = useProgress()
  const [selectedId, setSelectedId] = useState(striverModules[0].id)
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<'all' | StriverDifficulty>('all')

  const solved = useMemo(() => new Set(data.striverSolved), [data.striverSolved])
  const selected = striverModules.find((module) => module.id === selectedId) ?? striverModules[0]

  const sheetXp = data.striverRewarded.reduce((total, id) => {
    const level = DIFFICULTY_BY_ID.get(id)
    return level ? total + striverXpFor(level) : total
  }, 0)

  const solvedTotal = solved.size
  const totalPercent = Math.round((solvedTotal / striverCount) * 100)

  const filteredPatterns = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return selected.patterns
      .map((pattern) => ({
        name: pattern.name,
        problems: pattern.problems.filter((problem) => {
          if (difficulty !== 'all' && problem.difficulty !== difficulty) return false
          if (!needle) return true
          const haystack = `${problem.title} ${problem.summary} ${pattern.name}`.toLowerCase()
          return haystack.includes(needle)
        }),
      }))
      .filter((pattern) => pattern.problems.length > 0)
  }, [selected, query, difficulty])

  const visibleCount = filteredPatterns.reduce(
    (total, pattern) => total + pattern.problems.length,
    0,
  )
  const moduleTotal = moduleProblemCount(selected)
  const moduleSolved = selected.patterns
    .flatMap((pattern) => pattern.problems)
    .filter((problem) => solved.has(problem.id)).length

  return (
    <div className="pb-6">
      <section className="pt-8">
        <div className="card relative overflow-hidden border-grape-200">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sun-200/50 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-grape-200/40 blur-3xl" />
          </div>

          <div className="relative p-5 sm:p-8">
            <span className="pill border-2 border-coral-200 bg-coral-50 text-coral-600">
              🎯 Interview prep
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Striver&rsquo;s 180
              <span className="block text-xl text-grape-600 sm:text-2xl">Master DSA Patterns</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              All {striverCount} problems from Striver&rsquo;s pattern sheet, organised into{' '}
              {striverModuleCount} modules. Every problem has a plain-English approach, a complete
              JavaScript solution, complexity notes and a direct practice link.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                📚 {striverModuleCount} modules
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                🧩 {striverCount} problems
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                ✅ {solvedTotal} solved
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ {sheetXp} XP earned
              </span>
              <span className="pill border-2 border-sky-200 bg-sky-50 text-sky-600">
                💻 Runnable JavaScript
              </span>
            </div>

            <div className="mt-4 max-w-xl">
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-ink-soft">
                <span>Sheet progress</span>
                <span>
                  {solvedTotal} / {striverCount} · {totalPercent}%
                </span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-2 border-grape-100 bg-grape-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-mint-400 to-grape-400 transition-all duration-500"
                  style={{ width: `${totalPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
              Pick a module
            </p>
            <h2 className="text-2xl">17 folders, one pattern at a time</h2>
          </div>
          <span className="text-xs font-bold text-ink-soft">
            Tap a module to open its problems
          </span>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {striverModules.map((module) => {
            const total = moduleProblemCount(module)
            const done = module.patterns
              .flatMap((pattern) => pattern.problems)
              .filter((problem) => solved.has(problem.id)).length
            const percent = total === 0 ? 0 : Math.round((done / total) * 100)
            const active = module.id === selected.id

            return (
              <button
                key={module.id}
                type="button"
                onClick={() => {
                  setSelectedId(module.id)
                  setQuery('')
                  setDifficulty('all')
                }}
                aria-pressed={active}
                className={`card card-hover flex flex-col gap-2 p-3 text-left transition ${
                  active ? 'border-grape-400 bg-grape-50/70' : ''
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden>
                    {module.emoji}
                  </span>
                  <span className="min-w-0 flex-1 font-display text-sm font-semibold leading-tight">
                    {module.name}
                  </span>
                  <span
                    className={`pill px-2 py-0.5 text-[10px] ${
                      done === total && total > 0
                        ? 'bg-mint-100 text-mint-700'
                        : 'bg-grape-50 text-grape-700'
                    }`}
                  >
                    {done}/{total}
                  </span>
                </span>
                <span className="h-1.5 overflow-hidden rounded-full bg-grape-100">
                  <span
                    className="block h-full rounded-full bg-mint-400 transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl" aria-hidden>
                {selected.emoji}
              </span>
              <h2 className="text-2xl">{selected.name}</h2>
            </div>
            <p className="mt-1 max-w-2xl font-semibold text-ink/80">{selected.blurb}</p>
          </div>
          <span
            className={`pill border-2 ${
              moduleSolved === moduleTotal
                ? 'border-mint-200 bg-mint-50 text-mint-700'
                : 'border-grape-100 bg-white text-ink-soft'
            }`}
          >
            {moduleSolved} / {moduleTotal} solved
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="striver-search">
            Search this module
          </label>
          <input
            id="striver-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search this module…"
            className="w-full rounded-xl border-2 border-grape-100 bg-white px-3 py-2 text-sm font-semibold text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-grape-300 sm:max-w-xs"
          />

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by difficulty">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setDifficulty(filter)}
                aria-pressed={difficulty === filter}
                className={`pill border-2 px-2.5 py-1 transition ${
                  difficulty === filter
                    ? 'border-grape-400 bg-grape-100 text-grape-700'
                    : 'border-grape-100 bg-white text-ink-soft hover:border-grape-200'
                }`}
              >
                {filter === 'all' ? 'All levels' : filter}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold text-ink-soft sm:ml-auto">
            Showing {visibleCount} of {moduleTotal}
          </span>
        </div>

        {filteredPatterns.length === 0 ? (
          <div className="card mt-4 border-dashed border-grape-200 bg-white/60 p-8 text-center">
            <p className="text-3xl" aria-hidden>
              🔍
            </p>
            <p className="mt-2 font-display text-lg font-semibold">No problems match that filter</p>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              Try a shorter search or switch the difficulty back to “All levels”.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-7">
            {filteredPatterns.map((pattern) => (
              <div key={pattern.name}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold">{pattern.name}</h3>
                  <span className="pill bg-grape-50 px-2 py-0.5 text-[10px] text-grape-700">
                    {pattern.problems.length}{' '}
                    {pattern.problems.length === 1 ? 'problem' : 'problems'}
                  </span>
                  <span className="h-0.5 min-w-8 flex-1 rounded-full bg-grape-100" />
                </div>

                <div className="mt-3 space-y-3">
                  {pattern.problems.map((problem) => (
                    <StriverProblemCard
                      key={problem.id}
                      problem={problem}
                      pattern={pattern.name}
                      solved={solved.has(problem.id)}
                      onToggleSolved={() =>
                        toggleStriverSolved(problem.id, problem.difficulty)
                      }
                    />
                  ))}
                </div>
                {PATTERN_ID_MAP[pattern.name] && (
                  <PatternQuiz patternId={PATTERN_ID_MAP[pattern.name]} />
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <div className="card flex flex-col gap-3 border-grape-100 bg-grape-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold">Ready to go deeper?</p>
            <p className="text-sm font-semibold text-ink-soft">
              Pair each problem with the matching lesson for an animated refresher.
            </p>
          </div>
          <a href="/#quest-map" className="btn btn-ghost btn-sm self-start sm:self-auto">
            🗺 Back to the quest map
          </a>
        </div>
      </section>
    </div>
  )
}
