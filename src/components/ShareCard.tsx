import { useProgress } from '../lib/progress'

interface ShareCardProps {
  className?: string
}

export default function ShareCard({ className = '' }: ShareCardProps) {
  const { data, level } = useProgress()

  const striverCount = data.striverSolved.length
  const lessonCount = data.completed.length
  const challengeCount = data.challenges.length

  return (
    <div className={`${className} animate-pop`}>
      <div className="rounded-2xl border-2 border-grape-200 bg-gradient-to-br from-grape-50 via-white to-sun-50 p-6 shadow-lg relative overflow-hidden">
        {/* Decorative corner elements */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-grape-100 rounded-bl-full opacity-50" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-sun-100 rounded-tr-full opacity-50" />

        <div className="relative z-10 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-2xl border-2 border-grape-300 bg-white flex items-center justify-center text-2xl">
              🏆
            </div>
            <div>
              <p className="font-display text-sm font-bold text-ink">DSA by AK</p>
              <p className="text-[11px] text-ink-soft">Progress Report</p>
            </div>
          </div>

          <div className="w-full space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Level</span>
              <span className="font-display text-lg font-bold text-grape-700">
                {level.level}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Title</span>
              <span className="text-sm font-bold text-ink">{level.title}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">XP</span>
              <span className="font-mono text-lg font-bold text-ink">{data.xp}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Problems Solved</span>
              <span className="font-mono text-lg font-bold text-mint-700">
                {striverCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Lessons</span>
              <span className="font-mono text-lg font-bold text-sun-700">
                {lessonCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Challenges</span>
              <span className="font-mono text-lg font-bold text-coral-700">
                {challengeCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Current Streak</span>
              <span className="font-mono text-lg font-bold text-coral-600">
                🔥 {data.streak} days
              </span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-grape-100 flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
              Generated on {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="mt-3 btn btn-primary w-full"
        onClick={() => {
          const text = `🏆 DSA by AK Progress\nLevel ${level.level} — ${level.title}\nXP: ${data.xp}\nProblems: ${striverCount}\nLessons: ${lessonCount}\nChallenges: ${challengeCount}\nStreak: 🔥 ${data.streak} days\n\n#DSAQuest #LearningToCode`
          navigator.clipboard.writeText(text)
        }}
      >
        📋 Copy progress summary
      </button>
    </div>
  )
}
