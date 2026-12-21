import { useMemo, useState } from 'react'
import { NEETCODE_250 } from '../data/neetcode'
import NeetCodeProblemCard from '../components/NeetCodeProblemCard'
import { neetcodeXpFor, useProgress } from '../lib/progress'
import type { Difficulty } from '../types'

const FILTERS: Array<'all' | Difficulty> = ['all', 'Easy', 'Medium', 'Hard']

export default function NeetCodePage() {
  const { data, toggleNeetcodeSolved } = useProgress()
  const problems = NEETCODE_250

  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<'all' | Difficulty>('all')

  const solved = useMemo(() => new Set(data.neetcodeSolved), [data.neetcodeSolved])

  const totalCount = problems.length
  const easyCount = problems.filter((p) => p.difficulty === 'Easy').length
  const mediumCount = problems.filter((p) => p.difficulty === 'Medium').length
  const hardCount = problems.filter((p) => p.difficulty === 'Hard').length

  const solvedTotal = solved.size
  const totalPercent = Math.round((solvedTotal / totalCount) * 100)

  const sheetXp = problems.reduce((total, p) => {
    if (solved.has(p.id)) return total + neetcodeXpFor(p.difficulty)
    return total
  }, 0)

  const categories = [...new Set(problems.map((p) => p.category))]

  // Build category data with problem lists and progress
  const categoryData = useMemo(
    () =>
      categories.map((cat) => {
        const catProblems = problems.filter((p) => p.category === cat)
        const done = catProblems.filter((p) => solved.has(p.id)).length
        return {
          name: cat,
          problems: catProblems,
          total: catProblems.length,
          done,
          percent: catProblems.length === 0 ? 0 : Math.round((done / catProblems.length) * 100),
        }
      }),
    [problems, solved],
  )

  const filteredCategories = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return categoryData
      .map((cat) => ({
        ...cat,
        problems: cat.problems.filter((problem) => {
          if (difficulty !== 'all' && problem.difficulty !== difficulty) return false
          if (!needle) return true
          const haystack = `${problem.title} ${problem.summary} ${cat.name}`.toLowerCase()
          return haystack.includes(needle)
        }),
      }))
      .filter((cat) => cat.problems.length > 0)
  }, [categoryData, query, difficulty])

  const visibleCount = filteredCategories.reduce(
    (total, cat) => total + cat.problems.length,
    0,
  )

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
              🔵 NeetCode 250
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              NeetCode 250 Practice
              <span className="block text-xl text-grape-600 sm:text-2xl">
                Master DSA with the NeetCode 150/250 list
              </span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              All {totalCount} NeetCode problems organised by category. Mark problems as solved,
              track your XP, and practise on LeetCode, NeetCode, or takeUforward.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                📂 {categories.length} categories
              </span>
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                🧩 {totalCount} problems
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                ✅ {solvedTotal} solved
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ {sheetXp} XP earned
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                ✅ {easyCount} Easy
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                📊 {mediumCount} Medium
              </span>
              <span className="pill border-2 border-coral-200 bg-coral-50 text-coral-700">
                🔥 {hardCount} Hard
              </span>
            </div>

            <div className="mt-4 max-w-xl">
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-ink-soft">
                <span>Sheet progress</span>
                <span>{solvedTotal} / {totalCount} · {totalPercent}%</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-2 border-grape-100 bg-grape-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sun-400 to-coral-400 transition-all duration-500"
                  style={{ width: `${totalPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-sun-600">
              Pick a category
            </p>
            <h2 className="text-2xl">Practise by topic</h2>
          </div>
          <span className="text-xs font-bold text-ink-soft">
            Tap a category to see its problems
          </span>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {categoryData.map((cat) => {
            return (
              <button
                key={cat.name}
                type="button"
                className={`card card-hover flex flex-col gap-2 p-3 text-left transition-all border-grape-100 hover:border-sun-300 hover:shadow-sm`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden>
                    {cat.percent === 100 && cat.total > 0 ? '✅' : '📂'}
                  </span>
                  <span className="min-w-0 flex-1 font-display text-sm font-semibold leading-tight">
                    {cat.name}
                  </span>
                  <span
                    className={`pill px-2 py-0.5 text-[10px] ${
                      cat.done === cat.total && cat.total > 0
                        ? 'bg-mint-100 text-mint-700'
                        : 'bg-grape-50 text-grape-700'
                    }`}
                  >
                    {cat.done} / {cat.total}
                  </span>
                </span>
                <span className="h-1.5 overflow-hidden rounded-full bg-grape-100">
                  <span
                    className="block h-full rounded-full bg-sun-400 transition-all duration-300"
                    style={{ width: `${cat.percent}%` }}
                  />
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl" aria-hidden>
              🧩
            </span>
            <h2 className="text-2xl">All Problems</h2>
          </div>
          <span
            className={`pill border-2 ${
              solvedTotal === totalCount
                ? 'border-mint-200 bg-mint-50 text-mint-700'
                : 'border-grape-100 bg-white text-ink-soft'
            }`}
          >
            {solvedTotal} / {totalCount} solved
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="neetcode-search">Search problems</label>
          <input
            id="neetcode-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search problems or category…"
            className="w-full rounded-xl border-2 border-grape-100 bg-white px-3 py-2 text-sm font-semibold text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-sun-300 sm:max-w-xs"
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
                    ? 'border-sun-400 bg-sun-100 text-sun-700'
                    : 'border-grape-100 bg-white text-ink-soft hover:border-grape-200'
                }`}
              >
                {filter === 'all' ? 'All levels' : filter}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold text-ink-soft sm:ml-auto">
            Showing {visibleCount} of {totalCount}
          </span>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="card mt-4 border-dashed border-grape-200 bg-white/60 p-8 text-center">
            <p className="text-3xl" aria-hidden>
              🔍
            </p>
            <p className="mt-2 font-display text-lg font-semibold">
              No problems match that filter
            </p>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              Try a shorter search or switch the difficulty back to “All levels”.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-7">
            {filteredCategories.map((cat) => (
              <div key={cat.name}>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold">{cat.name}</h3>
                  <span className="pill bg-grape-50 px-2 py-0.5 text-[10px] text-grape-700">
                    {cat.problems.length}{' '}
                    {cat.problems.length === 1 ? 'problem' : 'problems'}
                  </span>
                  <span className="h-0.5 min-w-8 flex-1 rounded-full bg-grape-100" />
                </div>

                <div className="mt-3 space-y-3">
                  {cat.problems.map((problem) => (
                    <NeetCodeProblemCard
                      key={problem.id}
                      problem={problem}
                      category={cat.name}
                      solved={solved.has(problem.id)}
                      onToggleSolved={() =>
                        toggleNeetcodeSolved(problem.id, problem.difficulty)
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <div className="card flex flex-col gap-3 border-sun-100 bg-sun-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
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
