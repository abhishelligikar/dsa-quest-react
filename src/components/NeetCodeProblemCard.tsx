import type { Difficulty } from '../types'
import type { NeetCodeProblem } from '../data/neetcode'
import { neetcodeXpFor } from '../lib/progress'
import { useProgress } from '../lib/progress'
import { celebrate } from '../lib/confetti'

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Easy: 'border-mint-200 bg-mint-50 text-mint-700',
  Medium: 'border-sun-200 bg-sun-50 text-sun-600',
  Hard: 'border-coral-200 bg-coral-50 text-coral-700',
}

interface NeetCodeProblemCardProps {
  problem: NeetCodeProblem
  category: string
  solved: boolean
  onToggleSolved: () => void
}

export default function NeetCodeProblemCard({
  problem,
  category,
  solved,
  onToggleSolved,
}: NeetCodeProblemCardProps) {
  const { streakXpMultiplier } = useProgress()

  const xp = neetcodeXpFor(problem.difficulty)
  const multiplier = streakXpMultiplier()
  const bonusXp = Math.round(xp * multiplier)

  return (
    <article className={`card overflow-hidden ${solved ? 'border-mint-200' : ''}`}>
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-grape-100 bg-grape-50 font-mono text-xs font-black text-grape-700">
            #{problem.id}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-display text-lg font-semibold leading-tight text-ink underline-offset-4 transition hover:text-grape-700 hover:underline cursor-pointer"
                onClick={() => void window.open(problem.link, '_blank')}
              >
                {problem.title} <span className="text-sm">↗</span>
              </span>
              <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
              <span className="pill border-2 border-coral-100 bg-coral-50 text-coral-700 font-bold">
                📍 {category}
              </span>
              <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                ⚡ +{bonusXp} XP{multiplier > 1 ? ` (${multiplier}× streak)` : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleSolved()
                celebrate(90, 0.35)
              }}
              aria-pressed={solved}
              className={`mt-2 inline-flex items-center gap-1 rounded-full border-2 px-2 py-0.5 text-[11px] font-black transition ${solved ? 'border-mint-300 bg-mint-100 text-mint-700' : 'border-grape-100 bg-white text-ink-soft hover:border-mint-200 hover:text-mint-700'}`}
            >
              {solved ? '✓ Solved' : '○ Mark solved'}
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://takeuforward.org/practice/dsa/${problem.slug}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              takeUforward ↗
            </a>
            <a
              href={`https://leetcode.com/problems/${problem.slug}/`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              LeetCode ↗
            </a>
            <a
              href={problem.link}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              NeetCode ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
