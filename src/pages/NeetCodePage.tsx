import { NEETCODE_250 } from '../data/neetcode'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
  Easy: 'border-mint-200 bg-mint-50 text-mint-700',
  Medium: 'border-sun-200 bg-sun-50 text-sun-600',
  Hard: 'border-coral-200 bg-coral-50 text-coral-600',
}

export default function NeetCodePage() {
  const problems = NEETCODE_250

  const totalCount = problems.length
  const easyCount = problems.filter((p) => p.difficulty === 'Easy').length
  const mediumCount = problems.filter((p) => p.difficulty === 'Medium').length
  const hardCount = problems.filter((p) => p.difficulty === 'Hard').length

  const categories = [...new Set(problems.map((p) => p.category))]
  const categoryCounts = categories.map((cat) => ({
    name: cat,
    count: problems.filter((p) => p.category === cat).length,
  }))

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
              <span className="block text-xl text-grape-600 sm:text-2xl">Practice on LeetCode & NeetCode</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              All 250 NeetCode problems organized by category. Click any problem to practice on takeUforward,
              LeetCode, or NeetCode directly.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                🧩 {totalCount} problems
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
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
              Categories
            </p>
            <h2 className="text-2xl">Category Breakdown</h2>
          </div>
          <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
            Total: {totalCount} problems
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {categoryCounts.map((cat) => (
            <div
              key={cat.name}
              className="card p-3 text-center hover:border-grape-200 hover:bg-grape-50 transition-all cursor-pointer"
              onClick={() => {
                const el = document.getElementById(`cat-${cat.name.replace(/\s+/g, '-')}`)
                el?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="text-xs font-bold text-ink-soft">{cat.name}</span>
              <span className="text-sm font-bold text-grape-700">{cat.count}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
              All Problems
            </p>
            <h2 className="text-2xl">Practice Problems</h2>
          </div>
          <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
            📝 {problems.length} problems
          </span>
        </div>

        <div className="mt-5 space-y-4">
          {categories.map((category) => {
            const catProblems = problems.filter((p) => p.category === category)
            return (
              <section key={category} className="space-y-3 mb-10">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    {category}
                  </h3>
                  <span className={`pill border-2 px-2 py-0.5 text-[9px] ${DIFFICULTY_STYLES[catProblems[0]?.difficulty] || 'border-grape-100 bg-white text-ink-soft'}`}>
                    {catProblems.length} problems
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {catProblems.map((problem) => (
                    <div
                      key={problem.id}
                      className="card overflow-hidden border-grape-100 hover:border-grape-300 hover:shadow-md transition-all cursor-pointer"
                      onClick={() => {
                        window.open(problem.link, '_blank')
                      }}
                    >
                      <div className="p-4">
                        <div className="flex items-start gap-2">
                          <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                            {problem.difficulty}
                          </span>
                          <span className="ml-auto text-[10px] font-bold text-ink-soft">
                            {problem.category}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-semibold text-ink leading-tight hover:text-grape-700 cursor-pointer">
                          #{problem.id} {problem.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-ink/70 leading-relaxed">
                          {problem.summary}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              void window.open(`https://takeuforward.org/practice/dsa/${problem.slug}`, '_blank')
                            }}
                            className="btn btn-ghost w-full text-xs"
                          >
                            takeUforward ↗
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              void window.open(`https://leetcode.com/problems/${problem.slug}/`, '_blank')
                            }}
                            className="btn btn-ghost w-full text-xs"
                          >
                            LeetCode ↗
                          </button>
                          <button
                            type="button"
                            onClick={() => void window.open(problem.link, '_blank')}
                            className="btn btn-ghost w-full text-xs"
                          >
                            NeetCode ↗
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          )}
        </div>
      </section>

      <section className="mt-10">
        <div className="card p-4 sm:p-6 border-sun-100 bg-sun-50">
          <h3 className="font-display text-sm font-semibold mb-3">Practice Tips</h3>
          <ul className="space-y-2 text-sm font-semibold text-ink/85">
            <li className="flex items-center gap-2">
              <span className="text-mint-700 font-bold">✓</span>
              Start with Easy problems, then move to Core and Pro
            </li>
            <li className="flex items-center gap-2">
              <span className="text-sun-700 font-bold">✓</span>
              Practice on both LeetCode and NeetCode to get different perspectives
            </li>
            <li className="flex items-center gap-2">
              <span className="text-coral-700 font-bold">✓</span>
              Track your progress by marking problems you&rsquo;ve solved
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
