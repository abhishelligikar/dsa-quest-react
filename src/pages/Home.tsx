import { Link } from 'react-router-dom'
import LessonCard from '../components/LessonCard'
import Mascot from '../components/Mascot'
import StreakCalendar from '../components/StreakCalendar'
import ShareCard from '../components/ShareCard'
import { leetcodeCount } from '../data/leetcode'
import { striverCount } from '../data/striver'
import { lessons, lessonsForUnit } from '../data/lessons'
import { units } from '../data/units'
import { getBadges } from '../lib/badges'
import { useProgress } from '../lib/progress'
import { UNIT_STYLES } from '../lib/unitStyles'

export default function Home() {
  const { data, level } = useProgress()
  const badges = getBadges(data)
  const earnedBadges = badges.filter((badge) => badge.earned).length
  const completedCount = data.completed.length
  const percent = Math.round((completedCount / lessons.length) * 100)
  const nextLesson = lessons.find((lesson) => !data.completed.includes(lesson.id)) ?? lessons[lessons.length - 1]
  const allDone = completedCount === lessons.length
  const ctaLabel =
    completedCount === 0 ? 'Start learning' : allDone ? 'Revisit a quest' : 'Continue learning'
  const xpPercent = Math.round((level.progress / level.totalForLevel) * 100)

  return (
    <div className="pb-4">
      <section className="relative grid items-center gap-8 pt-8 sm:pt-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="animate-fade-up">
          <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
            ✨ 100% beginner friendly
          </span>
          <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Learn DSA like
            <br />
            <span className="bg-gradient-to-r from-grape-700 via-grape-500 to-coral-500 bg-clip-text text-transparent">
              it&rsquo;s a game.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-lg font-semibold text-ink-soft">
            No jargon, no walls of text. Hang out with Byte, play with algorithms, earn XP and
            badges, and actually remember how data structures work. Then take it further with
            LeetCode practice and the {striverCount}-problem Striver sheet.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/lesson/${nextLesson.id}`} className="btn btn-primary text-base">
              ▶ {ctaLabel}
            </Link>
            <Link to="/striver" className="btn btn-ghost text-base">
              🎯 Striver&rsquo;s 180
            </Link>
            <a href="#quest-map" className="btn btn-ghost text-base">
              🗺 Explore the map
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-ink-soft">
            <li>✅ 14 bite-sized lessons</li>
            <li>✅ 13 hands-on labs</li>
            <li>✅ {leetcodeCount} LeetCode problems</li>
            <li>✅ {striverCount} Striver problems</li>
            <li>✅ XP, streaks &amp; badges</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative rounded-[36px] border-2 border-grape-100 bg-gradient-to-br from-grape-50 via-white to-sun-50 p-6 pt-10 shadow-[0_10px_0_#eee5fb]">
            <div className="absolute -top-4 left-6 rounded-2xl border-2 border-grape-200 bg-white px-3 py-1.5 text-xs font-black text-grape-700 shadow-[0_3px_0_#ece2ff]">
              Ready for a quest? 👋
            </div>
            <span className="absolute -left-4 top-24 animate-float-slow rounded-xl border-2 border-sky-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-sky-600 shadow-[0_3px_0_#e0f2fe]">
              O(log n)
            </span>
            <span className="absolute -right-3 top-40 animate-float rounded-xl border-2 border-sun-200 bg-white px-2.5 py-1 text-lg shadow-[0_3px_0_#fef0c0]">
              🍕
            </span>
            <span className="absolute -bottom-4 right-6 animate-float-slow rounded-xl border-2 border-mint-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-mint-700 shadow-[0_3px_0_#d1fae5]">
              {'{ }'}
            </span>
            <Mascot className="mx-auto w-52 animate-float sm:w-60" />
            <div className="mt-2 text-center">
              <p className="font-display text-xl font-semibold">Meet Byte</p>
              <p className="text-sm font-bold text-ink-soft">Your algorithm sidekick</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-ink-soft">
              Your level
            </span>
            <span className="pill bg-grape-600 text-white">Lv {level.level}</span>
          </div>
          <p className="mt-1 font-display text-xl font-semibold">{level.title}</p>
          <div className="mt-3 h-3 overflow-hidden rounded-full border-2 border-grape-100 bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-grape-400 to-grape-600 transition-all duration-500"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs font-bold text-ink-soft">
            {data.xp} XP · {level.toNext} XP to level {level.level + 1}
          </p>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-ink-soft">
              Daily streak
            </span>
            <span className="pill bg-coral-50 text-coral-600">🔥 on fire</span>
          </div>
          <p className="mt-1 font-display text-3xl font-semibold text-coral-600">
            {data.streak} day{data.streak === 1 ? '' : 's'}
          </p>
          <StreakCalendar className="mt-3" />
          <p className="mt-2 text-xs font-bold text-ink-soft">
            Best streak: {data.bestStreak} day{data.bestStreak === 1 ? '' : 's'}. Come back tomorrow
            to keep it going!
          </p>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-ink-soft">
              Quest progress
            </span>
            <span className="pill bg-mint-50 text-mint-700">🏅 {earnedBadges}/{badges.length}</span>
          </div>
          <p className="mt-1 font-display text-3xl font-semibold text-mint-700">{percent}%</p>
          <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-grape-100 bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-mint-300 to-mint-500 transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs font-bold text-ink-soft">
            {completedCount} of {lessons.length} lessons complete
          </p>
        </div>
      </section>

      <section className="mt-10">
        <ShareCard />
      </section>

      <section id="quest-map" className="mt-12 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
              Your journey
            </p>
            <h2 className="text-3xl">The quest map</h2>
            <p className="mt-1 font-semibold text-ink-soft">
              Start anywhere, but the path is designed to build up.
            </p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-semibold text-grape-700">{percent}%</p>
            <p className="text-xs font-bold text-ink-soft">
              {completedCount} of {lessons.length} lessons
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-8">
          {units.map((unit, unitIndex) => {
            const unitLessons = lessonsForUnit(unit.id)
            const done = unitLessons.filter((lesson) => data.completed.includes(lesson.id)).length
            const style = UNIT_STYLES[unit.color]
            return (
              <div key={unit.id}>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 text-2xl ${style.icon}`}
                    aria-hidden
                  >
                    {unit.emoji}
                  </span>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-ink-soft/70">
                      Unit {unitIndex + 1}
                    </p>
                    <h3 className="text-xl font-semibold">{unit.title}</h3>
                    <p className="text-sm font-semibold text-ink-soft">{unit.blurb}</p>
                  </div>
                  <span className={`pill ml-auto ${style.chip}`}>
                    {done}/{unitLessons.length} done
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {unitLessons.map((lesson) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      index={lessons.findIndex((item) => item.id === lesson.id)}
                      completed={data.completed.includes(lesson.id)}
                      bestScore={data.quizBest[lesson.id]}
                      challengeDone={data.challenges.includes(lesson.id)}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mt-12">
        <div className="card relative overflow-hidden border-grape-200 bg-gradient-to-r from-grape-50 via-white to-sun-50 p-5 sm:p-6">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-sun-200/60 blur-3xl" />
          </div>
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-coral-200 bg-coral-50 text-2xl">
                🎯
              </span>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
                  Interview mode
                </p>
                <h2 className="text-2xl">Striver&rsquo;s 180</h2>
                <p className="mt-1 max-w-2xl text-sm font-semibold text-ink/80">
                  {striverCount} pattern-based problems across 17 modules, each with a full
                  JavaScript solution and a plain-English explanation. Track what you solve as you
                  go.
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {['Arrays', 'Binary Search', 'Graphs', 'DP', 'Tries'].map((name) => (
                    <span
                      key={name}
                      className="rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-black text-grape-700"
                    >
                      {name}
                    </span>
                  ))}
                  <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-black text-grape-700">
                    +12 more
                  </span>
                </div>
              </div>
            </div>
            <Link to="/striver" className="btn btn-primary self-start sm:self-auto">
              Open the sheet →
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
              Collect them all
            </p>
            <h2 className="text-3xl">Badge shelf</h2>
            <p className="mt-1 font-semibold text-ink-soft">
              Small wins, big motivation. Can you earn every badge?
            </p>
          </div>
          <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
            🏅 {earnedBadges} of {badges.length} earned
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border-2 p-4 text-center transition ${
                badge.earned
                  ? 'border-sun-200 bg-sun-50 shadow-[0_4px_0_#fef0c0]'
                  : 'border-grape-100 bg-white/60 opacity-60 grayscale'
              }`}
            >
              <p className={`text-3xl ${badge.earned ? 'animate-pop' : ''}`}>
                {badge.earned ? badge.emoji : '🔒'}
              </p>
              <p className="mt-1.5 text-sm font-black leading-tight">{badge.title}</p>
              <p className="mt-1 text-[11px] font-semibold leading-snug text-ink-soft">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
