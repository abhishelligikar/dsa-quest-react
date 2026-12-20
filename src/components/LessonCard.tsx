import { Link } from 'react-router-dom'
import { challenges } from '../data/challenges'
import { leetcodeProblems } from '../data/leetcode'
import type { LabSpec, Lesson } from '../types'

const LAB_ICON: Record<LabSpec['kind'], string> = {
  sorting: '📊',
  bigo: '📈',
  array: '🗄️',
  stackqueue: '🥞',
  linkedlist: '🔗',
  search: '🔍',
  tree: '🌳',
  recursion: '🌀',
  hashtable: '🔑',
  graph: '🗺️',
}

interface LessonCardProps {
  lesson: Lesson
  index: number
  completed: boolean
  bestScore?: number
  challengeDone?: boolean
}

export default function LessonCard({
  lesson,
  index,
  completed,
  bestScore,
  challengeDone = false,
}: LessonCardProps) {
  const practice = leetcodeProblems[lesson.id]
  return (
    <Link
      to={`/lesson/${lesson.id}`}
      className={`card card-hover group relative flex flex-col p-4 ${
        completed ? 'border-mint-200 bg-mint-50/40' : ''
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 text-2xl transition group-hover:rotate-6 ${
            completed ? 'border-mint-200 bg-white' : 'border-grape-100 bg-grape-50'
          }`}
          aria-hidden
        >
          {lesson.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-ink-soft/70">
            Lesson {index + 1}
          </p>
          <h4 className="mt-0.5 font-display text-lg font-semibold leading-snug text-ink">
            {lesson.title}
          </h4>
        </div>
        {completed && (
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint-500 text-sm font-black text-white">
            ✓
          </span>
        )}
      </div>

      <p className="mt-2 line-clamp-2 text-sm font-semibold text-ink-soft">{lesson.summary}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold text-ink-soft">
        <span>⏱ {lesson.minutes} min</span>
        {lesson.lab && (
          <span className="pill bg-grape-50 px-2 py-0.5 text-grape-700">
            {LAB_ICON[lesson.lab.kind]} Lab
          </span>
        )}
        {bestScore !== undefined && (
          <span className="pill bg-mint-50 px-2 py-0.5 text-mint-700">🧠 {bestScore}%</span>
        )}
        {challenges[lesson.id] && (
          <span
            className={`pill px-2 py-0.5 ${
              challengeDone ? 'bg-mint-100 text-mint-700' : 'bg-sun-50 text-sun-600'
            }`}
          >
            {challengeDone ? '✓ Code' : '💻 Code'}
          </span>
        )}
        {practice && (
          <span className="pill bg-sky-50 px-2 py-0.5 text-sky-600" title="LeetCode practice">
            🧩 {practice.length}
          </span>
        )}
        <span className="ml-auto font-black text-grape-600 transition group-hover:translate-x-0.5">
          Start →
        </span>
      </div>
    </Link>
  )
}
