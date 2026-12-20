import { striverModules, striverCount } from '../data/striver'
import { useProgress } from '../lib/progress'
import { exportProgressToExcel } from '../lib/excelExport'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

export default function LearningContent() {
  const { data } = useProgress()
  const solved = new Set(data.striverSolved)
  const ratedCount = Object.keys(data.conceptUnderstanding).length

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
              <span className="block text-xl text-grape-600 sm:text-2xl">All 179 problems, 17 modules</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Browse every Striver problem with summary, difficulty, and direct links. Each pattern
              includes a beginner-friendly explanation and key concepts. Export to Excel for offline
              tracking.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                📚 17 modules
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                🧩 {striverCount} problems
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
        {striverModules.map((module) => {
          const allProblems = module.patterns.flatMap((p) => p.problems)
          const solvedInModule = allProblems.filter((p) => solved.has(p.id)).length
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
                  <div key={pattern.name} className="mt-4 rounded-xl border-2 border-grape-100 bg-white overflow-hidden">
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
                          const isSolved = solved.has(prob.id)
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
      </section>

      <section className="mt-10">
        <div className="card flex flex-col gap-3 border-sun-100 bg-sun-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold">Export your progress</p>
            <p className="text-sm font-semibold text-ink-soft">
              Download an Excel file with module-wise tracking, concept ratings, and learning content.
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
