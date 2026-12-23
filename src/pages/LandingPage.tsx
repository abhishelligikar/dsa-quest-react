import { Link, useLocation } from 'react-router-dom'
import Mascot from '../components/Mascot'

export default function LandingPage() {
  const location = useLocation()

  const navLinks = [
    { label: 'Learn', href: '/dashboard' },
    { label: 'Patterns', href: '/patterns' },
    { label: 'Striver 180', href: '/striver' },
    { label: 'Progress', href: '/progress' },
  ]

  const features = [
    {
      emoji: '🎮',
      title: 'Learn like a game',
      description:
        'No walls of text. Byte walks you through each data structure with playful lessons, animations, and hands-on labs.',
    },
    {
      emoji: '💻',
      title: 'Code in the browser',
      description:
        'Write and run code right in the lesson. Instant feedback, visual traces, and complexity breakdowns — no setup required.',
    },
    {
      emoji: '🏆',
      title: 'XP, streaks & badges',
      description:
        'Earn XP for every quest, keep your streak alive, and collect badges as you master arrays, graphs, DP, and more.',
    },
    {
      emoji: '📋',
      title: 'Interview ready',
      description:
        'Practice Striver&rsquo;s 180 and LeetCode-style problems with full JavaScript solutions and plain-English explanations.',
    },
  ]

  const steps = [
    {
      step: '01',
      title: 'Pick a quest',
      description: 'Choose a lesson — arrays, linked lists, trees, graphs, or dynamic programming.',
    },
    {
      step: '02',
      title: 'Watch it animate',
      description: 'See how algorithms work step by step with visual traces you can pause and replay.',
    },
    {
      step: '03',
      title: 'Code & level up',
      description: 'Write your solution, run tests, earn XP and badges, and track your streak.',
    },
  ]

  return (
    <div className="min-h-svh flex flex-col text-ink">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-grape-100 bg-cream/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link
            to="/"
            className="flex items-center gap-2"
            aria-label="DSA by AK home"
            onClick={() => {}}
          >
            <img
              src="favicon.svg"
              alt=""
              className="h-8 w-8 drop-shadow-[0_2px_0_rgba(76,29,149,0.35)]"
            />
            <span className="font-display text-sm font-semibold text-ink">DSA by AK</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-ink-soft">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`transition ${
                  location.pathname === link.href ? 'text-grape-700' : 'text-ink-soft hover:text-grape-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/dashboard" className="text-sm font-bold text-ink-soft hover:text-grape-700">
              Log in
            </Link>
            <Link to="/dashboard" className="btn btn-primary text-sm px-4 py-2">
              Start free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-4 pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-grape-200/40 blur-[100px]" />
          <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-sun-200/40 blur-[100px]" />
          <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-mint-200/30 blur-[80px]" />
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center lg:gap-12">
            <div className="space-y-6 animate-fade-up">
              <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700 inline-block">
                ✨ 100% beginner friendly
              </span>
              <h1 className="text-4xl leading-[1.05] sm:text-5xl lg:text-7xl font-display font-semibold">
                Learn DSA like<br />
                <span className="block bg-gradient-to-r from-grape-700 via-grape-500 to-coral-500 bg-clip-text text-transparent">
                  it&rsquo;s a game.
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-lg font-semibold text-ink-soft">
                No jargon, no walls of text. Hang out with Byte, play with algorithms, earn XP and
                badges, and actually remember how data structures work.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/dashboard" className="btn btn-primary text-base px-8 py-3">
                  ▶ Start learning
                </Link>
                <Link
                  to="/patterns"
                  className="btn btn-ghost text-base px-8 py-3"
                >
                  🗺 Explore patterns
                </Link>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-ink-soft">
                <li>✅ 14 bite-sized lessons</li>
                <li>✅ 13 hands-on labs</li>
                <li>✅ LeetCode & Striver practice</li>
                <li>✅ XP, streaks &amp; badges</li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-sm animate-float-slow">
              <div className="relative rounded-[36px] border-2 border-grape-100 bg-gradient-to-br from-grape-50 via-white to-sun-50 p-6 pt-10 shadow-[0_10px_0_#eee5fb]">
                <div className="absolute -top-4 left-6 rounded-2xl border-2 border-grape-200 bg-white px-3 py-1.5 text-xs font-black text-grape-700 shadow-[0_3px_0_#ece2ff]">
                  Ready for a quest? 👋
                </div>
                <span className="absolute -left-4 top-24 animate-float rounded-xl border-2 border-sky-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-sky-600 shadow-[0_3px_0_#e0f2fe]">
                  O(log n)
                </span>
                <span className="absolute -right-3 top-40 animate-float rounded-xl border-2 border-sun-200 bg-white px-2.5 py-1 text-lg shadow-[0_3px_0_#fef0c0]">
                  🍕
                </span>
                <span className="absolute -bottom-4 right-6 animate-float-slow rounded-xl border-2 border-mint-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-mint-700 shadow-[0_3px_0_#d1fae5]">
                  {'{ }'}
                </span>
                <Mascot className="mx-auto w-52 sm:w-60" />
                <div className="mt-2 text-center">
                  <p className="font-display text-xl font-semibold">Meet Byte</p>
                  <p className="text-sm font-bold text-ink-soft">Your algorithm sidekick</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-grape-50 border-y border-grape-100">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-semibold sm:text-4xl">Everything you need</h2>
            <p className="mt-3 text-lg text-ink-soft">Built for learners who want to actually understand, not just memorize.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="card p-6 hover:border-grape-200 transition border"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-grape-100 bg-white text-2xl mb-4">
                  {feature.emoji}
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm font-semibold text-ink-soft leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-semibold sm:text-4xl">How it works</h2>
            <p className="mt-3 text-lg text-ink-soft">Three steps to mastering data structures.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 rounded-full border-2 border-grape-200 bg-white flex items-center justify-center font-black text-grape-700 shadow-[0_4px_0_#ece2ff]">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm font-semibold text-ink-soft leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="card p-8 sm:p-12 text-center border-grape-200 bg-gradient-to-r from-grape-600 to-grape-700 text-white relative overflow-hidden">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-[80px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-display font-semibold sm:text-4xl mb-4">
                Ready to level up?
              </h2>
              <p className="text-lg text-grape-100 mb-8 max-w-xl mx-auto">
                Join hundreds of learners mastering DSA through play. Your first lesson is free.
              </p>
              <Link to="/dashboard" className="btn btn-primary text-base px-8 py-3 shadow-lg">
                Get started for free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-grape-100 bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-semibold text-ink-soft">
          <div className="flex items-center gap-2">
            <img
              src="favicon.svg"
              alt=""
              className="h-6 w-6 drop-shadow-[0_2px_0_rgba(76,29,149,0.35)]"
            />
            <span className="font-display text-sm font-semibold text-ink">DSA by AK</span>
          </div>
          <p>Made with ❤️ for learners everywhere.</p>
        </div>
      </footer>
    </div>
  )
}
