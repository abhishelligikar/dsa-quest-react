import { useState } from 'react'
import type { Lesson } from '../types'
import { celebrate } from '../lib/confetti'
import { playSound } from '../lib/sounds'
import { useProgress } from '../lib/progress'

const LETTERS = ['A', 'B', 'C', 'D', 'E']

export default function Quiz({ lesson }: { lesson: Lesson }) {
  const { data, answerCorrect, recordQuiz } = useProgress()
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = lesson.quiz.length
  const question = lesson.quiz[current]
  const best = data.quizBest[lesson.id]
  const percent = Math.round((correctCount / total) * 100)
  const isRight = selected === question?.answer

  const choose = (index: number) => {
    if (selected !== null) return
    setSelected(index)
    if (index === question.answer) {
      setCorrectCount((count) => count + 1)
      answerCorrect(question.id)
      playSound('correct', data.soundEnabled)
    } else {
      playSound('wrong', data.soundEnabled)
    }
  }

  const next = () => {
    if (selected === null) return
    if (current === total - 1) {
      const finalPercent = Math.round((correctCount / total) * 100)
      recordQuiz(lesson.id, finalPercent)
      setFinished(true)
      if (finalPercent >= 80) celebrate(100, 0.35)
      return
    }
    setCurrent((index) => index + 1)
    setSelected(null)
  }

  const restart = () => {
    setCurrent(0)
    setSelected(null)
    setCorrectCount(0)
    setFinished(false)
  }

  if (finished) {
    const emoji = percent === 100 ? '🌟' : percent >= 80 ? '🎉' : percent >= 50 ? '💪' : '🌱'
    const title =
      percent === 100
        ? 'Perfect score!'
        : percent >= 80
          ? 'Great work!'
          : percent >= 50
            ? 'Nice start!'
            : 'Keep exploring!'
    const bestNow = Math.max(best ?? 0, percent)

    return (
      <section className="card mt-10 p-6 sm:p-8">
        <div className="mx-auto max-w-md text-center">
          <p className="animate-pop text-6xl">{emoji}</p>
          <h2 className="mt-3 text-3xl">{title}</h2>
          <p className="mt-2 text-sm font-bold text-ink-soft">
            You got {correctCount} of {total} right.
          </p>
          <div className="mx-auto mt-4 flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl border-2 border-grape-100 bg-grape-50 px-4 py-3">
            <span className="font-display text-4xl font-semibold text-grape-700">{percent}%</span>
            <span className="text-left text-xs font-bold text-ink-soft">
              score
              <br />
              best: {bestNow}%
            </span>
          </div>
          <p className="mt-3 text-xs font-semibold text-ink-soft">
            Every new correct answer earns +5 XP. Retrying is free — your best score is kept.
          </p>
          <button type="button" className="btn btn-ghost btn-sm mt-4" onClick={restart}>
            ↺ Try the quiz again
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mt-10">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
            Check your understanding
          </p>
          <h2 className="text-2xl">Quick quiz</h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-ink-soft">
          {best !== undefined && (
            <span className="pill border-2 border-mint-100 bg-mint-50 text-mint-700">
              🧠 Best {best}%
            </span>
          )}
          <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
            {current + 1} / {total}
          </span>
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="mb-4 flex gap-1.5">
          {lesson.quiz.map((item, index) => (
            <span
              key={item.id}
              className={`h-2 rounded-full transition-all ${
                index === current
                  ? 'w-8 bg-grape-500'
                  : index < current
                    ? 'w-2 bg-mint-400'
                    : 'w-2 bg-grape-100'
              }`}
            />
          ))}
        </div>

        <h3 className="text-xl leading-snug">{question.question}</h3>

        <div className="mt-4 space-y-2">
          {question.options.map((option, index) => {
            const revealed = selected !== null
            const chosen = selected === index
            const correct = index === question.answer
            let style =
              'border-grape-100 bg-white hover:-translate-y-0.5 hover:border-grape-300 hover:bg-grape-50'
            if (revealed && correct) {
              style = 'border-mint-400 bg-mint-50'
            } else if (revealed && chosen && !correct) {
              style = 'border-coral-300 bg-coral-50'
            } else if (revealed) {
              style = 'border-grape-100 bg-white opacity-55'
            }
            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(index)}
                disabled={revealed}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition-all disabled:cursor-default ${style}`}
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
                  {revealed && correct ? '✓' : revealed && chosen ? '✗' : LETTERS[index]}
                </span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>

        {selected !== null && (
          <div
            className={`animate-fade-up mt-4 rounded-2xl border-2 p-4 text-sm font-semibold ${
              isRight ? 'border-mint-200 bg-mint-50' : 'border-sun-200 bg-sun-50'
            }`}
          >
            <span className="font-black">{isRight ? '✅ Correct! ' : '💡 Not quite. '}</span>
            {question.explain}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold text-ink-soft">
            {isRight ? 'Nice! +5 XP' : 'Read the explanation, then keep going.'}
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={next}
            disabled={selected === null}
          >
            {current === total - 1 ? 'See my score 🎯' : 'Next question →'}
          </button>
        </div>
      </div>
    </section>
  )
}
