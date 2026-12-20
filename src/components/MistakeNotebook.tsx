import { useProgress } from '../lib/progress'
import { striverProblems } from '../data/striver'

const STRIVER_BY_ID = new Map(striverProblems.map((p) => [p.id, p]))

interface MistakeNotebookProps {
  className?: string
}

export default function MistakeNotebook({ className = '' }: MistakeNotebookProps) {
  const { data } = useProgress()

  const mistakes = Object.entries(data.wrongAttempts)
    .map(([problemId, count]) => {
      const id = Number(problemId)
      const problem = STRIVER_BY_ID.get(id)
      return problem
        ? { problem, count, id }
        : null
    })
    .filter(Boolean)
    .sort((a, b) => (b!.count - a!.count))

  if (mistakes.length === 0) {
    return (
      <div className={className}>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">🎯</div>
          <p className="font-semibold text-ink">No mistakes yet!</p>
          <p className="text-sm text-ink-soft mt-1">
            Keep solving problems and your tricky ones will appear here.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
        <span aria-hidden>⚠️</span> Mistake Notebook
      </h3>
      <div className="overflow-hidden rounded-xl border-2 border-grape-100 bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-grape-50 text-[11px] font-black uppercase tracking-wider text-ink-soft">
              <th className="p-3">Problem</th>
              <th className="p-3">Wrong attempts</th>
              <th className="p-3">Difficulty</th>
            </tr>
          </thead>
          <tbody>
            {mistakes.map((m) => {
              if (!m) return null
              const { problem, count, id } = m
              return (
                <tr
                  key={id}
                  className="border-b border-grape-50 hover:bg-grape-25 transition"
                >
                  <td className="p-3">
                    <div className="font-semibold text-ink">{problem.title}</div>
                    <div className="text-[11px] text-ink-soft">
                      #{id} · Striver
                    </div>
                  </td>
                  <td className="p-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-2 border-coral-200 bg-coral-50 text-coral-700 font-bold text-[11px]">
                      {count}×
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`pill border-2 ${problem.difficulty === 'Basic' ? 'border-mint-200 bg-mint-50 text-mint-700' : problem.difficulty === 'Core' ? 'border-sun-200 bg-sun-50 text-sun-600' : 'border-coral-200 bg-coral-50 text-coral-600'}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        {mistakes.length} problem{mistakes.length !== 1 ? 's' : ''} you&rsquo;ve gotten wrong.
        Revisit them to master the pattern!
      </p>
    </div>
  )
}
