import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { striverModules, striverCount, striverProblems } from '../data/striver'
import { useProgress } from '../lib/progress'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

const REFRESH_STYLES: Record<string, string> = {
  Yes: 'bg-coral-50 text-coral-700 border-coral-200',
  No: 'bg-mint-100 text-mint-700 border-mint-200',
}

const SOLVED_STYLES: Record<string, string> = {
  Yes: 'bg-mint-100 text-mint-700 border-mint-200',
  No: 'bg-grape-50 text-grape-700 border-grape-200',
}

export default function ProgressGrid() {
  const { data, downloadExcel, rateConceptUnderstanding } = useProgress()
  const solved = new Set(data.striverSolved)
  const ratedCount = Object.keys(data.conceptUnderstanding).length
  const totalPercent = Math.round((solved.size / striverCount) * 100)

  const rows = useMemo(() => {
    return striverProblems.map((problem) => {
      const isSolved = solved.has(problem.id)
      const rating = data.conceptUnderstanding[problem.id] ?? 0
      const wrong = data.wrongAttempts[`striver-${problem.id}`] ?? 0
      const hints = data.hintUsage[`striver-${problem.id}`] ?? 0
      const firstTry = data.firstTrySolves.includes(`striver-${problem.id}`)
      const neededRefresh = rating > 0 && rating <= 2 ? 'Yes' : 'No'

      // Find module and pattern
      let moduleName = ''
      let patternName = ''
      for (const module of striverModules) {
        for (const pattern of module.patterns) {
          const found = pattern.problems.find((p) => p.id === problem.id)
          if (found) {
            moduleName = `${module.emoji} ${module.name}`
            patternName = pattern.name
            break
          }
        }
        if (moduleName) break
      }

      return {
        id: problem.id,
        module: moduleName,
        pattern: patternName,
        title: problem.title,
        difficulty: problem.difficulty,
        solved: isSolved ? 'Yes' : 'No',
        understanding: rating,
        neededRefresh: neededRefresh,
        wrongAttempts: wrong,
        hintsUsed: hints,
        firstTrySolve: firstTry ? 'Yes' : 'No',
        xpEarned: isSolved ? 10 : 0,
        link: `https://takeuforward.org/practice/dsa/${problem.slug}`,
      }
    })
  }, [data.striverSolved, data.conceptUnderstanding, data.wrongAttempts, data.hintUsage, data.firstTrySolves])

  // Summary stats
  const solvedCount = solved.size
  const needsRefreshCount = rows.filter((r) => r.neededRefresh === 'Yes').length
  const totalXP = data.xp
  const level = Math.floor(totalXP / 200) + 1

  return (
    <div className="pb-6">
      <section className="pt-8">
        <div className="card relative overflow-hidden border-grape-200">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-grape-200/50 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-sun-200/40 blur-3xl" />
          </div>

          <div className="relative p-5 sm:p-8">
            <span className="pill border-2 border-grape-200 bg-grape-50 text-grape-700">
              📊 Live Progress Grid
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              All Problems at a Glance
              <span className="block text-xl text-grape-600 sm:text-2xl">Auto-saves on every action</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Every solve, rating, and activity is saved instantly to your browser. Download the
              Excel file anytime to keep an offline copy.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                ✅ {solvedCount} / {striverCount} solved
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ {totalPercent}% complete
              </span>
              <span className="pill border-2 border-sky-200 bg-sky-50 text-sky-600">
                📊 {ratedCount} rated
              </span>
              <span
                className={`pill border-2 ${needsRefreshCount > 0 ? 'border-coral-200 bg-coral-50 text-coral-700' : 'border-mint-200 bg-mint-50 text-mint-700'}`}
              >
                🔄 {needsRefreshCount} need refresh
              </span>
              <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
                ⚡ {totalXP} XP · Lv {level}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => downloadExcel()}
              >
                📥 Download Excel (.xlsx)
              </button>
              <Link to="/learning" className="btn btn-ghost">
                📖 View Learning Library
              </Link>
            </div>

            <p className="mt-2 text-[11px] font-bold text-ink-soft">
              💡 Tip: Solve problems, rate your understanding (1-5 stars) on any card, and this
              grid updates instantly. Problems rated 1-2 are flagged "Needed Refresh".
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 overflow-x-auto">
        <table className="w-full text-left border-collapse rounded-xl border-2 border-grape-100 bg-white overflow-hidden">
          <thead>
            <tr className="bg-grape-50 text-[10px] font-black uppercase tracking-wider text-ink-soft">
              <th className="p-3">#</th>
              <th className="p-3">Module</th>
              <th className="p-3">Pattern</th>
              <th className="p-3">Problem</th>
              <th className="p-3">Difficulty</th>
              <th className="p-3">Solved</th>
              <th className="p-3">Understanding</th>
              <th className="p-3">Needed Refresh</th>
              <th className="p-3">Wrong</th>
              <th className="p-3">Hints</th>
              <th className="p-3">First Try</th>
              <th className="p-3">XP</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isSolved = row.solved === 'Yes'
              const rating = row.understanding
              return (
                <tr
                  key={row.id}
                  className={`border-b border-grape-50 hover:bg-grape-25 transition ${
                    isSolved ? 'bg-mint-25' : ''
                  }`}
                >
                  <td className="p-3 font-mono text-xs font-bold text-ink/60">
                    #{row.id}
                  </td>
                  <td className="p-3 text-xs font-semibold text-ink/80 truncate max-w-[120px]">
                    {row.module}
                  </td>
                  <td className="p-3 text-xs font-semibold text-ink/80 truncate max-w-[140px]">
                    {row.pattern}
                  </td>
                  <td className="p-3">
                    <a
                      href={row.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-display text-sm font-semibold leading-tight text-ink underline-offset-4 transition hover:text-grape-700 hover:underline ${
                        isSolved ? 'line-through text-ink-soft' : ''
                      }`}
                    >
                      {row.title}
                    </a>
                  </td>
                  <td className="p-3">
                    <span className={`pill border-2 ${DIFFICULTY_STYLES[row.difficulty]}`}>
                      {row.difficulty}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`pill border-2 ${SOLVED_STYLES[row.solved]}`}>
                      {row.solved}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => rateConceptUnderstanding(row.id, star)}
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold transition-all ${
                            rating >= star
                              ? 'bg-sky-400 text-white'
                              : 'bg-white text-sky-400 border border-sky-300 hover:bg-sky-200'
                          }`}
                        >
                          {star}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="p-3">
                    <span className={`pill border-2 ${REFRESH_STYLES[row.neededRefresh]}`}>
                      {row.neededRefresh}
                    </span>
                  </td>
                  <td className="p-3 text-xs font-mono font-bold text-ink/60">
                    {row.wrongAttempts}
                  </td>
                  <td className="p-3 text-xs font-mono font-bold text-ink/60">
                    {row.hintsUsed}
                  </td>
                  <td className="p-3">
                    <span className={`pill border-2 ${
                      row.firstTrySolve === 'Yes'
                        ? 'bg-mint-100 text-mint-700'
                        : 'bg-grape-50 text-grape-700'
                    }`}>
                      {row.firstTrySolve}
                    </span>
                  </td>
                  <td className="p-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => void window.open(row.link, '_blank')}
                      className="px-2 py-1 rounded text-[9px] font-bold border border-takeuforward-500 bg-takeuforward-50 text-takeuforward-700 hover:bg-takeuforward-100"
                    >
                      TA
                    </button>
                    <button
                      type="button"
                      onClick={() => void window.open(`https://leetcode.com/problems/${row.link.split('/practice/dsa/')[1]}/`, '_blank')}
                      className="px-2 py-1 rounded text-[9px] font-bold border border-f97316 bg-orange-50 text-f97316 hover:bg-orange-100"
                    >
                      LC
                    </button>
                    <button
                      type="button"
                      onClick={() => void window.open(`https://neetcode.io/problems/${row.link.split('/practice/dsa/')[1]}`, '_blank')}
                      className="px-2 py-1 rounded text-[9px] font-bold border border-coral-200 bg-coral-50 text-coral-700 hover:bg-coral-100"
                    >
                      NC
                    </button>
                  </div>
                </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <div className="card flex flex-col gap-3 border-sun-100 bg-sun-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-semibold">Why rate understanding?</p>
            <p className="text-sm font-semibold text-ink-soft">
              Rate each solved problem 1-5 stars. Problems rated 1-2 are automatically flagged as
              "Needed Refresh" so you know what to revisit.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-bold text-ink-soft">Rating scale:</span>
            <span className="pill border-2 border-coral-200 bg-coral-50 text-coral-700">1-2 = Refresh needed</span>
            <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-700">3 = Comfortable</span>
            <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">4-5 = Confident / Mastered</span>
          </div>
        </div>
      </section>
    </div>
  )
}
