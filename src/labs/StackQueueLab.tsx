import { useState } from 'react'
import LabFrame from '../components/LabFrame'

type Mode = 'stack' | 'queue'

const STACK_TOKENS = ['🍕', '🍩', '🍓', '🧁', '🍿', '🍪']
const QUEUE_TOKENS = ['🧑', '👩', '🧔', '👧', '👦', '🧓']

const MAX_ITEMS = 6

export default function StackQueueLab({ mode }: { mode: Mode }) {
  const [items, setItems] = useState<string[]>([])
  const [nextToken, setNextToken] = useState(0)
  const [message, setMessage] = useState(
    mode === 'stack'
      ? 'Push a plate onto the pile. The newest one is always on top.'
      : 'Enqueue a visitor at the back. The first one in gets served first.',
  )

  const tokens = mode === 'stack' ? STACK_TOKENS : QUEUE_TOKENS

  const add = () => {
    if (items.length >= MAX_ITEMS) {
      setMessage('The demo is full — remove something first!')
      return
    }
    const token = tokens[nextToken % tokens.length]
    setItems([...items, token])
    setNextToken((current) => current + 1)
    setMessage(
      mode === 'stack'
        ? `Pushed ${token} onto the top — O(1). It will be the first one out.`
        : `Enqueued ${token} at the back — O(1). They will wait their turn.`,
    )
  }

  const remove = () => {
    if (items.length === 0) {
      setMessage(
        mode === 'stack' ? 'The pile is empty. Push something first!' : 'The line is empty!',
      )
      return
    }
    const token = mode === 'stack' ? items[items.length - 1] : items[0]
    setItems(mode === 'stack' ? items.slice(0, -1) : items.slice(1))
    setMessage(
      mode === 'stack'
        ? `Popped ${token} off the top. Last in, first out!`
        : `Dequeued ${token} from the front. First in, first out!`,
    )
  }

  const peek = () => {
    if (items.length === 0) {
      setMessage('Nothing to peek at yet — add something first.')
      return
    }
    const token = mode === 'stack' ? items[items.length - 1] : items[0]
    setMessage(
      mode === 'stack'
        ? `The top is ${token}. Peek looks without removing.`
        : `The front is ${token}. Peek looks without serving them.`,
    )
  }

  const clear = () => {
    setItems([])
    setMessage('Cleared! Start again whenever you like.')
  }

  return (
    <LabFrame title={mode === 'stack' ? 'Stack playground' : 'Queue playground'}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`pill border-2 ${
            mode === 'stack'
              ? 'border-mint-200 bg-mint-50 text-mint-700'
              : 'border-sky-200 bg-sky-50 text-sky-600'
          }`}
        >
          {mode === 'stack' ? '🥞 LIFO — Last In, First Out' : '🎟️ FIFO — First In, First Out'}
        </span>
        <span className="text-sm font-semibold text-ink-soft">
          {mode === 'stack' ? 'The newest item is on top.' : 'The oldest item is at the front.'}
        </span>
      </div>

      <div className="mb-4 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{message}</span>
      </div>

      {mode === 'stack' ? (
        <div className="flex min-h-64 flex-col-reverse items-center justify-start gap-2 rounded-2xl border-2 border-mint-100 bg-mint-50/40 p-4">
          {items.length === 0 && (
            <div className="my-auto text-center">
              <p className="text-4xl">🍽️</p>
              <p className="mt-2 text-sm font-bold text-ink-soft">The pile is empty</p>
            </div>
          )}
          {items.map((token, index) => (
            <div
              key={`${token}-${index}`}
              className="animate-pop flex w-52 items-center justify-between rounded-xl border-2 border-mint-300 bg-white px-4 py-2.5 shadow-[0_3px_0_#a7f3d0]"
            >
              <span className="text-2xl">{token}</span>
              {index === items.length - 1 ? (
                <span className="pill bg-mint-500 text-white">TOP</span>
              ) : (
                <span className="text-[10px] font-black uppercase tracking-wider text-ink-soft/50">
                  plate {index + 1}
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-40 items-center gap-2 overflow-x-auto rounded-2xl border-2 border-sky-100 bg-sky-50/40 p-4">
          {items.length === 0 && (
            <div className="my-auto w-full text-center">
              <p className="text-4xl">🎟️</p>
              <p className="mt-2 text-sm font-bold text-ink-soft">The line is empty</p>
            </div>
          )}
          {items.length > 0 && (
            <span className="mr-1 shrink-0 text-[11px] font-bold text-ink-soft/60">
              served first →
            </span>
          )}
          {items.map((token, index) => (
            <div key={`${token}-${index}`} className="animate-pop flex shrink-0 flex-col items-center gap-1">
              <div className="flex w-16 flex-col items-center rounded-xl border-2 border-sky-300 bg-white px-2 py-3 shadow-[0_3px_0_#bae6fd]">
                <span className="text-2xl">{token}</span>
              </div>
              <span
                className={`text-[10px] font-black uppercase tracking-wider ${
                  index === 0 ? 'text-sky-600' : index === items.length - 1 ? 'text-grape-600' : 'text-transparent'
                }`}
              >
                {index === 0 ? 'front' : index === items.length - 1 ? 'back' : '·'}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={add}>
          {mode === 'stack' ? '⬆ Push' : '➕ Enqueue'}
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={remove}>
          {mode === 'stack' ? '⬇ Pop' : '➡ Dequeue'}
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={peek}>
          👀 Peek
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={clear}>
          🧹 Clear
        </button>
        <span className="ml-auto pill border-2 border-grape-100 bg-white text-ink-soft">
          {items.length} / {MAX_ITEMS}
        </span>
      </div>
    </LabFrame>
  )
}
