/**
 * Concept Flashcards — quick-review cards for key DSA concepts.
 * Each card has a question on front and answer on back.
 */

interface Flashcard {
  id: string
  category: string
  question: string
  answer: string
  difficulty: 'Basic' | 'Core' | 'Pro'
}

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'xor-cancels',
    category: 'Bit Manipulation',
    question: 'What does XOR cancel?',
    answer: 'XOR cancels pairs: a ^ a = 0. XORing all elements leaves only the element that appears once.',
    difficulty: 'Basic',
  },
  {
    id: 'binary-search-sorted',
    category: 'Binary Search',
    question: 'When can you use binary search?',
    answer: 'Only on sorted arrays (or monotonic search spaces). The array must be sorted for the divide-and-conquer to work.',
    difficulty: 'Basic',
  },
  {
    id: 'sliding-window-when',
    category: 'Sliding Window',
    question: 'When should you use sliding window?',
    answer: 'For subarray/substring problems where you need to find min/max length or count satisfying a condition. Maintain a window and expand/shrink based on validity.',
    difficulty: 'Core',
  },
  {
    id: 'two-pointers-when',
    category: 'Two Pointers',
    question: 'When should you use two pointers?',
    answer: 'On sorted arrays to find pairs/triplets summing to a target. Move pointers inward based on sum comparison with target.',
    difficulty: 'Core',
  },
  {
    id: 'dp-overlapping',
    category: 'Dynamic Programming',
    question: 'What makes a problem suitable for DP?',
    answer: 'Overlapping subproblems + optimal substructure. If you solve the same subproblem repeatedly, cache it (memoization or tabulation).',
    difficulty: 'Core',
  },
  {
    id: 'trie-prefix',
    category: 'Tries',
    question: 'What is a trie good for?',
    answer: 'Prefix-based queries: autocomplete, count words with prefix, longest common prefix. Each node = character, path = string.',
    difficulty: 'Core',
  },
  {
    id: 'bfs-vs-dfs',
    category: 'Graphs',
    question: 'BFS vs DFS — when to use each?',
    answer: 'BFS = shortest path on unweighted graphs, level-by-level. DFS = path existence, cycle detection, topological sort, deep exploration.',
    difficulty: 'Core',
  },
  {
    id: 'heap-when',
    category: 'Heaps',
    question: 'When should you use a heap?',
    answer: 'When you need repeated access to min/max element: top-K, streaming median, merge K sorted lists, Dijkstra.',
    difficulty: 'Core',
  },
  {
    id: 'greedy-when',
    category: 'Greedy',
    question: 'When does greedy work?',
    answer: 'When the problem has the greedy-choice property: a locally optimal choice never prevents a globally optimal solution. Proof by exchange argument.',
    difficulty: 'Pro',
  },
  {
    id: 'recursion-base',
    category: 'Recursion',
    question: 'What are the two parts of recursion?',
    answer: 'Base case (stop condition) and recursive step (reduce problem size). Without base case → infinite recursion → stack overflow.',
    difficulty: 'Basic',
  },
  {
    id: 'bst-property',
    category: 'BST',
    question: 'What is the BST property?',
    answer: 'For every node: left subtree values < node value < right subtree values. Enables O(h) search, insert, delete.',
    difficulty: 'Core',
  },
  {
    id: 'kadane-reset',
    category: 'Arrays',
    question: 'In Kadane’s, when do you reset current sum?',
    answer: 'When current sum becomes negative — starting fresh from current element is better than carrying a negative burden.',
    difficulty: 'Core',
  },
  {
    id: 'two-sum-hash',
    category: 'Hashing',
    question: 'Why use a hash map for Two Sum?',
    answer: 'O(1) average lookup for complement. Check map BEFORE inserting current value so element never pairs with itself.',
    difficulty: 'Basic',
  },
]

export const FLASHCARD_CATEGORIES = [
  'All',
  ...Array.from(new Set(FLASHCARDS.map((f) => f.category))),
]
