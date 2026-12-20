import { useState } from 'react'
import { PATTERN_QUIZZES } from '../data/pattern-quiz'

interface QuizCardProps {
  patternId: string
}

export default function PatternQuiz({ patternId }: QuizCardProps) {
  const questions = PATTERN_QUIZZES[patternId]

  if (!questions || questions.length === 0) {
    return null
  }

  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [score, setScore] = useState(0)

  const question = questions[currentIndex]

  const handleSelect = (idx: number) => {
    setSelected(idx)
    setSubmitted(true)
  }

  const handleNext = () => {
    if (selected === question.correctIndex) {
      setScore((prev) => prev + 1)
    }
    setSelected(null)
    setSubmitted(false)
    if (currentIndex + 1 >= questions.length) {
      setCompleted(true)
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const restart = () => {
    setCurrentIndex(0)
    setSelected(null)
    setSubmitted(false)
    setCompleted(false)
    setScore(0)
  }

  if (completed) {
    return (
      <div className="card p-6 text-center border-mint-200 bg-mint-50">
        <div className="text-4xl mb-3">🎉</div>
        <h3 className="font-display text-xl font-semibold text-mint-700">Quiz Complete!</h3>
        <p className="mt-2 text-sm font-semibold text-ink/85">
          You scored <span className="font-bold text-mint-700">{score}</span> / {questions.length}
        </p>
        {score === questions.length && (
          <p className="mt-1 text-xs font-bold text-mint-600">Perfect score! 🌟</p>
        )}
        <button
          type="button"
          className="mt-4 btn btn-mint w-full"
          onClick={restart}
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="card p-4 sm:p-5 border-mint-200 bg-mint-50/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-semibold text-mint-700">
          🧠 Pattern Quiz: {patternId.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
        </h3>
        <span className="text-xs font-bold text-mint-700">
          Question {currentIndex + 1} / {questions.length}
        </span>
      </div>

      <div className="bg-white rounded-xl border-2 border-mint-200 p-4">
        <p className="text-sm font-semibold text-ink leading-relaxed mb-4">
          {question.question}
        </p>
        <div className="space-y-2">
          {question.options.map((opt, idx) => {
            const isSelected = selected === idx
            const isCorrect = idx === question.correctIndex
            const showResult = submitted && (isCorrect || isSelected)
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`w-full text-left px-3 py-2 rounded-lg border-2 text-left text-sm font-semibold transition-all ${
                  showResult
                    ? isCorrect
                      ? 'border-mint-400 bg-mint-50 text-mint-700'
                      : 'border-coral-300 bg-coral-50 text-coral-700'
                    : 'border-grape-100 bg-white text-ink-soft hover:border-grape-200 hover:bg-grape-50'
                }`}
              >
                {String.fromCharCode(65 + idx)}. {opt}
                {showResult && isCorrect && <span className="ml-2 text-mint-700 font-bold">✓</span>}
                {showResult && isSelected && !isCorrect && <span className="ml-2 text-coral-700 font-bold">✗</span>}
              </button>
            )
          })}
        </div>
        {submitted && question.explanation && (
          <div className="mt-3 rounded-lg border border-mint-200 bg-mint-50 p-3">
            <p className="text-sm font-semibold text-mint-700">{question.explanation}</p>
          </div>
        )}
        {!submitted && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="btn btn-mint btn-sm"
              disabled={selected === null}
              onClick={handleNext}
            >
              Submit Answer
            </button>
          </div>
        )}
        {submitted && !completed && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="btn btn-mint btn-sm"
              onClick={handleNext}
            >
              Next Question →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
