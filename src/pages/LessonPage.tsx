import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import LabRenderer from '../components/LabRenderer'
import Quiz from '../components/Quiz'
import CodeChallenge from '../components/CodeChallenge'
import LeetCodeCorner from '../components/LeetCodeCorner'
import { challenges } from '../data/challenges'
import { leetcodeProblems } from '../data/leetcode'
import { getLessonIndex, lessons } from '../data/lessons'
import { units } from '../data/units'
import { celebrate } from '../lib/confetti'
import { useProgress } from '../lib/progress'
import { UNIT_STYLES } from '../lib/unitStyles'
import NotFound from './NotFound'

const CALLOUT_STYLES: Record<'grape' | 'sun' | 'mint' | 'coral' | 'sky', string> = {
  grape: 'border-grape-200 bg-grape-50',
  sun: 'border-sun-200 bg-sun-50',
  mint: 'border-mint-200 bg-mint-50',
  coral: 'border-coral-200 bg-coral-50',
  sky: 'border-sky-200 bg-sky-50',
}

export default function LessonPage() {
  const { lessonId } = useParams()
  const { data, completeLesson } = useProgress()
  const [justCompletedId, setJustCompletedId] = useState<string | null>(null)

  const lesson = lessons.find((item) => item.id === lessonId)
  if (!lesson) return <NotFound />

  const unit = units.find((item) => item.id === lesson.unitId)
  if (!unit) return <NotFound />

  const index = getLessonIndex(lesson.id)
  const previous = lessons[index - 1]
  const next = lessons[index + 1]
  const completed = data.completed.includes(lesson.id)
  const justCompleted = justCompletedId === lesson.id
  const unitStyle = UNIT_STYLES[unit.color]
  const practice = leetcodeProblems[lesson.id]

  const handleComplete = () => {
    completeLesson(lesson.id)
    setJustCompletedId(lesson.id)
    celebrate(130, 0.35)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="pt-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-soft transition hover:text-grape-700"
          >
            ← Quest map
          </Link>
          <span className="text-xs font-black uppercase tracking-wider text-ink-soft/70">
            Lesson {index + 1} of {lessons.length}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className={`pill ${unitStyle.chip}`}>
            {unit.emoji} {unit.title}
          </span>
          <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
            ⏱ {lesson.minutes} min
          </span>
          <span className="pill border-2 border-sun-100 bg-sun-50 text-sun-600">⚡ +50 XP</span>
          {completed && (
            <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
              ✓ Completed
            </span>
          )}
        </div>

        <div className="mt-4 flex items-start gap-4">
          <span
            className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl border-2 border-grape-100 bg-grape-50 text-3xl shadow-[0_4px_0_#eee5fb]"
            aria-hidden
          >
            {lesson.emoji}
          </span>
          <div>
            <h1 className="text-3xl leading-tight sm:text-4xl">{lesson.title}</h1>
            <p className="mt-2 font-semibold text-ink-soft">{lesson.summary}</p>
          </div>
        </div>
      </div>

      <article className="mt-8 space-y-8">
        {lesson.sections.map((section, sectionIndex) => (
          <section key={sectionIndex}>
            <h2 className="text-2xl">{section.heading}</h2>
            <div className="mt-3 space-y-3">
              {section.body.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="text-[17px] leading-relaxed text-ink/85">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.callout && (
              <aside
                className={`mt-4 flex gap-3 rounded-2xl border-2 p-4 ${
                  CALLOUT_STYLES[section.callout.tone ?? 'grape']
                }`}
              >
                <span className="text-2xl" aria-hidden>
                  {section.callout.icon}
                </span>
                <div>
                  <p className="text-sm font-black">{section.callout.title}</p>
                  <p className="mt-0.5 text-sm font-semibold leading-relaxed text-ink/80">
                    {section.callout.text}
                  </p>
                </div>
              </aside>
            )}
          </section>
        ))}
      </article>

      <div className="card mt-8 bg-grape-50/60 p-5">
        <h2 className="font-display text-lg font-semibold">✨ Key ideas to remember</h2>
        <ul className="mt-3 space-y-2">
          {lesson.keyPoints.map((point) => (
            <li key={point} className="flex gap-2 text-sm font-semibold leading-relaxed text-ink/85">
              <span className="mt-0.5 shrink-0">✔️</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {lesson.lab && (
        <section className="mt-10">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h2 className="text-2xl">Try it yourself</h2>
            <span className="pill bg-sun-100 text-sun-600">interactive</span>
          </div>
          {lesson.labIntro && (
            <p className="mb-4 font-semibold text-ink/80">{lesson.labIntro}</p>
          )}
          <LabRenderer key={lesson.id} lab={lesson.lab} />
        </section>
      )}

      <Quiz key={lesson.id} lesson={lesson} />

      {challenges[lesson.id] && (
        <CodeChallenge
          key={`code-${lesson.id}`}
          lessonId={lesson.id}
          challenge={challenges[lesson.id]}
        />
      )}

      {practice && <LeetCodeCorner key={`leetcode-${lesson.id}`} problems={practice} />}

      <div
        className={`card mt-10 ${
          completed ? 'border-mint-200 bg-mint-50/50' : 'border-grape-200'
        }`}
      >
        <div className="p-5 sm:p-6">
          {completed ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint-500 text-2xl font-black text-white">
                ✓
              </span>
              <div className="flex-1">
                <h2 className="text-xl">
                  {justCompleted ? 'Quest complete! +50 XP 🎉' : 'Quest complete!'}
                </h2>
                <p className="text-sm font-semibold text-ink-soft">
                  Nice work. Your XP and badge progress are saved on this device.
                </p>
              </div>
              {next ? (
                <Link to={`/lesson/${next.id}`} className="btn btn-primary btn-sm shrink-0">
                  Next: {next.title} →
                </Link>
              ) : (
                <Link to="/" className="btn btn-primary btn-sm shrink-0">
                  Back to the map
                </Link>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <h2 className="text-xl">Feeling good about this one?</h2>
                <p className="text-sm font-semibold text-ink-soft">
                  Mark the quest complete to bank 50 XP. The quiz is optional — you can retake it
                  anytime and your best score stays.
                </p>
              </div>
              <button
                type="button"
                onClick={handleComplete}
                className="btn btn-sun shrink-0"
              >
                🎉 Complete quest (+50 XP)
              </button>
            </div>
          )}
        </div>
      </div>

      <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Lesson navigation">
        {previous ? (
          <Link
            to={`/lesson/${previous.id}`}
            className="card card-hover flex items-center gap-3 p-4"
          >
            <span className="text-2xl" aria-hidden>
              ←
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-black uppercase tracking-wider text-ink-soft">
                Previous
              </span>
              <span className="block truncate font-display font-semibold">{previous.title}</span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link
            to={`/lesson/${next.id}`}
            className="card card-hover flex items-center justify-end gap-3 p-4 text-right sm:col-start-2"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-black uppercase tracking-wider text-ink-soft">
                Up next
              </span>
              <span className="block truncate font-display font-semibold">{next.title}</span>
            </span>
            <span className="text-2xl" aria-hidden>
              →
            </span>
          </Link>
        )}
      </nav>
    </div>
  )
}
