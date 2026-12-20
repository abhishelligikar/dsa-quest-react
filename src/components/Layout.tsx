import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { leetcodeCount } from '../data/leetcode'
import { striverCount } from '../data/striver'
import { getBadges } from '../lib/badges'
import { useProgress } from '../lib/progress'
import ThemeToggle from './ThemeToggle'
import Menu from './Menu'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function Layout() {
  const { data, level, resetProgress } = useProgress()
  const badgeCount = getBadges(data).length
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleReset = () => {
    if (window.confirm('Reset all XP, lessons and badges? This cannot be undone.')) {
      resetProgress()
    }
  }

  return (
    <div className="flex min-h-svh flex-col">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-28 top-16 h-80 w-80 rounded-full bg-grape-200/40 blur-3xl" />
        <div className="absolute -right-24 top-64 h-72 w-72 rounded-full bg-sun-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-mint-200/30 blur-3xl" />
      </div>

      <ScrollToTop />

      {/* Left Sidebar Navigation */}
      <aside
        className={`fixed left-0 top-14 bottom-0 z-40 w-64 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } bg-white border-r-2 border-grape-100 shadow-lg`}
      >
        <div className="flex h-full flex-col">
          <div className="p-3 border-b border-grape-100 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2" aria-label="DSA by AK home">
              <img
                src="/favicon.svg"
                alt=""
                className="h-8 w-8 drop-shadow-[0_2px_0_rgba(76,29,149,0.35)]"
              />
              <span className="font-display text-sm font-semibold text-ink">DSA by AK</span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg border-2 border-grape-100 bg-white text-ink hover:border-grape-200"
              aria-label="Collapse sidebar"
            >
              ←
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <Menu />
          </div>
          <div className="p-3 border-t border-grape-100 bg-grape-50">
            <button
              type="button"
              onClick={handleReset}
              className="w-full py-2 rounded-lg border-2 border-coral-100 bg-coral-50 text-coral-700 font-bold text-xs"
            >
              🔄 Reset Progress
            </button>
          </div>
        </div>
      </aside>

      {/* Sidebar toggle button (shown when sidebar is closed) */}
      {!sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="fixed left-0 top-20 z-50 p-2 rounded-r-lg border-r border-grape-100 bg-white shadow-lg"
          aria-label="Open navigation"
        >
          ☰
        </button>
      )}

      <header className="sticky top-0 z-50 border-b-2 border-grape-100/80 bg-cream/85 backdrop-blur-md md:pl-64">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          {/* Sidebar toggle for mobile */}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border-2 border-grape-100 bg-white text-ink hover:border-grape-200"
            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? '✕' : '☰'}
          </button>

          <Link to="/" className="flex items-center gap-2.5" aria-label="DSA by AK home">
            <img
              src="/favicon.svg"
              alt=""
              className="h-11 w-11 drop-shadow-[0_3px_0_rgba(76,29,149,0.35)]"
            />
            <span className="leading-none">
              <span className="block font-display text-xl font-semibold">DSA by AK</span>
              <span className="mt-1 hidden text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft sm:block">
                Learn by playing
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="pill border-2 border-coral-100 bg-coral-50 text-coral-600">
              🔥 {data.streak}
              <span className="hidden sm:inline">
                day{data.streak === 1 ? '' : 's'}
              </span>
            </span>
            <span className="pill border-2 border-sun-100 bg-sun-50 text-sun-600">
              ⚡ {data.xp}
              <span className="hidden sm:inline">XP</span>
            </span>
            <span className="pill hidden border-2 border-grape-700 bg-grape-600 text-white sm:inline-flex">
              Lv {level.level}
            </span>
            <ThemeToggle className="hidden sm:block" />
          </div>
        </div>
      </header>

      <main className={`mx-auto w-full max-w-6xl flex-1 px-4 pb-12 ${sidebarOpen ? 'md:pl-64' : ''}`}>
        <Outlet />
      </main>

      <footer className={`border-t-2 border-grape-100/70 bg-white/40 ${sidebarOpen ? 'md:pl-64' : ''}`}>
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm font-semibold text-ink-soft sm:flex-row">
          <p>
            14 lessons · 13 labs · {leetcodeCount} LeetCode + {striverCount} Striver problems ·
            {badgeCount} badges — progress saved on this device.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg px-2 py-1 text-xs font-bold text-ink-soft/70 underline-offset-4 transition hover:text-coral-600 hover:underline"
          >
            Reset progress
          </button>
        </div>
      </footer>
    </div>
  )
}
