import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { DailyQuestion } from '../lib/daily'
import { buildDailyQuestions, countDueReviews } from '../lib/daily'
import { celebrate } from '../lib/confetti'
import { todayKey, useProgress, XP_PER_REVIEW } from '../lib/progress'

const LETTERS = ['A', 'B', 'C', 'D', 'E']

const KIND_STYLES: Record<DailyQuestion['kind'], { label: string; chip: string }> = {
  pattern: {
    label: 'Pattern check',
    chip: 'border-grape-200 bg-grape-50 text-grape-700',
  },
  complexity: {
    label: 'Complexity check',
    chip: 'border-sky-200 bg-sky-50 text-sky-600',
  },
  quiz: {
    label: 'Quiz review',
    chip: 'border-sun-200 bg-sun-50 text-sun-600',
  },
}

export default function DailyBytePage() {
  const { data, completeDailyByte, recordReview } = useProgress()
  const today = todayKey()
  const alreadyCompleted = data.dailyByte.lastCompleted === today
  const due = countDueReviews(data)

  const [questions, setQuestions] = useState<DailyQuestion[]>(() => buildDailyQuestions(data))
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)
  const [earnedXp, setEarnedXp] = useState(0)

  const total = questions.length
  const question = questions[current]
  const score = answers.filter(Boolean).length
  const percent = total === 0 ? 0 : Math.round((score / total) * 100)
  const isRight = question ? selected === question.answer : false

  const choose = (index: number) => {
    if (selected !== null || !question) return
    setSelected(index)
    const correct = index === question.answer
    setAnswers((previous) => [...previous, correct])
    if (!alreadyCompleted) recordReview(question.key, correct)
  }

  const next = () => {
    if (selected === null) return
    if (current === total - 1) {
      const finalScore = answers.filter(Boolean).length
      if (!alreadyCompleted) {
        completeDailyByte(finalScore)
        setEarnedXp(finalScore * XP_PER_REVIEW)
        if (finalScore >= Math.ceil(total * 0.8)) celebrate(100, 0.35)
      }
      setFinished(true)
      return
    }
    setCurrent((index) => index + 1)
    setSelected(null)
  }

  const restart = () => {
    setQuestions(buildDailyQuestions(data))
    setCurrent(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
    setEarnedXp(0)
  }

  if (total === 0) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center">
        <p className="text-5xl">🌱</p>
        <h1 className="mt-3 text-3xl">Daily Byte is warming up</h1>
        <p className="mt-2 font-semibold text-ink-soft">
          Complete a lesson or solve a Striver problem, then come back for today&apos;s review mix.
        </p>
        <Link to="/" className="btn btn-primary mt-5">
          Back to the quest map
        </Link>
      </div>
    )
  }

  if (finished) {
    const emoji = percent === 100 ? '🌟' : percent >= 80 ? '🎉' : percent >= 50 ? '💪' : '🌱'
    const title =
      percent === 100
        ? 'Perfect Daily Byte!'
        : percent >= 80
          ? 'Review muscles flexed!'
          : percent >= 50
            ? 'Good warm-up!'
            : 'Every rep counts!'

    return (
      <div className="mx-auto max-w-2xl pb-6 pt-8">
        <div className="card p-6 text-center sm:p-8">
          <p className="animate-pop text-6xl">{emoji}</p>
          <h1 className="mt-3 text-3xl">{title}</h1>
          <p className="mt-2 text-sm font-bold text-ink-soft">
            You got {score} of {total} review cards right.
          </p>

          <div className="mx-auto mt-4 flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl border-2 border-grape-100 bg-grape-50 px-4 py-3">
            <span className="font-display text-4xl font-semibold text-grape-700">{percent}%</span>
            <span className="text-left text-xs font-bold text-ink-soft">
              today&apos;s score
              <br />
              best: {Math.max(data.dailyByte.bestScore, score)} of {total}
            </span>
          </div>

          {earnedXp > 0 ? (
            <p className="animate-pop mt-4 rounded-2xl border-2 border-mint-200 bg-mint-50 px-4 py-3 text-sm font-bold text-mint-700">
              ⚡ +{earnedXp} XP added. Correct cards move further out in your review schedule.
            </p>
          ) : alreadyCompleted ? (
            <p className="mt-4 rounded-2xl border-2 border-sun-200 bg-sun-50 px-4 py-3 text-sm font-bold text-ink/80">
              Practice round complete. The first Daily Byte of the day is the one that earns XP.
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={restart}>
              ↺ Practice again
            </button>
            <Link to="/" className="btn btn-ghost btn-sm">
              🗺 Back to the map
            </Link>
            <Link to="/striver" className="btn btn-ghost btn-sm">
              🎯 Open the Striver sheet
            </Link>
          </div>

          <p className="mt-5 text-xs font-semibold leading-relaxed text-ink-soft">
            Spaced repetition in action: cards you get right return after 1, 3, 7, 21 and 60 days.
            Cards you miss come back tomorrow.
          </p>
        </div>
      </div>
    )
  }

  const kind = KIND_STYLES[question.kind]

  return (
    <div className="pb-6">
      <section className="pt-8">
        <div className="card relative overflow-hidden border-grape-200 bg-gradient-to-r from-grape-50 via-white to-sun-50 p-5 sm:p-7">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full bg-sun-200/60 blur-3xl" />
            <div className="absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-grape-200/40 blur-3xl" />
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="pill border-2 border-coral-200 bg-coral-50 text-coral-600">
                ☀️ Daily Byte
              </span>
              <h1 className="mt-2 text-3xl leading-tight sm:text-4xl">
                Five minutes.
                <span className="block text-xl text-grape-600 sm:text-2xl">
                  Five cards to keep it sharp.
                </span>
              </h1>
              <p className="mt-2 max-w-xl text-sm font-semibold leading-relaxed text-ink/80">
                A tiny spaced-repetition session built from your Striver sheet and lesson quizzes.
                Two pattern checks, two complexity checks and one quiz question.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              <span className="pill border-2 border-coral-100 bg-white text-coral-600">
                🔥 {data.streak} day{data.streak === 1 ? '' : 's'}
              </span>
              <span className="pill border-2 border-grape-100 bg-white text-grape-700">
                🧠 {due} due
              </span>
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                🏅 Best {data.dailyByte.bestScore}/{total}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {questions.map((item, index) => (
              <span
                key={item.key}
                className={`h-2 rounded-full transition-all ${
                  index === current
                    ? 'w-8 bg-grape-500'
                    : index < current
                      ? answers[index]
                        ? 'w-2 bg-mint-400'
                        : 'w-2 bg-coral-300'
                      : 'w-2 bg-grape-100'
                }`}
              />
            ))}
          </div>
          <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
            {current + 1} / {total}
          </span>
        </div>

        <div className="card p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`pill border-2 ${kind.chip}`}>{kind.label}</span>
            <span className="text-[11px] font-bold text-ink-soft">
              +{XP_PER_REVIEW} XP per correct card
            </span>
          </div>

          <h2 className="mt-3 text-xl leading-snug sm:text-2xl">{question.prompt}</h2>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-ink/80">
            {question.detail}
          </p>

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
              <p>
                <span className="font-black">{isRight ? '✅ Correct! ' : '💡 Not quite. '}</span>
                {question.explain}
              </p>
              {question.external ? (
                <a
                  href={question.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-xs font-black text-grape-700 underline underline-offset-4"
                >
                  {question.linkLabel}
                </a>
              ) : (
                <Link
                  to={question.link}
                  className="mt-2 inline-block text-xs font-black text-grape-700 underline underline-offset-4"
                >
                  {question.linkLabel} →
                </Link>
              )}
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-xs font-semibold text-ink-soft">
              {selected === null
                ? 'Pick the answer that feels right.'
                : isRight
                  ? 'Locked in. +5 XP at the end.'
                  : 'Read the explanation — this card resets to tomorrow.'}
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={next}
              disabled={selected === null}
            >
              {current === total - 1 ? 'See my score 🎯' : 'Next card →'}
            </button>
          </div>
        </div>

        <p className="mt-3 text-center text-xs font-semibold text-ink-soft">
          Cards you know move out to 1, 3, 7, 21 and 60 days. Missed cards return tomorrow.
        </p>
      </section>
    </div>
  )
}
