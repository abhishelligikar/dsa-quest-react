import { useEffect, useMemo, useState } from 'react'
import LabFrame from '../components/LabFrame'

const NODES: Record<string, { x: number; y: number; label: string }> = {
  A: { x: 50, y: 12, label: 'A' },
  B: { x: 20, y: 40, label: 'B' },
  C: { x: 80, y: 40, label: 'C' },
  D: { x: 10, y: 72, label: 'D' },
  E: { x: 50, y: 70, label: 'E' },
  F: { x: 90, y: 72, label: 'F' },
}

const EDGES: Array<[string, string]> = [
  ['A', 'B'],
  ['A', 'C'],
  ['A', 'E'],
  ['B', 'D'],
  ['D', 'E'],
  ['C', 'F'],
  ['E', 'F'],
]

const ADJACENCY: Record<string, string[]> = {
  A: ['B', 'C', 'E'],
  B: ['A', 'D'],
  C: ['A', 'F'],
  D: ['B', 'E'],
  E: ['A', 'D', 'F'],
  F: ['C', 'E'],
}

type Mode = 'bfs' | 'dfs'

interface TraversalStep {
  node: string
  frontier: string[]
  visited: string[]
  edges: Array<[string, string]>
  note: string
}

function buildSteps(mode: Mode): TraversalStep[] {
  const steps: TraversalStep[] = []
  const visited: string[] = []
  const seen = new Set<string>(['A'])
  const frontier: string[] = ['A']
  const parent: Record<string, string | null> = { A: null }

  while (frontier.length > 0) {
    const node = mode === 'bfs' ? frontier.shift()! : frontier.pop()!
    if (visited.includes(node)) continue
    visited.push(node)

    const next: string[] = []
    for (const neighbour of ADJACENCY[node]) {
      if (!seen.has(neighbour)) {
        seen.add(neighbour)
        parent[neighbour] = node
        next.push(neighbour)
        frontier.push(neighbour)
      }
    }

    steps.push({
      node,
      visited: [...visited],
      frontier: [...frontier],
      edges: Object.entries(parent)
        .filter((entry): entry is [string, string] => entry[1] !== null)
        .map(([child, from]) => [from, child]),
      note:
        mode === 'bfs'
          ? `Dequeued ${node}. ${next.length > 0 ? `Enqueued ${next.join(', ')}.` : 'No new neighbours.'}`
          : `Popped ${node}. ${next.length > 0 ? `Pushed ${next.join(', ')}.` : 'No new neighbours.'}`,
    })
  }

  return steps
}

export default function GraphLab() {
  const [mode, setMode] = useState<Mode>('bfs')
  const steps = useMemo(() => buildSteps(mode), [mode])
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing || index >= steps.length - 1) return
    const timer = window.setTimeout(() => setIndex((current) => current + 1), 700)
    return () => window.clearTimeout(timer)
  }, [playing, index, steps.length])

  const step = steps[Math.min(index, steps.length - 1)]
  const atEnd = index >= steps.length - 1
  const playingNow = playing && !atEnd
  const visited = step?.visited ?? []
  const activeNode = atEnd ? null : step?.node

  const chooseMode = (next: Mode) => {
    setMode(next)
    setIndex(0)
    setPlaying(true)
  }

  const visitedEdges = new Set<string>()
  for (const [from, to] of step?.edges ?? []) {
    visitedEdges.add(`${from}-${to}`)
  }

  return (
    <LabFrame title="Graph explorer: BFS vs DFS">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="pill border-2 border-sky-100 bg-sky-50 text-sky-600">
          🗺️ Start at A · 6 nodes · 7 edges
        </span>
        <span className="text-sm font-semibold text-ink-soft">
          {atEnd ? 'Traversal complete!' : playing ? 'Exploring…' : 'Start a traversal below.'}
        </span>
      </div>

      <div className="relative h-72 overflow-hidden rounded-2xl border-2 border-sky-100 bg-sky-50/40 sm:h-80">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
          {EDGES.map(([from, to]) => {
            const a = NODES[from]
            const b = NODES[to]
            const active =
              visitedEdges.has(`${from}-${to}`) || visitedEdges.has(`${to}-${from}`)
            return (
              <line
                key={`${from}-${to}`}
                x1={`${a.x}%`}
                y1={`${a.y}%`}
                x2={`${b.x}%`}
                y2={`${b.y}%`}
                stroke={active ? '#7dd3fc' : '#dccdff'}
                strokeWidth={5}
                strokeLinecap="round"
              />
            )
          })}
        </svg>

        {Object.entries(NODES).map(([name, pos]) => {
          const isVisited = visited.includes(name)
          const isActive = activeNode === name
          return (
            <div
              key={name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              <div
                className={`grid h-14 w-14 place-items-center rounded-full border-4 font-display text-lg font-semibold shadow-sm transition-all duration-300 ${
                  isActive
                    ? 'scale-110 border-sun-400 bg-sun-300 text-ink shadow-[0_0_0_6px_rgba(253,230,138,0.5)]'
                    : isVisited
                      ? 'border-mint-400 bg-mint-200 text-mint-700'
                      : 'border-white bg-white text-ink'
                }`}
              >
                {name}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          className={`btn btn-sm ${mode === 'bfs' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => chooseMode('bfs')}
        >
          🌊 BFS (queue)
        </button>
        <button
          type="button"
          className={`btn btn-sm ${mode === 'dfs' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => chooseMode('dfs')}
        >
          🤿 DFS (stack)
        </button>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto]">
        <div className="rounded-2xl border-2 border-grape-100 bg-white p-3">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
            Visit order
          </p>
          <div className="mt-2 flex min-h-8 flex-wrap items-center gap-1">
            {visited.length === 0 && (
              <span className="text-sm font-semibold text-ink-soft">Nothing yet…</span>
            )}
            {visited.map((name, position) => (
              <span key={`${name}-${position}`} className="flex items-center gap-1">
                <span
                  className={`inline-grid h-8 min-w-8 place-items-center rounded-lg border-2 px-1.5 font-mono text-sm font-black ${
                    position === visited.length - 1
                      ? 'border-sun-400 bg-sun-100 text-sun-600'
                      : 'border-mint-200 bg-mint-50 text-mint-700'
                  }`}
                >
                  {name}
                </span>
                {position < visited.length - 1 && (
                  <span className="text-xs font-black text-ink-soft/30">→</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="min-w-36 rounded-2xl border-2 border-grape-100 bg-grape-50/60 p-3">
          <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
            {mode === 'bfs' ? 'Queue (front → back)' : 'Stack (bottom → top)'}
          </p>
          <div className="mt-2 flex min-h-8 flex-wrap items-center gap-1">
            {step?.frontier.length === 0 && (
              <span className="text-xs font-semibold text-ink-soft">empty</span>
            )}
            {step?.frontier.map((name, position) => (
              <span
                key={`${name}-${position}`}
                className="inline-grid h-7 min-w-7 place-items-center rounded-md border-2 border-grape-200 bg-white px-1 font-mono text-xs font-black text-ink"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{step?.note}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => {
            if (atEnd) {
              setIndex(0)
              setPlaying(true)
            } else {
              setPlaying((value) => !value)
            }
          }}
        >
          {playingNow ? '⏸ Pause' : atEnd ? '↺ Replay' : '▶ Play'}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setPlaying(false)
            setIndex((current) => Math.max(0, current - 1))
          }}
          disabled={index === 0}
        >
          ◀ Back
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setPlaying(false)
            setIndex((current) => Math.min(steps.length - 1, current + 1))
          }}
          disabled={atEnd}
        >
          Step ▶
        </button>
        <span className="ml-auto pill border-2 border-grape-100 bg-white text-ink-soft">
          Step {index + 1} / {steps.length}
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-ink-soft">
        💡 {mode === 'bfs'
          ? 'BFS uses a queue, so it finishes every node one edge away before going deeper — perfect for shortest paths.'
          : 'DFS uses a stack, so it dives as far as it can down one path before backing up.'}
      </p>
    </LabFrame>
  )
}
