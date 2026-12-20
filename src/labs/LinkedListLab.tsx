import { useEffect, useState } from 'react'
import LabFrame from '../components/LabFrame'

const MAX_NODES = 7

function nextValue(): number {
  return 10 + Math.floor(Math.random() * 89)
}

export default function LinkedListLab() {
  const [items, setItems] = useState<number[]>([14, 27, 38, 45])
  const [message, setMessage] = useState(
    'Follow the arrows from the head. The last node points to null.',
  )
  const [walking, setWalking] = useState(false)
  const [walkIdx, setWalkIdx] = useState(-1)

  useEffect(() => {
    if (!walking) return
    if (walkIdx >= items.length) {
      setWalking(false)
      setMessage('Reached null — that is the end of the list. 🌈')
      return
    }
    setMessage(
      walkIdx === 0
        ? 'Start at the head. This is node 1.'
        : `Follow the pointer to node ${walkIdx + 1}...`,
    )
    const timer = window.setTimeout(() => setWalkIdx((current) => current + 1), 650)
    return () => window.clearTimeout(timer)
  }, [walking, walkIdx, items.length])

  const stopWalk = () => {
    setWalking(false)
    setWalkIdx(-1)
  }

  const addHead = () => {
    if (items.length >= MAX_NODES) {
      setMessage('This demo holds 7 nodes. Remove one first!')
      return
    }
    stopWalk()
    const value = nextValue()
    setItems([value, ...items])
    setMessage(`Added ${value} at the head — only a couple of pointer updates. O(1)!`)
  }

  const addTail = () => {
    if (items.length >= MAX_NODES) {
      setMessage('This demo holds 7 nodes. Remove one first!')
      return
    }
    stopWalk()
    const value = nextValue()
    setItems([...items, value])
    setMessage(`Added ${value} at the tail. We walked the chain to get there — O(n).`)
  }

  const removeHead = () => {
    if (items.length === 0) {
      setMessage('The list is empty — there is no head to remove!')
      return
    }
    stopWalk()
    const removed = items[0]
    setItems(items.slice(1))
    setMessage(`Removed the head (${removed}). The next node becomes the head — O(1).`)
  }

  const removeTail = () => {
    if (items.length === 0) {
      setMessage('The list is empty — there is no tail to remove!')
      return
    }
    stopWalk()
    const removed = items[items.length - 1]
    setItems(items.slice(0, -1))
    setMessage(`Removed the tail (${removed}). Finding it meant walking the chain — O(n).`)
  }

  const startWalk = () => {
    if (items.length === 0) {
      setMessage('Nothing to walk — add a node first!')
      return
    }
    setWalkIdx(0)
    setWalking(true)
  }

  return (
    <LabFrame title="Linked list workshop">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="pill border-2 border-coral-100 bg-coral-50 text-coral-600">
          🔗 head → ... → null
        </span>
        <span className="text-sm font-semibold text-ink-soft">
          Adding at the head is O(1); walking to a position is O(n).
        </span>
      </div>

      <div className="mb-4 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{message}</span>
      </div>

      <div className="overflow-x-auto rounded-2xl border-2 border-coral-100 bg-coral-50/30 p-4">
        <div className="flex min-h-24 min-w-max items-center gap-1.5">
          {items.length === 0 && (
            <div className="flex items-center gap-2 text-sm font-bold text-ink-soft">
              <span className="pill bg-white text-ink-soft">head</span>
              <span className="text-coral-300">→</span>
              <span className="grid h-14 w-16 place-items-center rounded-xl border-2 border-dashed border-ink-soft/30 text-xs font-black">
                null
              </span>
            </div>
          )}

          {items.map((value, index) => (
            <div key={`${value}-${index}`} className="flex items-center gap-1.5">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`text-[10px] font-black uppercase tracking-wider text-coral-500 ${
                    index === 0 || index === items.length - 1 ? '' : 'invisible'
                  }`}
                >
                  {index === 0 ? 'head' : 'tail'}
                </span>
                <div
                  className={`flex h-16 w-16 flex-col items-center justify-center rounded-xl border-2 transition-all ${
                    walkIdx === index
                      ? '-translate-y-1 border-sun-400 bg-sun-100 ring-4 ring-sun-200'
                      : 'border-coral-200 bg-white'
                  }`}
                >
                  <span className="font-display text-lg font-semibold leading-none">{value}</span>
                  <span className="mt-1 text-[9px] font-black uppercase tracking-wider text-ink-soft/60">
                    next
                  </span>
                </div>
              </div>
              <span className="pb-4 text-lg font-black text-coral-300">→</span>
            </div>
          ))}

          {items.length > 0 && (
            <div className="flex flex-col items-center gap-1 pb-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-transparent">end</span>
              <div className="grid h-16 w-16 place-items-center rounded-xl border-2 border-dashed border-ink-soft/30 text-xs font-black text-ink-soft">
                null
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={addHead}>
          ⬅ Add at head
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={addTail}>
          Add at tail ➡
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={removeHead}>
          🗑 Remove head
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={removeTail}>
          🗑 Remove tail
        </button>
        <button
          type="button"
          className="btn btn-sun btn-sm ml-auto"
          onClick={startWalk}
          disabled={walking}
        >
          {walking ? '🚶 Walking...' : '🚶 Walk the list'}
        </button>
      </div>
    </LabFrame>
  )
}
