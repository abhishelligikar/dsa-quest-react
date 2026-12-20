import type { StriverProblem } from '../types'

export interface ExplainBackQuestion {
  problemId: number
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

/**
 * Explain-back questions — after solving a Striver problem, the user picks
 * the explanation that best matches the approach. Correct answers earn bonus XP.
 *
 * Questions marked "auto" are generated from the problem's approach text.
 * Custom questions are written by hand for tricky concepts.
 */

export const explainBackQuestions: Record<number, ExplainBackQuestion> = {
  166: {
    problemId: 166,
    question: 'Why does the trie store both a wordCount and a prefixCount at each node?',
    options: [
      'wordCount tracks how many complete words end at this node; prefixCount tracks how many inserted words pass through this node.',
      'wordCount stores the length of the word; prefixCount stores the number of children.',
      'wordCount is for the root only; prefixCount is for leaf nodes only.',
      'They are interchangeable and store the same value.',
    ],
    correctIndex: 0,
    explanation:
      'wordCount increments only when a full word ends at that node (for countWordsEqualTo). prefixCount increments on every node along the insertion path (for countWordsStartingWith).',
  },
  167: {
    problemId: 167,
    question: 'What makes a word “buildable” in the Longest Word with All Prefixes problem?',
    options: [
      'Every prefix of the word (from length 1 up to the full word) must also exist as a complete word in the list.',
      'Only the first and last letters need to exist as words.',
      'The word must be longer than all other words in the list.',
      'The word must contain only unique characters.',
    ],
    correctIndex: 0,
    explanation:
      'A word is buildable only when every node on its trie path is also marked as a word end — meaning every prefix exists in the input list.',
  },
  168: {
    problemId: 168,
    question: 'Why does inserting every suffix into a trie count distinct substrings?',
    options: [
      'Each newly created trie node represents one substring that has not appeared before; shared prefixes reuse existing nodes.',
      'Every suffix is a distinct substring, so we just count the suffixes.',
      'The trie automatically removes duplicate characters.',
      'We count leaf nodes only.',
    ],
    correctIndex: 0,
    explanation:
      'A path from the root spells one substring. When we insert suffix s[i..], any new node created means we found a substring starting at i that was never seen before.',
  },
  169: {
    problemId: 169,
    question: 'In Maximum XOR, why do we greedily take the opposite bit at each level?',
    options: [
      'A 1 in the current (more significant) bit contributes more to XOR than all lower bits combined.',
      'The opposite bit is always guaranteed to exist in the trie.',
      'It makes the code shorter and faster.',
      'It avoids visiting the same node twice.',
    ],
    correctIndex: 0,
    explanation:
      'XOR is maximized by making higher bits 1 first. Choosing the opposite bit at position k gives a 1 in the 2^k place, which outweighs any combination of lower bits.',
  },
  170: {
    problemId: 170,
    question: 'Why do we sort queries by limit in Maximum XOR with queries?',
    options: [
      'So we can insert numbers into the trie incrementally as the limit increases, avoiding rebuilding from scratch.',
      'Sorting makes the XOR computation faster.',
      'It ensures the answers are returned in sorted order.',
      'It is not necessary; it is just a style choice.',
    ],
    correctIndex: 0,
    explanation:
      'By processing queries in increasing limit order, we only insert each number once into the trie when it first becomes eligible, giving an efficient sweep.',
  },
  171: {
    problemId: 171,
    question: 'What does the rolling hash let us do in Rabin-Karp?',
    options: [
      'Update the window hash in O(1) when sliding one character, instead of O(m) recomputation.',
      'Compare strings without looking at individual characters.',
      'Guarantee zero hash collisions.',
      'Sort the text alphabetically.',
    ],
    correctIndex: 0,
    explanation:
      'Removing the outgoing character and adding the incoming one updates the hash in constant time. Character comparison on hash match guards against collisions.',
  },
  172: {
    problemId: 172,
    question: 'What is the purpose of the [L, R] window in the Z-algorithm?',
    options: [
      'It tracks the rightmost segment that matches a prefix, so we can reuse previously computed Z-values instead of recomparing from scratch.',
      'It stores the answer array indices.',
      'It marks the start and end of the pattern.',
      'It is used only for printing debug output.',
    ],
    correctIndex: 0,
    explanation:
      'Inside [L, R], Z[i] can be copied from the mirrored position i-L. Beyond R, we compare character by character and extend the window. This keeps the total work linear.',
  },
  173: {
    problemId: 173,
    question: 'What does the LPS array store in KMP?',
    options: [
      'For each prefix of the pattern, the length of its longest proper prefix that is also a suffix.',
      'The index of the first mismatch in the text.',
      'The number of times each character appears in the pattern.',
      'The starting positions of all matches.',
    ],
    correctIndex: 0,
    explanation:
      'LPS[j] tells us how far back to jump in the pattern after a mismatch, skipping comparisons that are guaranteed to match.',
  },
  174: {
    problemId: 174,
    question: 'In Minimum Window Substring, when do we shrink the left pointer?',
    options: [
      'While the current window still contains all required characters with sufficient counts.',
      'Only when the window is larger than the pattern.',
      'After every character is added to the window.',
      'Never — we only expand the window.',
    ],
    correctIndex: 0,
    explanation:
      'Once the window is valid (formed === required), we shrink from the left while it remains valid, recording the smallest valid window found.',
  },
  179: {
    problemId: 179,
    question: 'In the Sieve of Eratosthenes, why do we start crossing out multiples from i*i instead of 2*i?',
    options: [
      'All smaller multiples of i (2*i, 3*i, …, (i-1)*i) were already crossed out by smaller prime factors.',
      'Starting at i*i makes the code shorter.',
      'Multiples below i*i are guaranteed to be prime.',
      'It avoids overflow for large n.',
    ],
    correctIndex: 0,
    explanation:
      'Any composite number m < i*i has a prime factor ≤ √m < i, so it was already marked by that smaller prime. Starting at i*i avoids redundant work.',
  },
}

/**
 * Auto-generate an explain-back question from a problem's approach text.
 * Falls back to a generic question if the approach is too short.
 */
export function generateExplainBack(
  problem: StriverProblem
): ExplainBackQuestion | null {
  const approach = problem.approach || ''
  const sentences = approach.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean)

  if (sentences.length < 2) return null

  // Use the first substantive sentence as the correct answer
  const correct = sentences[0]

  // Generate distractors by rewording
  const distractors = [
    `The opposite approach: ${correct.toLowerCase()}`,
    `This problem is best solved with brute force and O(n²) complexity.`,
    `The key is to use recursion without any memoization or pruning.`,
  ]

  const options = [correct, ...distractors].sort(() => Math.random() - 0.5)

  return {
    problemId: problem.id,
    question: `What is the key idea behind solving "${problem.title}"?`,
    options,
    correctIndex: options.indexOf(correct),
    explanation: approach,
  }
}

/**
 * Get the explain-back question for a problem, using custom if available,
 * otherwise auto-generated from the approach.
 */
export function getExplainBack(
  problem: StriverProblem
): ExplainBackQuestion | null {
  const custom = explainBackQuestions[problem.id]
  if (custom) return custom
  return generateExplainBack(problem)
}
