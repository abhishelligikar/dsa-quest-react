/**
 * Pattern Dependency Map — visual graph showing which DSA patterns build on others.
 * Helps learners understand the prerequisite chain and plan their learning path.
 */

interface PatternNode {
  id: string
  name: string
  module: string
  emoji: string
  description: string
  prerequisites: string[] // pattern IDs that must be learned first
  dependents: string[] // pattern IDs that build on this one
  problems: number
}

const PATTERN_NODES: PatternNode[] = [
  {
    id: 'linear-scan',
    name: 'Linear Scan',
    module: 'Arrays',
    emoji: '🧮',
    description: 'Visit each element once — the simplest starting point for any array problem.',
    prerequisites: [],
    dependents: ['two-pointers', 'sliding-window', 'prefix-sum'],
    problems: 6,
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    module: 'Arrays',
    emoji: '🎯',
    description: 'Two indices moving through an array, often from opposite ends.',
    prerequisites: ['linear-scan'],
    dependents: ['sliding-window', 'binary-search'],
    problems: 5,
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    module: 'Strings',
    emoji: '🪟',
    description: 'Grow and shrink a contiguous window to solve substring/subarray problems.',
    prerequisites: ['two-pointers'],
    dependents: ['hashing'],
    problems: 9,
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    module: 'Binary Search',
    emoji: '🔍',
    description: 'Repeatedly halve a sorted search space.',
    prerequisites: ['two-pointers'],
    dependents: ['bst', 'dp'],
    problems: 13,
  },
  {
    id: 'hashing',
    name: 'Hashing & Prefix Sums',
    module: 'Hashing',
    emoji: '🗂️',
    description: 'Trade memory for speed with hash maps and prefix sums.',
    prerequisites: ['sliding-window'],
    dependents: ['greedy', 'graphs'],
    problems: 5,
  },
  {
    id: 'greedy',
    name: 'Greedy Algorithms',
    module: 'Greedy',
    emoji: '🍬',
    description: 'Make the locally optimal choice at each step.',
    prerequisites: ['hashing', 'binary-search'],
    dependents: ['dp'],
    problems: 8,
  },
  {
    id: 'dp',
    name: 'Dynamic Programming',
    module: 'DP',
    emoji: '🧩',
    description: 'Break problems into overlapping subproblems and cache answers.',
    prerequisites: ['recursion-backtracking', 'greedy', 'binary-search'],
    dependents: [],
    problems: 19,
  },
  {
    id: 'recursion-backtracking',
    name: 'Recursion & Backtracking',
    module: 'Recursion-Backtracking',
    emoji: '🪆',
    description: 'Build answers one choice at a time, undo, and try again.',
    prerequisites: ['linear-scan'],
    dependents: ['dp', 'graphs', 'bst'],
    problems: 10,
  },
  {
    id: 'bst',
    name: 'Binary Search Trees',
    module: 'BST',
    emoji: '🔎',
    description: 'Left < root < right ordering enables O(h) search/insert/delete.',
    prerequisites: ['binary-search', 'recursion-backtracking'],
    dependents: ['graphs'],
    problems: 10,
  },
  {
    id: 'graphs',
    name: 'Graphs',
    module: 'Graphs',
    emoji: '🕸️',
    description: 'Nodes and edges — traversals, shortest paths, connected components.',
    prerequisites: ['recursion-backtracking', 'hashing', 'bst'],
    dependents: ['dp'],
    problems: 29,
  },
  {
    id: 'linked-list',
    name: 'Linked List',
    module: 'Linked List',
    emoji: '🔗',
    description: 'Pointer surgery — fast/slow pointers, reversals, rewiring.',
    prerequisites: ['linear-scan'],
    dependents: ['two-pointers'],
    problems: 16,
  },
  {
    id: 'stack-queue',
    name: 'Stack & Queue',
    module: 'Stack & Queue',
    emoji: '📚',
    description: 'LIFO/FIFO structures — monotonic stacks, BFS queues.',
    prerequisites: ['linked-list'],
    dependents: ['graphs'],
    problems: 14,
  },
  {
    id: 'heaps',
    name: 'Heaps / Priority Queues',
    module: 'Heaps',
    emoji: '⛰️',
    description: 'Binary heap where root is always min or max.',
    prerequisites: ['bst'],
    dependents: ['graphs', 'greedy'],
    problems: 5,
  },
  {
    id: 'tries',
    name: 'Tries',
    module: 'Tries',
    emoji: '🌳',
    description: 'Prefix tree for fast string lookups.',
    prerequisites: ['recursion-backtracking'],
    dependents: ['strings'],
    problems: 5,
  },
  {
    id: 'strings',
    name: 'String Matching',
    module: 'Strings',
    emoji: '🔤',
    description: 'Rabin-Karp, Z-array, KMP for pattern matching.',
    prerequisites: ['hashing', 'tries'],
    dependents: [],
    problems: 4,
  },
  {
    id: 'bit-manipulation',
    name: 'Bit Manipulation',
    module: 'Bit Manipulation',
    emoji: '🔌',
    description: 'Bitwise operators for O(1) space tricks.',
    prerequisites: [],
    dependents: [],
    problems: 4,
  },
  {
    id: 'mathematics',
    name: 'Number Theory',
    module: 'Mathematics',
    emoji: '➗',
    description: 'Primes, sieves, GCD, modular arithmetic.',
    prerequisites: [],
    dependents: ['dp'],
    problems: 1,
  },
]

// Build adjacency for visualization
const NODE_MAP = new Map(PATTERN_NODES.map((n) => [n.id, n]))

export function getNode(id: string): PatternNode | undefined {
  return NODE_MAP.get(id)
}

export function getAllNodes(): PatternNode[] {
  return PATTERN_NODES
}

export function getDependencies(id: string): PatternNode[] {
  const node = NODE_MAP.get(id)
  if (!node) return []
  return node.prerequisites.map((pid) => NODE_MAP.get(pid)!).filter(Boolean)
}

export function getDependents(id: string): PatternNode[] {
  const node = NODE_MAP.get(id)
  if (!node) return []
  return node.dependents.map((pid) => NODE_MAP.get(pid)!).filter(Boolean)
}

export function getPath(fromId: string, toId: string): string[] | null {
  const visited = new Set<string>()
  const path: string[] = []

  function dfs(current: string): boolean {
    if (current === toId) {
      path.push(current)
      return true
    }
    if (visited.has(current)) return false
    visited.add(current)

    const node = NODE_MAP.get(current)
    if (!node) return false

    for (const depId of node.dependents) {
      if (dfs(depId)) {
        path.unshift(current)
        return true
      }
    }
    return false
  }

  if (dfs(fromId)) return path
  return null
}
