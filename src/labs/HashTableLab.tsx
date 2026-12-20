import { useState } from 'react'
import LabFrame from '../components/LabFrame'

const BUCKET_COUNT = 7

interface Entry {
  key: string
  value: string
}

/** A deliberately small, readable hash — sum of char codes, mod bucket count. */
function hashKey(key: string) {
  let sum = 0
  for (const char of key) sum += char.charCodeAt(0)
  return sum % BUCKET_COUNT
}

const PRESETS: Array<[string, string]> = [
  ['cat', '🐱 meow'],
  ['dog', '🐶 woof'],
  ['bird', '🐦 tweet'],
  ['fish', '🐟 blub'],
  ['frog', '🐸 ribbit'],
  ['lion', '🦁 roar'],
]

const INITIAL: Entry[] = PRESETS.map(([key, value]) => ({ key, value }))

function buildBuckets(entries: Entry[]) {
  const buckets: Entry[][] = Array.from({ length: BUCKET_COUNT }, () => [])
  for (const entry of entries) buckets[hashKey(entry.key)].push(entry)
  return buckets
}

export default function HashTableLab() {
  const [entries, setEntries] = useState<Entry[]>(INITIAL)
  const [keyInput, setKeyInput] = useState('')
  const [valueInput, setValueInput] = useState('')
  const [highlight, setHighlight] = useState<number | null>(null)
  const [lookupInput, setLookupInput] = useState('')
  const [lookupResult, setLookupResult] = useState<{ found: boolean; bucket: number } | null>(null)
  const [message, setMessage] = useState('Type a key — its hash decides the bucket.')

  const buckets = buildBuckets(entries)

  const insert = () => {
    const key = keyInput.trim().toLowerCase()
    if (!key) return
    if (entries.some((entry) => entry.key === key)) {
      setMessage(`"${key}" is already in the table. Try a lookup!`)
      setHighlight(hashKey(key))
      return
    }
    const value = valueInput.trim() || '✨ stored'
    const bucket = hashKey(key)
    const collision = buckets[bucket].length > 0
    setEntries((current) => [...current, { key, value }])
    setHighlight(bucket)
    setLookupResult(null)
    setMessage(
      collision
        ? `"${key}" hashed to bucket ${bucket} — collision! It joins the chain there.`
        : `"${key}" hashed to bucket ${bucket} and took the empty spot.`,
    )
    setKeyInput('')
    setValueInput('')
  }

  const lookup = () => {
    const key = lookupInput.trim().toLowerCase()
    if (!key) return
    const bucket = hashKey(key)
    const found = buckets[bucket].some((entry) => entry.key === key)
    setHighlight(bucket)
    setLookupResult({ found, bucket })
    setMessage(
      found
        ? `Found "${key}" in bucket ${bucket} in one jump, then a short chain check.`
        : `No "${key}" in bucket ${bucket}. The hash pointed us straight there — no full scan needed.`,
    )
  }

  const remove = (key: string) => {
    setEntries((current) => current.filter((entry) => entry.key !== key))
    setHighlight(hashKey(key))
    setLookupResult(null)
    setMessage(`Removed "${key}" from bucket ${hashKey(key)}.`)
  }

  const reset = () => {
    setEntries(INITIAL)
    setHighlight(null)
    setLookupResult(null)
    setMessage('Table reset. Try adding your own key!')
    setKeyInput('')
    setValueInput('')
    setLookupInput('')
  }

  return (
    <LabFrame title="Hash table coat check">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
          🔑 hash(key) → bucket 0–6
        </span>
        <span className="text-sm font-semibold text-ink-soft">
          {entries.length} entries · {BUCKET_COUNT} buckets
        </span>
      </div>

      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <input
          value={keyInput}
          onChange={(event) => setKeyInput(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && insert()}
          placeholder="key, e.g. whale"
          aria-label="Key to insert"
          className="w-full rounded-xl border-2 border-grape-100 bg-white px-3 py-2 text-sm font-bold text-ink outline-none focus:border-grape-300"
        />
        <input
          value={valueInput}
          onChange={(event) => setValueInput(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && insert()}
          placeholder="value, e.g. 🐋 splash"
          aria-label="Value to insert"
          className="w-full rounded-xl border-2 border-grape-100 bg-white px-3 py-2 text-sm font-bold text-ink outline-none focus:border-grape-300"
        />
        <button type="button" className="btn btn-primary btn-sm" onClick={insert}>
          ➕ Insert
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-3 py-2">
        <span className="text-[11px] font-black uppercase tracking-wider text-ink-soft">Lookup</span>
        <input
          value={lookupInput}
          onChange={(event) => setLookupInput(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && lookup()}
          placeholder="find a key…"
          aria-label="Key to look up"
          className="min-w-0 flex-1 rounded-lg border-2 border-grape-100 bg-cream/60 px-2.5 py-1.5 text-sm font-bold text-ink outline-none focus:border-grape-300"
        />
        <button type="button" className="btn btn-sun btn-sm" onClick={lookup}>
          🔍 Find
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
          ↺ Reset
        </button>
      </div>

      <div className="mb-3 flex min-h-11 items-center gap-2 rounded-2xl border-2 border-grape-100 bg-white px-4 py-2 text-sm font-bold text-ink">
        <span aria-hidden>💬</span>
        <span>{message}</span>
      </div>

      <div className="grid gap-2">
        {buckets.map((bucket, index) => {
          const isHot = highlight === index
          return (
            <div
              key={index}
              className={`flex items-stretch gap-2 rounded-xl border-2 p-1.5 transition ${
                isHot ? 'border-sun-400 bg-sun-50' : 'border-grape-100 bg-white'
              }`}
            >
              <span
                className={`grid w-9 shrink-0 place-items-center rounded-lg font-mono text-sm font-black ${
                  isHot ? 'bg-sun-300 text-ink' : 'bg-grape-50 text-grape-700'
                }`}
              >
                {index}
              </span>
              <div className="flex min-h-10 flex-wrap items-center gap-1.5">
                {bucket.length === 0 && (
                  <span className="text-xs font-semibold text-ink-soft/40">empty</span>
                )}
                {bucket.map((entry, chainIndex) => {
                  const isMatch =
                    lookupResult?.found &&
                    lookupResult.bucket === index &&
                    entry.key === lookupInput.trim().toLowerCase()
                  return (
                    <span key={entry.key} className="flex items-center gap-1.5">
                      {chainIndex > 0 && (
                        <span className="text-[11px] font-black text-ink-soft/30">→</span>
                      )}
                      <button
                        type="button"
                        onClick={() => remove(entry.key)}
                        title={`Remove ${entry.key}`}
                        className={`group flex items-center gap-1.5 rounded-lg border-2 px-2 py-1 text-xs font-bold transition hover:border-coral-300 hover:bg-coral-50 ${
                          isMatch
                            ? 'border-mint-400 bg-mint-100 text-mint-700'
                            : 'border-grape-200 bg-grape-50 text-ink'
                        }`}
                      >
                        <span className="font-mono">{entry.key}</span>
                        <span className="text-[11px] text-ink-soft">{entry.value}</span>
                        <span className="text-[10px] text-ink-soft/30 group-hover:text-coral-500">✕</span>
                      </button>
                    </span>
                  )
                })}
              </div>
              {bucket.length > 1 && (
                <span className="ml-auto shrink-0 self-center pr-1 text-[10px] font-black uppercase tracking-wider text-coral-500">
                  chain
                </span>
              )}
            </div>
          )
        })}
      </div>

      <p className="mt-3 text-sm font-semibold text-ink-soft">
        💡 Click an entry to remove it. Watch how a collision joins the chain in the same bucket.
      </p>
    </LabFrame>
  )
}
