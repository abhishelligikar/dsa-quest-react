import { useState } from 'react'
import { getAllNodes, getDependencies, getDependents, getNode, getPath } from '../data/pattern-dependency'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

/**
 * PatternDependencyMap — visual graph showing which DSA patterns build on others.
 * Click a node to see its prerequisites and dependents highlighted.
 */
export default function PatternDependencyMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const nodes = getAllNodes()

  const selectedNode = selectedId ? getNode(selectedId) : null
  const prerequisites = selectedId ? getDependencies(selectedId) : []
  const dependents = selectedId ? getDependents(selectedId) : []
  const path = selectedId ? getPath('linear-scan', selectedId) : null

  const isAncestor = (id: string) => prerequisites.some((n) => n.id === id)
  const isDescendant = (id: string) => dependents.some((n) => n.id === id)
  const isOnPath = (id: string) => path ? path.includes(id) : false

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
              🗺️ Pattern Dependency Map
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Learn in the Right Order
              <span className="block text-xl text-grape-600 sm:text-2xl">Patterns build on each other</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Some patterns require others as prerequisites. Click any node to see what you need to
              know first, and what builds on it next. The highlighted path shows the recommended
              learning route from the very first pattern.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        {/* Dependency Graph */}
        <div className="card p-4 sm:p-6 mb-8">
          <h2 className="font-display text-xl font-semibold mb-4">Dependency Graph</h2>
          <p className="text-sm text-ink-soft mb-4">
            Arrows point from prerequisite → dependent. Click a node to highlight its relationships.
          </p>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {nodes.map((node) => {
              const isSelected = selectedId === node.id
              const isAnc = isAncestor(node.id)
              const isDesc = isDescendant(node.id)
              const isPath = isOnPath(node.id)

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedId(selectedId === node.id ? null : node.id)}
                  className="cursor-pointer group"
                >
                  <div className="flex flex-col items-center gap-2">
                    {/* Dependency arrows from prerequisites */}
                    {node.prerequisites.map((preId) => {
                      const preNode = NODE_MAP.get(preId)
                      if (!preNode) return null
                      return (
                        <div key={preId} className="flex items-center gap-1">
                          <div className="w-4 h-0.5 bg-grape-200 group-hover:bg-grape-400 transition-colors" />
                          <span className="text-[9px] text-ink-soft">→</span>
                        </div>
                      )
                    })}
                    <div
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 ${
                        isSelected
                          ? 'border-grape-600 bg-grape-50 shadow-[0_0_15px_rgba(124,58,237,0.3)]'
                          : isAnc || isDesc
                          ? 'border-mint-300 bg-mint-50/50'
                          : isPath
                          ? 'border-sun-300 bg-sun-50/50'
                          : 'border-grape-100 bg-white hover:border-grape-200'
                      }`}
                    >
                      <span className="text-2xl">{node.emoji}</span>
                      <span className="text-xs font-bold text-center leading-tight text-ink">
                        {node.name}
                      </span>
                      <span className={`text-[9px] ${DIFFICULTY_STYLES.Basic}`}>
                        {node.problems} problems
                      </span>
                    </div>
                    {/* Dependency arrows to dependents */}
                    {node.dependents.map((depId) => {
                      const depNode = NODE_MAP.get(depId)
                      if (!depNode) return null
                      return (
                        <div key={depId} className="flex items-center gap-1">
                          <span className="text-[9px] text-ink-soft">→</span>
                          <div className="w-4 h-0.5 bg-grape-200 group-hover:bg-grape-400 transition-colors" />
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-ink-soft text-center">
            💡 Nodes highlighted in <span className="text-mint-700 font-bold">mint</span> are prerequisites,
            <span className="text-coral-700 font-bold">coral</span> are dependents,
            <span className="text-sun-700 font-bold">sun</span> are on the recommended path.
          </p>
        </div>

        {/* Selected Node Detail */}
        {selectedNode && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
            <div className="card p-4 rounded-xl border-grape-100 bg-white">
              <h3 className="font-display text-sm font-semibold mb-3 flex items-center gap-2">
                <span aria-hidden>{selectedNode.emoji}</span>
                {selectedNode.name}
              </h3>
              <p className="text-sm font-semibold text-ink/85 mb-3">{selectedNode.description}</p>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className={`pill border-2 ${DIFFICULTY_STYLES['Basic']}`}>
                  {selectedNode.problems} problems
                </span>
                <span className="pill border-2 border-grape-100 bg-grape-50 text-grape-700">
                  Module: {selectedNode.module}
                </span>
              </div>
            </div>

            <div className="card p-4 rounded-xl border-grape-100 bg-white">
              <h3 className="font-display text-sm font-semibold mb-3 text-mint-700">
                📋 Prerequisites (learn first)
              </h3>
              {prerequisites.length === 0 ? (
                <p className="text-xs text-ink-soft text-center py-4">None — start here!</p>
              ) : (
                <div className="space-y-2">
                  {prerequisites.map((node) => (
                    <div
                      key={node.id}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-mint-200 bg-mint-50"
                    >
                      <span className="text-sm font-semibold text-mint-700">{node.emoji}</span>
                      <span className="text-sm font-semibold text-ink">{node.name}</span>
                      <span className="ml-auto text-[10px] font-bold text-mint-700">
                        {node.problems} problems
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card p-4 rounded-xl border-grape-100 bg-white">
              <h3 className="font-display text-sm font-semibold mb-3 text-coral-700">
                🚀 Builds on this (learn next)
              </h3>
              {dependents.length === 0 ? (
                <p className="text-xs text-ink-soft text-center py-4">
                  Nothing builds on this — you've reached a leaf pattern!
                </p>
              ) : (
                <div className="space-y-2">
                  {dependents.map((node) => (
                    <div
                      key={node.id}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-coral-200 bg-coral-50"
                    >
                      <span className="text-sm font-semibold text-coral-700">{node.emoji}</span>
                      <span className="text-sm font-semibold text-ink">{node.name}</span>
                      <span className="ml-auto text-[10px] font-bold text-coral-700">
                        {node.problems} problems
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="mt-8">
        <div className="card p-4 sm:p-6 border-grape-100 bg-white">
          <h2 className="font-display text-xl font-semibold mb-4">Recommended Learning Path</h2>
          <p className="text-sm text-ink-soft mb-4">
            Start with <span className="font-bold text-grape-700">Linear Scan</span> and follow the
            arrows to build your knowledge progressively:
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {['linear-scan', 'two-pointers', 'sliding-window', 'binary-search', 'hashing', 'greedy', 'dp'].map((id, i) => {
              const node = getNode(id)
              if (!node) return null
              const isLast = i === 6
              return (
                <div key={id} className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-2 rounded-lg border-2 border-grape-200 bg-grape-50 text-grape-700 font-bold text-sm">
                    {node.emoji} {node.name}
                  </div>
                  {!isLast && (
                    <span className="text-sun-600 font-bold">→</span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

// Module-level map for arrow rendering
const NODE_MAP = new Map(getAllNodes().map((n) => [n.id, n]))
