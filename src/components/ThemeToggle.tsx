import { useProgress } from '../lib/progress'
import { playSound } from '../lib/sounds'

interface ThemeToggleProps {
  className?: string
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { data, toggleTheme } = useProgress()

  const isDark = data.theme === 'dark'
  const soundEnabled = data.soundEnabled

  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme()
        playSound('click', soundEnabled)
      }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`btn btn-ghost btn-sm shrink-0 ${className}`}
    >
      {isDark ? (
        <>
          <span aria-hidden>☀️</span>
          <span className="sr-only">Light mode</span>
        </>
      ) : (
        <>
          <span aria-hidden>🌙</span>
          <span className="sr-only">Dark mode</span>
        </>
      )}
    </button>
  )
}
