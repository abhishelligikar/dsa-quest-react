import { Link } from 'react-router-dom'
import { striverModules } from '../data/striver'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

/**
 * PatternsPage — a reference library of every DSA pattern across all Striver modules.
 * Each pattern shows its description, key concepts, and the problems that use it.
 */
export default function PatternsPage() {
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
              🧩 DSA Patterns
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Pattern Library
              <span className="block text-xl text-grape-600 sm:text-2xl">Learn the patterns, not just the problems</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Every Striver problem belongs to a pattern. Understand the pattern once, then apply it
              to every problem that uses it. Each pattern below includes a beginner-friendly
              explanation and the key concepts to remember.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                📚 {striverModules.length} modules
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                🧩 {striverModules.reduce((sum, m) => sum + m.patterns.length, 0)} patterns
              </span>
              <a href="/learning" className="btn btn-ghost btn-sm mt-2 inline-flex">
                ← Back to Learning Library
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-8">
        {striverModules.map((module) => {
          const patternCount = module.patterns.length
          const problemCount = module.patterns.reduce(
            (sum, p) => sum + p.problems.length,
            0
          )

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
                    problemCount > 0
                      ? 'border-mint-200 bg-mint-50 text-mint-700'
                      : 'border-grape-100 bg-white text-ink-soft'
                  }`}>
                    {patternCount} patterns · {problemCount} problems
                  </span>
                </div>
                <p className="text-sm font-semibold text-ink/80 mb-3">
                  {module.blurb}
                </p>

                <div className="space-y-3">
                  {module.patterns.map((pattern) => (
                    <div
                      key={pattern.name}
                      className="rounded-xl border-2 border-grape-100 bg-white overflow-hidden"
                    >
                      <div className="flex items-center justify-between bg-grape-50 px-4 py-3 border-b border-grape-100 cursor-pointer hover:bg-grape-100 transition">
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
                        <ul className="space-y-1">
                          {pattern.problems.map((prob) => (
                            <li
                              key={prob.id}
                              className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-transparent transition hover:bg-grape-50 hover:border-grape-100"
                            >
                              <Link
                                to={`/striver`}
                                className={`min-w-0 flex-1 truncate text-sm font-semibold leading-tight text-ink underline-offset-4 transition hover:text-grape-700 hover:underline`}
                              >
                                #{prob.id} {prob.title}
                              </Link>
                              <span className={`pill px-1.5 py-0.5 text-[9px] ${
                                DIFFICULTY_STYLES[prob.difficulty]
                              }`}>
                                {prob.difficulty}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
        })}
      </section>
    </div>
  )
}
