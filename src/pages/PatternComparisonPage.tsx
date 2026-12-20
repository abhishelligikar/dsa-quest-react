import ComplexityVisualizer from '../components/ComplexityVisualizer'

const DIFFICULTY_STYLES: Record<string, string> = {
  Basic: 'border-mint-200 bg-mint-50 text-mint-700',
  Core: 'border-sun-200 bg-sun-50 text-sun-600',
  Pro: 'border-coral-200 bg-coral-50 text-coral-600',
}

/**
 * Pattern Comparison Guide — side-by-side comparison of related DSA patterns.
 * Helps learners understand when to use which pattern and how they differ.
 */
interface PatternComparison {
  id: string
  title: string
  icon: string
  description: string
  problems: Array<{ id: number; title: string; difficulty: string }>
  whenToUse: string
  howItWorks: string
  timeComplexity: string
  spaceComplexity: string
  alternatives: Array<{ id: string; label: string; whyDifferent: string }>
}

const COMPARISONS: PatternComparison[] = [
  {
    id: 'two-sum-vs-three-sum-vs-four-sum',
    title: 'Two Sum vs 3 Sum vs 4 Sum',
    icon: '🎯',
    description:
      'All three find indices whose values add to a target. The difference is how many numbers you fix before using a two-pointer sweep — each extra fixed number adds one loop.',
    problems: [
      { id: 13, title: 'Two Sum', difficulty: 'Basic' },
      { id: 6, title: '3 Sum', difficulty: 'Core' },
      { id: 8, title: '4 Sum', difficulty: 'Pro' },
    ],
    whenToUse:
      'Use Two Sum when you need ONE pair. Use 3 Sum when you need TRIPLETS that sum to zero (or a target). Use 4 Sum when you need QUADRUPLETS. The pattern scales: fix N-2 numbers, two-pointer the last 2.',
    howItWorks:
      '1) Sort the array. 2) Fix one or more numbers with nested loops. 3) For the remaining two, use left/right pointers moving inward. 4) Skip duplicates at every level so results stay unique.',
    timeComplexity: 'Two Sum: O(n) · 3 Sum: O(n²) · 4 Sum: O(n³)',
    spaceComplexity: 'O(1) extra (excluding output)',
    alternatives: [
      {
        id: 'hashing',
        label: 'Hashing',
        whyDifferent: 'Two Sum can use a hash map (O(n)) instead of sorting + two pointers. 3 Sum / 4 Sum need sorting to avoid duplicates efficiently.',
      },
    ],
  },
  {
    id: 'sliding-window-vs-two-pointers',
    title: 'Sliding Window vs Two Pointers',
    icon: '🪟',
    description:
      'Both use two indices, but they move differently. Sliding Window grows and shrinks a contiguous block based on a condition. Two Pointers typically move toward each other (or at different speeds) on sorted data.',
    problems: [
      { id: 31, title: 'Longest Substring Without Repeating', difficulty: 'Core' },
      { id: 5, title: 'Sort 0s 1s 2s', difficulty: 'Core' },
      { id: 10, title: 'Trapping Rainwater', difficulty: 'Pro' },
    ],
    whenToUse:
      'Sliding Window: substring/subarray with a condition (e.g., "no repeating chars", "sum ≥ target"). Two Pointers: sorted array, find pair/triplet meeting a condition.',
    howItWorks:
      'Sliding Window: expand right until condition breaks, then shrink left until valid again. Track best window. Two Pointers (sorted): left at start, right at end; move the one that brings sum closer to target.',
    timeComplexity: 'Both: O(n) — each index visited at most twice',
    spaceComplexity: 'O(1) to O(k) for frequency map',
    alternatives: [
      {
        id: 'prefix-sum',
        label: 'Prefix Sums',
        whyDifferent: 'Prefix sums answer range queries in O(1) after O(n) prep; sliding window answers dynamic window conditions in O(n) without prep.',
      },
    ],
  },
  {
    id: 'dfs-vs-bfs',
    title: 'DFS vs BFS (Graph / Tree)',
    icon: '🕸️',
    description:
      'Both visit every reachable node. DFS goes deep first (stack/recursion), BFS goes wide first (queue). BFS finds shortest paths on unweighted graphs; DFS uses less memory on deep graphs.',
    problems: [
      { id: 118, title: 'Flood Fill', difficulty: 'Core' },
      { id: 93, title: 'Level Order Traversal', difficulty: 'Core' },
    ],
    whenToUse:
      'BFS: shortest path, level-by-level, "closest node". DFS: path existence, topological sort, cycle detection, "can I reach there?".',
    howItWorks:
      'BFS: queue = [start]; pop front, push unvisited neighbors. DFS: stack/recursion; visit node, recurse into first unvisited neighbor, backtrack when stuck.',
    timeComplexity: 'O(V + E) for both',
    spaceComplexity: 'BFS: O(W) max width · DFS: O(D) max depth',
    alternatives: [
      {
        id: 'dijkstra',
        label: "Dijkstra's (Weighted)",
        whyDifferent: 'For weighted graphs where BFS/DFS shortest-path guarantee breaks — uses a priority queue instead of a plain queue.',
      },
    ],
  },
  {
    id: 'memoization-vs-tabulation',
    title: 'Memoization vs Tabulation (DP)',
    icon: '🧩',
    description:
      'Two ways to cache DP results. Memoization is top-down (recursive + cache). Tabulation is bottom-up (iterative + table). Same answers, different order.',
    problems: [
      { id: 147, title: 'Frog Jump K', difficulty: 'Core' },
    ],
    whenToUse:
      'Memoization: natural recursive thinking, only computes needed states. Tabulation: no recursion overhead, often easier to optimize space (e.g., keep only last row).',
    howItWorks:
      'Memoization: write recursive function, check cache before computing, store result. Tabulation: fill table from base case upward using loops.',
    timeComplexity: 'Same asymptotic complexity for both',
    spaceComplexity: 'Same, but tabulation can often drop to O(1) extra with rolling arrays',
    alternatives: [
      {
        id: 'greedy',
        label: 'Greedy',
        whyDifferent: 'Greedy makes one local choice and never revisits. DP explores choices and picks the best — needed when greedy fails.',
      },
    ],
  },
  {
    id: 'bfs-vs-dfs-trees',
    title: 'Tree BFS vs Tree DFS',
    icon: '🌳',
    description:
      'Tree traversal flavors. BFS = level order (queue). DFS = pre/in/post-order (recursion/stack). Different order, same nodes visited.',
    problems: [
      { id: 93, title: 'Level Order Traversal', difficulty: 'Core' },
    ],
    whenToUse:
      'BFS: level-order output, top-to-bottom. DFS (pre-order): root-first, good for copying/serializing. DFS (in-order): sorted output for BST. DFS (post-order): children first, good for deleting/evaluating.',
    howItWorks:
      'BFS: queue, process level by level. DFS pre-order: root → left → right. In-order: left → root → right. Post-order: left → right → root.',
    timeComplexity: 'O(n) for all',
    spaceComplexity: 'O(h) recursion stack (h = height) or O(w) queue width',
    alternatives: [
      {
        id: 'dfs-vs-bfs',
        label: 'Graph BFS / DFS',
        whyDifferent: 'Trees have no cycles, so no visited set needed. Graphs need visited tracking to avoid infinite loops.',
      },
    ],
  },
]

export default function PatternComparisonPage() {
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
              🧩 Pattern Comparison
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Compare Patterns
              <span className="block text-xl text-grape-600 sm:text-2xl">When to use which</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Related patterns often look similar. This guide shows the differences so you pick the
              right one for each problem.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-8">
        {COMPARISONS.map((comp) => (
          <section key={comp.id} className="card overflow-hidden border-grape-100">
            <div className="p-4 sm:p-5">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl" aria-hidden>{comp.icon}</span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-grape-600">
                    Pattern Comparison
                  </p>
                  <h2 className="text-2xl font-display font-semibold">{comp.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-ink/80">{comp.description}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border-2 border-grape-100 bg-white p-3">
                  <h5 className="text-[11px] font-black uppercase tracking-wider text-ink-soft mb-2">
                    Problems
                  </h5>
                  <ul className="space-y-1.5">
                    {comp.problems.map((p) => (
                      <li key={p.id} className="flex items-center gap-2 px-2 py-1 rounded-lg border border-transparent hover:bg-grape-50">
                        <a
                          href={`https://takeuforward.org/practice/dsa/${p.id}`}
                          target="_blank"
                          rel="noreferrer"
                          className="min-w-0 flex-1 truncate text-sm font-semibold text-ink underline-offset-4 hover:text-grape-700"
                        >
                          #{p.id} {p.title}
                        </a>
                        <span className={`pill px-1.5 py-0.5 text-[9px] ${DIFFICULTY_STYLES[p.difficulty]}`}>
                          {p.difficulty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border-2 border-grape-100 bg-white p-3">
                  <h5 className="text-[11px] font-black uppercase tracking-wider text-ink-soft mb-2">
                    Complexity
                  </h5>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-ink">Time</span>
                      <span className="font-mono text-xs text-mint-700">{comp.timeComplexity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-ink">Space</span>
                      <span className="font-mono text-xs text-mint-700">{comp.spaceComplexity}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-sun-100 bg-sun-50 p-3 col-span-full sm:col-span-2 lg:col-span-3">
                  <h5 className="text-[11px] font-black uppercase tracking-wider text-sun-700 mb-2 flex items-center gap-1">
                    <span aria-hidden>💡</span> When to use
                  </h5>
                  <p className="text-sm font-semibold leading-relaxed text-ink/85">
                    {comp.whenToUse}
                  </p>
                </div>

                <div className="rounded-xl border-2 border-mint-100 bg-mint-50 p-3 col-span-full sm:col-span-2 lg:col-span-3">
                  <h5 className="text-[11px] font-black uppercase tracking-wider text-mint-700 mb-2 flex items-center gap-1">
                    <span aria-hidden>⚙️</span> How it works
                  </h5>
                  <p className="text-sm font-semibold leading-relaxed text-ink/85">
                    {comp.howItWorks}
                  </p>
                </div>

                <div className="rounded-xl border-2 border-coral-100 bg-coral-50 p-3 col-span-full sm:col-span-2 lg:col-span-3">
                  <h5 className="text-[11px] font-black uppercase tracking-wider text-coral-700 mb-2 flex items-center gap-1">
                    <span aria-hidden>🔀</span> Alternative pattern
                  </h5>
                  <div className="space-y-2">
                    {comp.alternatives.map((alt) => (
                      <div key={alt.id} className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full border-2 border-grape-200 bg-white flex items-center justify-center text-[10px] font-bold text-grape-700">
                          →
                        </span>
                        <div>
                          <div className="text-sm font-bold text-ink">{alt.label}</div>
                          <div className="text-[11px] font-semibold text-ink/70 leading-relaxed">
                            {alt.whyDifferent}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
))}
      </section>

      <section className="mt-12">
        <div className="card overflow-hidden border-grape-100">
          <ComplexityVisualizer className="w-full" />
        </div>
      </section>
    </div>
  )
}
