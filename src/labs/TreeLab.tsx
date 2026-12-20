import { useEffect, useState } from 'react'
import LabFrame from '../components/LabFrame'

interface TreeNode {
  value: number
  left: TreeNode | null
  right: TreeNode | null
}

const TREE: TreeNode = {
  value: 50,
  left: {
    value: 30,
    left: { value: 20, left: null, right: null },
    right: { value: 40, left: null, right: null },
  },
  right: {
    value: 70,
    left: { value: 60, left: null, right: null },
    right: { value: 80, left: null, right: null },
  },
}

const POSITIONS: Record<number, { x: number; y: number }> = {
  50: { x: 50, y: 12 },
  30: { x: 27, y: 40 },
  70: { x: 73, y: 40 },
  20: { x: 14, y: 68 },
  40: { x: 39, y: 68 },
  60: { x: 61, y: 68 },
  80: { x: 86, y: 68 },
}

const EDGES: Array<[number, number]> = [
  [50, 30],
  [50, 70],
  [30, 20],
  [30, 40],
  [70, 60],
  [70, 80],
]

function bfs(root: TreeNode): number[] {
  const out: number[] = []
  const queue: TreeNode[] = [root]
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i]
    out.push(node.value)
    if (node.left) queue.push(node.left)
    if (node.right) queue.push(node.right)
  }
  return out
}

function preorder(node: TreeNode | null, out: number[] = []): number[] {
  if (!node) return out
  out.push(node.value)
  preorder(node.left, out)
  preorder(node.right, out)
  return out
}

function inorder(node: TreeNode | null, out: number[] = []): number[] {
  if (!node) return out
  inorder(node.left, out)
  out.push(node.value)
  inorder(node.right, out)
  return out
}

function postorder(node: TreeNode | null, out: number[] = []): number[] {
  if (!node) return out
  postorder(node.left, out)
  postorder(node.right, out)
  out.push(node.value)
  return out
}

type Traversal = 'bfs' | 'pre' | 'in' | 'post'

const TRAVERSALS: Record<
  Traversal,
  { label: string; short: string; order: number[]; note: string }
> = {
  bfs: {
    label: 'Breadth-first (level order)',
    short: 'BFS',
    order: bfs(TREE),
    note: 'BFS uses a queue and visits the tree one level at a time.',
  },
  pre: {
    label: 'Depth-first · pre-order',
    short: 'Pre-order',
    order: preorder(TREE),
    note: 'Pre-order visits node → left → right. Great for copying a tree.',
  },
  in: {
    label: 'Depth-first · in-order',
    short: 'In-order',
    order: inorder(TREE),
    note: 'In-order visits left → node → right. On a BST this comes out sorted!',
  },
  post: {
    label: 'Depth-first · post-order',
    short: 'Post-order',
    order: postorder(TREE),
    note: 'Post-order visits left → right → node. Great for deleting a tree.',
  },
}

const BUTTONS: Traversal[] = ['bfs', 'pre', 'in', 'post']

export default function TreeLab() {
  const [kind, setKind] = useState<Traversal>('bfs')
  const [step, setStep] = useState(-1)
  const [running, setRunning] = useState(false)

  const order = TRAVERSALS[kind].order

  useEffect(() => {
    if (!running) return
    if (step >= order.length - 1) {
      setRunning(false)
      return
    }
    const timer = window.setTimeout(() => setStep((current) => current + 1), 800)
    return () => window.clearTimeout(timer)
  }, [running, step, order])

  const run = (next: Traversal) => {
    setKind(next)
    setStep(0)
    setRunning(true)
  }

  const visited = step >= 0 ? order.slice(0, step + 1) : []
  const current = step >= 0 ? order[step] : null
  const done = step >= order.length - 1 && step >= 0

  return (
    <LabFrame title="Binary tree explorer">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="pill border-2 border-sky-100 bg-sky-50 text-sky-600">
          🌳 Root 50 · left smaller · right bigger
        </span>
        <span className="text-sm font-semibold text-ink-soft">
          {done ? 'Traversal complete!' : running ? 'Following the traversal...' : 'Pick a traversal below.'}
        </span>
      </div>

      <div className="relative h-72 overflow-hidden rounded-2xl border-2 border-sky-100 bg-sky-50/40 sm:h-80">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
          {EDGES.map(([from, to]) => {
            const a = POSITIONS[from]
            const b = POSITIONS[to]
            const active = visited.includes(from) && visited.includes(to)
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

        {Object.entries(POSITIONS).map(([valueStr, pos]) => {
          const value = Number(valueStr)
          const isVisited = visited.includes(value)
          const isCurrent = current === value
          return (
            <div
              key={value}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              <div
                className={`grid h-14 w-14 place-items-center rounded-full border-4 font-display text-lg font-semibold shadow-sm transition-all duration-300 ${
                  isCurrent
                    ? 'scale-110 border-sun-400 bg-sun-300 text-ink shadow-[0_0_0_6px_rgba(253,230,138,0.5)]'
                    : isVisited
                      ? 'border-mint-400 bg-mint-200 text-mint-700'
                      : 'border-white bg-white text-ink'
                }`}
              >
                {value}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {BUTTONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => run(option)}
            className={`btn btn-sm ${
              kind === option && (running || step >= 0)
                ? 'btn-primary'
                : 'btn-ghost'
            }`}
          >
            {TRAVERSALS[option].short}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-2xl border-2 border-grape-100 bg-white p-3">
        <p className="text-[10px] font-black uppercase tracking-wider text-ink-soft">
          {TRAVERSALS[kind].label}
        </p>
        <div className="mt-2 flex min-h-8 flex-wrap items-center gap-1">
          {visited.length === 0 && (
            <span className="text-sm font-semibold text-ink-soft">The visit order will appear here…</span>
          )}
          {visited.map((value, index) => (
            <span key={`${value}-${index}`} className="flex items-center gap-1">
              <span
                className={`inline-grid h-8 min-w-8 place-items-center rounded-lg border-2 px-1.5 text-sm font-black ${
                  index === visited.length - 1
                    ? 'border-sun-400 bg-sun-100 text-sun-600'
                    : 'border-mint-200 bg-mint-50 text-mint-700'
                }`}
              >
                {value}
              </span>
              {index < visited.length - 1 && (
                <span className="text-xs font-black text-ink-soft/30">→</span>
              )}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-3 text-sm font-semibold text-ink-soft">
        💡 {TRAVERSALS[kind].note}
      </p>
    </LabFrame>
  )
}
