import { useState } from 'react'
import { getExplainBack } from '../data/explain-back'
import { striverXpFor } from '../lib/progress'
import { playSound } from '../lib/sounds'
import Mascot from '../components/Mascot'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

interface ExplainBackCardProps {
  problem: {
    id: number
    title: string
    difficulty: string
    approach: string
  }
  solved: boolean
  soundEnabled: boolean
  onSolve: (problemId: number, xp: number) => void
}

export default function ExplainBackCard({
  problem,
  solved,
  soundEnabled,
  onSolve,
}: ExplainBackCardProps) {
  const question = getExplainBack(problem as any)
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [mascotMood, setMascotMood] = useState<'happy' | 'thinking' | 'celebrating' | 'sad'>(
    'happy'
  )

  const isCorrect = selected === question?.correctIndex
  const xpBonus = Math.round(striverXpFor(problem.difficulty as any) * 0.5)

  const handleSelect = (index: number) => {
    if (submitted) return
    setSelected(index)
    setMascotMood('thinking')
    playSound('click', soundEnabled)
  }

  const handleSubmit = () => {
    if (selected === null || submitted) return
    setSubmitted(true)
    if (isCorrect) {
      setMascotMood('celebrating')
      playSound('badge', soundEnabled)
      onSolve(problem.id, xpBonus)
    } else {
      setMascotMood('sad')
      playSound('wrong', soundEnabled)
      setTimeout(() => setMascotMood('happy'), 1500)
    }
  }

  if (!question) return null

  return (
    <section className={`mt-6 card overflow-hidden ${solved ? 'border-mint-200' : ''}`}>
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-sky-100 bg-sky-50 font-mono text-xs font-black text-sky-700">
            🧠
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
              <span className="pill border-2 border-sky-200 bg-sky-50 text-sky-600">
                ⚡ +{xpBonus} XP bonus
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-ink/85">
              Explain back: How does this solution work?
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <Mascot className="w-12 h-12 shrink-0" mood={mascotMood} />
        </div>

        <div className="mt-4 rounded-xl border-2 border-sky-200 bg-sky-50 p-4">
          <p className="text-sm font-bold text-sky-700">{question.question}</p>
          <div className="mt-3 space-y-2">
            {question.options.map((option, index) => {
              const revealed = submitted
              const chosen = selected === index
              const correct = index === question.correctIndex
              let style =
                'border-grape-100 bg-white hover:-translate-y-0.5 hover:border-grape-300 hover:bg-grape-50'
              if (revealed && correct) {
                style = 'border-mint-400 bg-mint-50'
              } else if (revealed && chosen && !correct) {
                style = 'border-coral-300 bg-coral-50'
              }
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSelect(index)}
                  disabled={revealed || submitted}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition-all disabled:cursor-default ${style}`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border-2 text-xs font-black ${
                      revealed && correct
                        ? 'border-mint-400 bg-mint-500 text-white'
                        : revealed && chosen
                        ? 'border-coral-300 bg-coral-500 text-white'
                        : 'border-grape-100 bg-grape-50 text-grape-700'
                    }`}
                  >
                    {revealed ? (correct ? '✓' : chosen ? '✗' : '') : String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>
        </div>

        {submitted && (
          <div className={`mt-4 rounded-2xl border-2 p-4 text-sm font-semibold ${
            isCorrect
              ? 'border-mint-200 bg-mint-50'
              : 'border-coral-200 bg-coral-50'
          }`}>
            <span className="font-black">
              {isCorrect ? '✅ Correct! ' : '💡 Not quite. '}
            </span>
            {question.explanation}
          </div>
        )}

        {!submitted && (
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-ink-soft">
              Pick the explanation that matches the approach above.
            </p>
            <button
              type="button"
              disabled={selected === null}
              className="btn btn-primary btn-sm"
              onClick={handleSubmit}
            >
              Submit answer
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
