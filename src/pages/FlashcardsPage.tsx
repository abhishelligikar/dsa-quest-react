import { useState } from 'react'
import { FLASHCARDS, FLASHCARD_CATEGORIES } from '../data/flashcards'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

export default function FlashcardsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [flipped, setFlipped] = useState<Set<string>>(new Set())
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredCards = selectedCategory === 'All'
    ? FLASHCARDS
    : FLASHCARDS.filter((f) => f.category === selectedCategory)

  const card = filteredCards[currentIndex]

  if (!card) {
    return (
      <div className="pb-6">
        <section className="pt-8">
          <div className="card p-6 text-center border-grape-100 bg-grape-50">
            <span className="text-2xl" aria-hidden>🃏</span>
            <h3 className="font-display text-sm font-semibold text-ink">No flashcards found</h3>
            <p className="mt-2 text-sm font-semibold text-ink/80">
              Try selecting a different category.
            </p>
            <button
              type="button"
              className="mt-4 btn btn-primary"
              onClick={() => setSelectedCategory('All')}
            >
              Show All Cards
            </button>
          </div>
        </section>
      </div>
    )
  }

  const toggleFlip = (id: string) => {
    setFlipped((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const isFlipped = flipped.has(card.id)

  const nextCard = () => {
    setFlipped(new Set())
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length)
  }

  const prevCard = () => {
    setFlipped(new Set())
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length)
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
              🃏 Concept Flashcards
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Concept Flashcards
              <span className="block text-xl text-grape-600 sm:text-2xl">Quick-review key concepts</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Flip each card to see the answer. Click anywhere on the card to flip. Categories filter
              which cards appear.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {FLASHCARD_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'border-grape-400 bg-grape-100 text-grape-700 shadow-sm'
                  : 'border-grape-100 bg-white text-ink-soft hover:border-grape-200 hover:bg-grape-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="relative w-full max-w-md h-64">
            <div
              className={`relative w-full h-64 preserve-3d ${isFlipped ? 'rotate-y-180' : ''} transition-transform duration-700 ease-in-out`}
              onClick={() => toggleFlip(card.id)}
              role="button"
              tabIndex={0}
              aria-label={`Flip card: ${card.question}`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front */}
              <div
                className={`absolute inset-0 rounded-xl border-2 border-grape-100 bg-white shadow-lg backface-hidden`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="p-6 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-bold uppercase tracking-wider text-ink-soft ${DIFFICULTY_STYLES[card.difficulty].split(' ').pop()}`}>
                      {card.difficulty}
                    </span>
                    <span className={`pill border-2 ${DIFFICULTY_STYLES[card.category]}`}>
                      {card.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-display font-semibold text-ink leading-relaxed">
                    {card.question}
                  </h2>
                  <div className="mt-4 flex justify-end">
                    <span className="text-[10px] font-bold text-grape-600">Tap to flip →</span>
                  </div>
                </div>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 rounded-xl border-2 border-grape-100 bg-mint-50 shadow-lg backface-hidden transform rotate-y-180"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="p-6 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-bold uppercase tracking-wider text-mint-700`}>
                      Answer
                    </span>
                    <span className={`pill border-2 ${DIFFICULTY_STYLES[card.category]}`}>
                      {card.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-display font-semibold text-ink leading-relaxed">
                    {card.answer}
                  </h2>
                  <div className="mt-4 flex justify-end">
                    <span className="text-[10px] font-bold text-mint-600">Tap to flip →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between px-4">
            <button
              type="button"
              onClick={prevCard}
              className="btn btn-ghost w-12 h-12 rounded-full text-xs"
            >
              ←
            </button>
            <div className="flex-1 text-center">
              <span className="text-xs font-bold text-ink-soft">
                {currentIndex + 1} / {filteredCards.length}
              </span>
              <div className="w-full h-1 mt-2 rounded-full bg-grape-100 overflow-hidden">
                <div className="h-full bg-grape-400 transition-all duration-300" style={{ width: `${((currentIndex + 1) / filteredCards.length) * 100}%` }} />
              </div>
            </div>
            <button
              type="button"
              onClick={nextCard}
              className="btn btn-ghost w-12 h-12 rounded-full text-xs"
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="card p-4 sm:p-6 border-sun-100 bg-sun-50">
          <h3 className="font-display text-sm font-semibold mb-3">How to use flashcards</h3>
          <ul className="space-y-2 text-sm font-semibold text-ink/85">
            <li className="flex items-center gap-2">
              <span className="text-mint-700 font-bold">✓</span>
              Read the question and think of the answer before flipping
            </li>
            <li className="flex items-center gap-2">
              <span className="text-sun-700 font-bold">✓</span>
              Mark difficult cards and review them more often
            </li>
            <li className="flex items-center gap-2">
              <span className="text-coral-700 font-bold">✓</span>
              Review daily for spaced repetition retention
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
