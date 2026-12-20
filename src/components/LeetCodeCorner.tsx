import { useState } from 'react'
import type { LeetCodeProblem } from '../types'

const DIFFICULTY_STYLES: Record<LeetCodeProblem['difficulty'], string> = {
  Easy: 'border-mint-200 bg-mint-50 text-mint-700',
  Medium: 'border-sun-200 bg-sun-50 text-sun-600',
  Hard: 'border-coral-200 bg-coral-50 text-coral-600',
}

function ProblemCard({ problem }: { problem: LeetCodeProblem }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const url = `https://leetcode.com/problems/${problem.slug}/`

  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(problem.code)
      ok = true
    } catch {
      const area = document.createElement('textarea')
      area.value = problem.code
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      document.body.removeChild(area)
    }
    setCopied(ok)
    if (ok) window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <article className="card overflow-hidden">
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-grape-100 bg-grape-50 font-mono text-xs font-black text-grape-700">
            #{problem.id}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="font-display text-lg font-semibold leading-tight text-ink underline-offset-4 transition hover:text-grape-700 hover:underline"
              >
                {problem.title} <span className="text-sm">↗</span>
              </a>
              <span className={`pill border-2 ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                {problem.difficulty}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {problem.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-grape-50 px-1.5 py-0.5 text-[10px] font-bold text-grape-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-3 text-sm font-semibold leading-relaxed text-ink/85">{problem.summary}</p>

        <div className="mt-3 space-y-1.5 rounded-xl border-2 border-grape-100 bg-cream/50 p-3">
          {problem.examples.map((example, index) => (
            <div
              key={index}
              className="grid gap-x-2 gap-y-0.5 font-mono text-[11px] leading-relaxed text-ink/80 sm:grid-cols-[auto_1fr]"
            >
              <span className="font-black text-grape-600">Input</span>
              <span className="break-all">{example.input}</span>
              <span className="font-black text-mint-700">Output</span>
              <span className="break-all">{example.output}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <a href={url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
            Open on LeetCode ↗
          </a>
          <button
            type="button"
            className={`btn btn-sm ${open ? 'btn-ghost' : 'btn-primary'}`}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            {open ? '🙈 Hide solution' : '💡 Solution & explanation'}
          </button>
          <span className="ml-auto text-[11px] font-bold text-ink-soft">
            {problem.time} time · {problem.space} space
          </span>
        </div>
      </div>

      {open && (
        <div className="animate-fade-up border-t-2 border-grape-100 bg-grape-50/30 p-4 sm:p-5">
          <h4 className="flex items-center gap-2 font-display text-base font-semibold">
            <span aria-hidden>🧠</span> How it works
          </h4>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-ink/85">
            {problem.approach}
          </p>

          <div className="mt-4 overflow-hidden rounded-2xl border-2 border-[#3a2b5c] bg-[#241b3a]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-coral-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-sun-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint-400" />
              <span className="ml-2 font-mono text-[11px] font-bold text-grape-200/70">
                solution.js
              </span>
              <button
                type="button"
                onClick={() => void copy()}
                className="ml-auto rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-grape-100 transition hover:bg-white/20"
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 text-[12px] leading-relaxed text-[#ede7ff] sm:text-[13px]">
              <code className="font-mono">{problem.code}</code>
            </pre>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="pill border-2 border-sky-200 bg-sky-50 text-sky-600">
              ⏱ Time {problem.time}
            </span>
            <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
              💾 Space {problem.space}
            </span>
            <span className="pill border-2 border-grape-100 bg-white text-ink-soft">
              JavaScript
            </span>
          </div>

          <p className="mt-3 rounded-xl border-2 border-sun-200 bg-sun-50 px-3 py-2 text-sm font-semibold leading-relaxed text-ink/85">
            <span className="font-black text-sun-600">Takeaway: </span>
            {problem.takeaway}
          </p>
        </div>
      )}
    </article>
  )
}

interface LeetCodeCornerProps {
  problems: LeetCodeProblem[]
}

export default function LeetCodeCorner({ problems }: LeetCodeCornerProps) {
  if (problems.length === 0) return null

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-grape-600">
            Beyond the quest
          </p>
          <h2 className="text-2xl">LeetCode practice</h2>
        </div>
        <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
          🧩 {problems.length} {problems.length === 1 ? 'problem' : 'problems'}
        </span>
      </div>
      <p className="mt-2 font-semibold text-ink/80">
        Try each one on LeetCode first. Then reveal the JavaScript solution to compare approaches —
        no peeking required.
      </p>

      <div className="mt-4 space-y-3">
        {problems.map((problem) => (
          <ProblemCard key={problem.id} problem={problem} />
        ))}
      </div>
    </section>
  )
}
