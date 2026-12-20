/**
 * CodeExecutionTrace — debugger-style step-through of algorithm execution.
 * Shows code with line numbers, current line highlighted, and variable values
 * that update as execution progresses.
 *
 * Usage:
 *   <CodeExecutionTrace
 *     code={`function foo(n) {\n  let i = 0\n  while (i < n) { i++ }\n  return i\n}`}
 *   trace={[
 *     { line: 1, vars: { n: 5 }, note: 'Start function' },
 *     { line: 2, vars: { n: 5, i: 0 }, note: 'Initialize i = 0' },
 *     { line: 3, vars: { n: 5, i: 0 }, note: 'Check i < n (0 < 5 → true)' },
 *     ...
 *   ]}
 *   currentStep={0}
 *   onStepChange={step => setStep(step)}
 *   totalSteps={trace.length}
 *   isPlaying={false}
 *   onTogglePlay={togglePlay}
 *   currentTime={currentTime}
 *   onTimeChange={setTime}
 *   duration={duration}
 * }
 */

interface TraceStep {
  line: number
  vars: Record<string, unknown>
  note: string
}

interface CodeExecutionTraceProps {
  code: string
  trace: TraceStep[]
  currentStep: number
  totalSteps: number
  onStepChange: (step: number) => void
  isPlaying: boolean
  onTogglePlay: () => void
  currentTime: number
  onTimeChange: (time: number) => void
  duration: number
  className?: string
}

export default function CodeExecutionTrace({
  code,
  trace,
  currentStep,
  totalSteps,
  onStepChange,
  isPlaying,
  onTogglePlay,
  currentTime,
  onTimeChange,
  duration,
  className = '',
}: CodeExecutionTraceProps) {
  const currentTrace = trace[currentStep]
  const lines = code.split('\n')

  const handleStepChange = (step: number) => {
    onStepChange(Math.max(0, Math.min(totalSteps - 1, step)))
  }

  const handleTimeChange = (value: number) => {
    const step = Math.floor((value / duration) * totalSteps)
    onTimeChange(value)
    handleStepChange(step)
  }

  const getVarColor = (value: unknown) => {
    if (typeof value === 'number') return 'text-sun-700 font-mono font-bold'
    return 'text-coral-700 font-mono font-bold'
  }

  return (
    <div className={`${className} rounded-xl border-2 border-grape-100 bg-white overflow-hidden flex flex-col h-full`}>
      {/* Header controls */}
      <div className="px-4 py-3 bg-grape-50 border-b border-grape-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
            Execution Trace
          </span>
          <span className="w-2 h-2 rounded-full bg-mint-500 animate-pulse" />
          <span className="text-xs font-bold text-mint-700">Running</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold transition-all ${
              isPlaying
                ? 'bg-coral-50 text-coral-700 border border-coral-200'
                : 'bg-white text-ink-soft border border-grape-100 hover:border-grape-200'
            }"
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            onClick={() => handleStepChange(currentStep - 1)}
            className="px-2 py-1 rounded-md text-xs font-bold text-ink-soft border border-grape-100 hover:bg-grape-50"
            disabled={currentStep === 0}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => handleStepChange(currentStep + 1)}
            className="px-2 py-1 rounded-md text-xs font-bold text-ink-soft border border-grape-100 hover:bg-grape-50"
            disabled={currentStep >= totalSteps - 1}
          >
            →
          </button>
          <span className="text-xs font-mono font-bold text-ink">
            {currentStep + 1} / {totalSteps}
          </span>
        </div>
      </div>

      {/* Code editor */}
      <div className="flex-1 overflow-auto bg-[#0a0a12] p-4">
        <div className="flex">
          {/* Line numbers */}
          <div className="flex-none w-12 text-right pr-3 text-xs font-mono text-grape-600">
            {lines.map((_, i) => (
              <div key={i} className="mb-1 select-none">
                {i + 1}
              </div>
            ))}
          </div>
          {/* Code lines */}
          <div className="flex-1 overflow-x-auto">
            <pre className="m-0 p-0 text-xs font-mono text-ede7ff leading-[1.5] whitespace-pre">
              {lines.map((line, i) => {
                const isActive = currentTrace?.line === i + 1
                return (
                  <div
                    key={i}
                    className={`mb-1 pl-2 border-l-2 ${
                      isActive
                        ? 'border-mint-500 bg-mint-50/50 text-white'
                        : 'border-transparent text-grape-400 hover:bg-[#1a1a2e]'
                    }`}
                  >
                    {line.replace(/</g, '&lt;').replace(/>/g, '&gt;')}
                  </div>
                )
              })}
            </pre>
          </div>
        </div>
      </div>

      {/* Variables panel */}
      <div className="border-t border-grape-100 p-4 bg-grape-50">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-ink-soft">
            Variables
          </span>
          <span className="text-xs font-bold text-ink">
            {currentStep + 1} / {totalSteps}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {currentTrace ? (
            Object.entries(currentTrace.vars).map(([name, value]) => (
              <div
                key={name}
                className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white border border-grape-100 text-sm font-semibold"
              >
                <span className="text-ink">{name}</span>
                <span className={getVarColor(value)}>{String(value)}</span>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-xs text-ink-soft text-center">
              No variables in scope
            </div>
          )}
        </div>

        {/* Explanation */}
        {currentTrace && (
          <div className="mt-3 rounded-lg border border-sun-100 bg-sun-50 p-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-sun-700">💡</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-sun-700">
                Explanation
              </span>
            </div>
            <p className="text-sm font-semibold leading-relaxed text-ink/85">
              {currentTrace.note}
            </p>
          </div>
        )}
      </div>

      {/* Timeline scrubber */}
      <div className="px-4 py-3 bg-white border-t border-grape-100">
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={(e) => handleTimeChange(Number(e.target.value))}
            className="w-full accent-grape-600"
          />
        </div>
        <div className="flex justify-between mt-1 text-[10px] font-bold text-ink-soft">
          <span>Start</span>
          <span>End</span>
        </div>
      </div>
    </div>
  )
}
