import { useState } from 'react'
import CodeExecutionTrace from '../components/CodeExecutionTrace'

/**
 * CodeExecutionTracePage — interactive debugger-style walkthrough of
 * classic DSA algorithms. Step through execution line-by-line with
 * live variable values and explanations.
 */

const codeExamples: Record<string, {
  code: string
  trace: { line: number; vars: Record<string, unknown>; note: string }[]
}> = {
  'two-sum': {
    code: `function twoSum(nums, target) {
  const seen = new Map()
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    if (seen.has(need)) return [seen.get(need), i]
    seen.set(nums[i], i)
  }
  return []
}`,
    trace: [
      { line: 1, vars: { nums: '[2,7,11,15]', target: 9 }, note: 'Initialize empty map' },
      { line: 2, vars: { i: 0 }, note: 'Start loop at index 0' },
      { line: 3, vars: { need: 7 }, note: 'need = 9 - 2 = 7' },
      { line: 4, vars: { seen: {} }, note: '7 not in map yet' },
      { line: 5, vars: { seen: { 2: 0 } }, note: 'Store 2 at index 0' },
      { line: 2, vars: { i: 1 }, note: 'Move to index 1' },
      { line: 3, vars: { need: 2 }, note: 'need = 9 - 7 = 2' },
      { line: 4, vars: { seen: { 2: 0 } }, note: '2 IS in map at index 0' },
      { line: 4, vars: { result: [0, 1] }, note: 'Return [0, 1]' },
    ],
  },
  'binary-search': {
    code: `function findPeakElement(nums) {
  let low = 0
  let high = nums.length - 1
  while (low < high) {
    const mid = Math.floor((low + high) / 2)
    if (nums[mid] < nums[mid + 1]) low = mid + 1
    else high = mid
  }
  return low
}`,
    trace: [
      { line: 1, vars: { nums: '[1,2,3,1]' }, note: 'Initialize low=0, high=3' },
      { line: 2, vars: { low: 0, high: 3 }, note: 'low < high (0 < 3)' },
      { line: 3, vars: { mid: 1 }, note: 'mid = floor(1.5) = 1' },
      { line: 4, vars: { nums: '[1,2,3,1]' }, note: 'nums[1]=2 < nums[2]=3 → true' },
      { line: 4, vars: { low: 2 }, note: 'low = mid + 1 = 2' },
      { line: 2, vars: { low: 2, high: 3 }, note: 'low < high (2 < 3)' },
      { line: 3, vars: { mid: 2 }, note: 'mid = floor(2.5) = 2' },
      { line: 4, vars: { nums: '[1,2,3,1]' }, note: 'nums[2]=3 < nums[3]=1 → false' },
      { line: 4, vars: { high: 2 }, note: 'high = mid = 2' },
      { line: 2, vars: { low: 2, high: 2 }, note: 'low < high (2 < 2) → false' },
      { line: 5, vars: { result: 2 }, note: 'Return low = 2' },
    ],
  },
  'kadane': {
    code: `function maxSubArray(nums) {
  let best = nums[0]
  let current = nums[0]
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i])
    best = Math.max(best, current)
  }
  return best
}`,
    trace: [
      { line: 1, vars: { nums: '[-2,1,-3,4]' }, note: 'best = -2, current = -2' },
      { line: 2, vars: { i: 1 }, note: 'i = 1, nums[1] = 1' },
      { line: 3, vars: { current: 1 }, note: 'max(1, -2+1=-1) = 1' },
      { line: 4, vars: { best: 1 }, note: 'max(-2, 1) = 1' },
      { line: 2, vars: { i: 2 }, note: 'i = 2, nums[2] = -3' },
      { line: 3, vars: { current: -2 }, note: 'max(-3, 1+(-3)=-2) = -2' },
      { line: 4, vars: { best: 1 }, note: 'max(1, -2) = 1' },
      { line: 2, vars: { i: 3 }, note: 'i = 3, nums[3] = 4' },
      { line: 3, vars: { current: 4 }, note: 'max(4, -2+4=2) = 4' },
      { line: 4, vars: { best: 4 }, note: 'max(1, 4) = 4' },
    ],
  },
}

interface ProblemOption {
  id: string
  name: string
  description: string
}

const PROBLEMS: ProblemOption[] = [
  {
    id: 'two-sum',
    name: 'Two Sum',
    description: 'Hash map approach — O(n) time, O(n) space',
  },
  {
    id: 'binary-search',
    name: 'Find Peak Element',
    description: 'Binary search on indices — O(log n) time, O(1) space',
  },
  {
    id: 'kadane',
    name: 'Kadane\'s Algorithm',
    description: 'Maximum subarray — O(n) time, O(1) space',
  },
]

export default function CodeExecutionTracePage() {
  const [selectedId, setSelectedId] = useState('two-sum')
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(6000)

  const example = codeExamples[selectedId]
  const totalSteps = example.trace.length

  const handleProblemChange = (id: string) => {
    setSelectedId(id)
    setCurrentStep(0)
    setCurrentTime(0)
    setDuration(example.trace.length * 2000)
  }

  const handleStepChange = (step: number) => {
    setCurrentStep(Math.max(0, Math.min(totalSteps - 1, step)))
  }

  const handleTimeChange = (value: number) => {
    setCurrentTime(value)
    const step = Math.floor((value / duration) * totalSteps)
    setCurrentStep(Math.max(0, Math.min(totalSteps - 1, step)))
  }

  return (
    <div className="pb-6">
      <section className="pt-8">
        <div className="card relative overflow-hidden border-sun-200">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sun-200/50 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-grape-200/40 blur-3xl" />
          </div>

          <div className="relative p-5 sm:p-8">
            <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
              🐛 Code Execution Trace
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Debugger-Style Walkthrough
              <span className="block text-xl text-grape-600 sm:text-2xl">Step through algorithms line by line</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Watch variables change in real time as the algorithm executes. Step forward, backward,
              or auto-play to understand how each algorithm works internally.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="col-span-full lg:col-span-2">
            <div className="card overflow-hidden border-grape-100">
              <CodeExecutionTrace
                code={example.code}
                trace={example.trace}
                currentStep={currentStep}
                totalSteps={totalSteps}
                onStepChange={handleStepChange}
                isPlaying={isPlaying}
                onTogglePlay={() => setIsPlaying(!isPlaying)}
                currentTime={currentTime}
                onTimeChange={handleTimeChange}
                duration={duration}
              />
            </div>
          </div>

          <div className="col-span-full lg:col-span-1 space-y-6">
            <div className="card p-4">
              <h3 className="font-display text-sm font-semibold mb-4">Select Problem</h3>
              <div className="space-y-2">
                {PROBLEMS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleProblemChange(p.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg border border-transparent transition-all ${
                      selectedId === p.id
                        ? 'bg-grape-50 text-grape-700 border border-grape-200'
                        : 'bg-white text-ink-soft border border-grape-100 hover:bg-grape-50 hover:border-grape-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{p.name}</span>
                      <span className="text-[10px] font-bold text-grape-700">{p.id.split('-')[0].toUpperCase()}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-ink-soft mt-1">{p.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h3 className="font-display text-sm font-semibold mb-4">Current Problem</h3>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl" aria-hidden>📍</span>
                <span className="text-sm font-semibold">{example.trace[currentStep]?.line || 1}</span>
              </div>
              <div className="space-y-2">
                {example.trace[currentStep]?.vars && Object.entries(example.trace[currentStep].vars).map(([name, value]) => (
                  <div key={name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white border border-grape-100 text-sm">
                    <span className="font-semibold text-ink">{name}</span>
                    <span className={`font-mono font-bold ${typeof value === 'number' ? 'text-sun-700' : 'text-coral-700'}`}>
                      {String(value)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg border border-sun-100 bg-sun-50 p-3">
                <p className="text-sm font-semibold leading-relaxed text-ink/85">
                  {example.trace[currentStep]?.note || 'Select a problem to begin'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
