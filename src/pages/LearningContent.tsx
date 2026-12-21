import { striverModules, striverCount } from '../data/striver'
import { NEETCODE_250 } from '../data/neetcode'
import { useProgress } from '../lib/progress'
import { exportProgressToExcel } from '../lib/excelExport'
import type { Difficulty } from '../types'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-700',
}

const NEETCODE_DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Easy: 'border-mint-200 bg-mint-50 text-mint-700',
  Medium: 'border-sun-200 bg-sun-50 text-sun-600',
  Hard: 'border-coral-200 bg-coral-50 text-coral-700',
}

const NEETCODE_CATEGORY_EMOJIS: Record<string, string> = {
  'Arrays & Hashing': '📦',
  'Two Pointers': '👉👈',
  'Sliding Window': '🪟',
  Stack: '🥞',
  'Binary Search': '🔍',
  'Linked List': '🔗',
  Trees: '🌳',
  'Heap / Priority Queue': '📊',
  Backtracking: '🔙',
  Tries: '🌲',
  Graphs: '🕸️',
  'Advanced Graphs': '🕸️‍🔥',
  '1-D Dynamic Programming': '📈',
  '2-D Dynamic Programming': '📊',
  Greedy: '🍀',
  Intervals: '⏰',
  'Math & Geometry': '📐',
  'Bit Manipulation': '1️⃣0️⃣',
}

export default function LearningContent() {
  const { data } = useProgress()
  const striverSolved = new Set(data.striverSolved)
  const neetcodeSolved = new Set(data.neetcodeSolved)
  const ratedCount = Object.keys(data.conceptUnderstanding).length

  const neetcodeTotal = NEETCODE_250.length
  const neetcodeSolvedTotal = neetcodeSolved.size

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
              📖 Learning Content
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Complete DSA Library
              <span className="block text-xl text-grape-600 sm:text-2xl">
                Striver&rsquo;s 180 + NeetCode 250
              </span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Browse every Striver problem and NeetCode problem with summary, difficulty, and direct
              links. Each pattern includes a beginner-friendly explanation and key concepts. Export to
              Excel for offline tracking.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                📚 17 modules
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                🧩 {striverCount} Striver problems
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                🔵 {neetcodeTotal} NeetCode problems
              </span>
              <span className="pill border-2 border-sky-200 bg-sky-50 text-sky-600">
                📊 {ratedCount} rated
              </span>
              <a href="/progress" className="btn btn-ghost btn-sm mt-2 inline-flex">
                📊 Open Progress Tracker
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-8">
        {/* Striver Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-display font-semibold">
                Striver&rsquo;s 180
              </h2>
              <p className="text-sm font-semibold text-ink-soft">
                Pattern-based problems across 17 modules
              </p>
            </div>
            <span className={`pill border-2 px-2.5 py-1 text-[10px] ${
              striverSolved.size === striverCount && striverCount > 0
                ? 'border-mint-200 bg-mint-50 text-mint-700'
                : 'border-sun-100 bg-sun-50 text-sun-700'
            }`}>
              {striverSolved.size} / {striverCount} solved
            </span>
          </div>

          <div className="space-y-8">
            {striverModules.map((module) => {
              const allProblems = module.patterns.flatMap((p) => p.problems)
              const solvedInModule = allProblems.filter((p) => striverSolved.has(p.id)).length
              const totalInModule = allProblems.length
              const pct = totalInModule === 0 ? 0 : Math.round((solvedInModule / totalInModule) * 100)

              return (
                <section key={module.id} className="space-y-4">
                  <div className="card p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl" aria-hidden>
                          {module.emoji}
                        </span>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-ink-soft/70">
                            Module
                          </p>
                          <h3 className="text-xl font-display font-semibold">{module.name}</h3>
                        </div>
                      </div>
                      <span className={`pill border-2 px-2.5 py-1 text-[10px] ${
                        pct === 100 && totalInModule > 0
                          ? 'border-mint-200 bg-mint-50 text-mint-700'
                          : 'border-grape-100 bg-white text-ink-soft'
                      }`}>
                        {solvedInModule} / {totalInModule} ({pct}%)
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-ink/80 mb-3">
                      {module.blurb}
                    </p>

                    {module.patterns.map((pattern) => (
                      <div
                        key={pattern.name}
                        className="mt-4 rounded-xl border-2 border-grape-100 bg-white overflow-hidden"
                      >
                        <div className="flex items-center justify-between bg-grape-50 px-4 py-3 border-b border-grape-100">
                          <div className="flex items-center gap-2">
                            <h4 className="font-display text-sm font-semibold">{pattern.name}</h4>
                            <span className="text-[10px] font-bold text-ink-soft">
                              {pattern.problems.length} problem{pattern.problems.length === 1 ? '' : 's'}
                            </span>
                          </div>
                        </div>

                        {pattern.description && (
                          <div className="px-4 py-3">
                            <p className="text-sm font-semibold leading-relaxed text-ink/85">
                              {pattern.description}
                            </p>
                          </div>
                        )}

                        {pattern.keyConcepts && pattern.keyConcepts.length > 0 && (
                          <div className="px-4 py-3 border-b border-grape-50">
                            <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-ink-soft">
                              Key concepts
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {pattern.keyConcepts.map((concept) => (
                                <span
                                  key={concept}
                                  className="rounded-md border border-grape-100 bg-white px-2 py-1 text-[11px] font-bold text-ink/80"
                                >
                                  {concept}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="px-4 py-3">
                          <ul className="space-y-1.5">
                            {pattern.problems.map((prob) => {
                              const isSolved = striverSolved.has(prob.id)
                              const rating = data.conceptUnderstanding[prob.id] ?? 0
                              return (
                                <li
                                  key={prob.id}
                                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-transparent transition hover:bg-grape-50 hover:border-grape-100"
                                >
                                  <a
                                    href={`https://takeuforward.org/practice/dsa/${prob.slug}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`min-w-0 flex-1 truncate text-sm font-semibold leading-tight text-ink underline-offset-4 transition hover:text-grape-700 hover:underline ${
                                      isSolved ? 'line-through text-ink-soft' : ''
                                    }`}
                                  >
                                    #{prob.id} {prob.title}
                                  </a>
                                  <span className={`pill px-1.5 py-0.5 text-[9px] ${
                                    DIFFICULTY_STYLES[prob.difficulty]
                                  }`}>
                                    {prob.difficulty}
                                  </span>
                                  {isSolved && rating > 0 && (
                                    <span className="text-[10px] font-bold text-sun-600">
                                      ⭐ {rating}
                                    </span>
                                  )}
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </section>

        {/* NeetCode 250 Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-display font-semibold">
                NeetCode 250
              </h2>
              <p className="text-sm font-semibold text-ink-soft">
                All {neetcodeTotal} problems organised by category
              </p>
            </div>
            <span className={`pill border-2 px-2.5 py-1 text-[10px] ${
              neetcodeSolvedTotal === neetcodeTotal && neetcodeTotal > 0
                ? 'border-mint-200 bg-mint-50 text-mint-700'
                : 'border-sun-100 bg-sun-50 text-sun-700'
            }`}>
              {neetcodeSolvedTotal} / {neetcodeTotal} solved
            </span>
          </div>

          <div className="space-y-6">
            {Object.entries(
              NEETCODE_250.reduce(
                (groups, problem) => {
                  const cat = problem.category
                  if (!groups[cat]) groups[cat] = []
                  groups[cat].push(problem)
                  return groups
                },
                {} as Record<string, typeof NEETCODE_250>,
              ),
            ).map(([catName, catProblems]) => {
              const solvedInCat = catProblems.filter((p) => neetcodeSolved.has(p.id)).length
              const pct = catProblems.length === 0 ? 0 : Math.round((solvedInCat / catProblems.length) * 100)

              return (
                <section key={catName} className="space-y-4">
                  <div className="card p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl" aria-hidden>
                          {NEETCODE_CATEGORY_EMOJIS[catName] ?? '📂'}
                        </span>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-ink-soft/70">
                            Category
                          </p>
                          <h3 className="text-xl font-display font-semibold">{catName}</h3>
                        </div>
                      </div>
                      <span className={`pill border-2 px-2.5 py-1 text-[10px] ${
                        pct === 100 && catProblems.length > 0
                          ? 'border-mint-200 bg-mint-50 text-mint-700'
                          : 'border-sun-100 bg-sun-50 text-sun-700'
                      }`}>
                        {solvedInCat} / {catProblems.length} ({pct}%)
                      </span>
                    </div>

                    <div className="px-4 py-3">
                      <ul className="space-y-1.5">
                        {catProblems.map((prob) => {
                          const isSolved = neetcodeSolved.has(prob.id)
                          return (
                            <li
                              key={prob.id}
                              className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-transparent transition hover:bg-sun-50 hover:border-sun-100"
                            >
                              <a
                                href={prob.link}
                                target="_blank"
                                rel="noreferrer"
                                className={`min-w-0 flex-1 truncate text-sm font-semibold leading-tight text-ink underline-offset-4 transition hover:text-sun-700 hover:underline ${
                                  isSolved ? 'line-through text-ink-soft' : ''
                                }`}
                              >
                                #{prob.id} {prob.title}
                              </a>
                              <span className={`pill px-1.5 py-0.5 text-[9px] ${
                                NEETCODE_DIFFICULTY_STYLES[prob.difficulty]
                              }`}>
                                {prob.difficulty}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                </section>
              )
            })}
          </div>
        </section>
      </section>

      <section className="mt-10">
        <div className="card flex flex-col gap-3 border-sun-100 bg-sun-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold">Export your progress</p>
            <p className="text-sm font-semibold text-ink-soft">
              Download an Excel file with Striver and NeetCode module-wise tracking and concept ratings.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => exportProgressToExcel(data)}
          >
            📥 Export to Excel
          </button>
        </div>
      </section>
    </div>
  )
}
