import type { CodeChallenge } from '../types'

/**
 * One coding challenge per lesson, keyed by lesson id.
 * Student code runs inside a sandboxed Web Worker (see src/lib/runCode.ts).
 */
export const challenges: Record<string, CodeChallenge> = {
  algorithms: {
    functionName: 'sumList',
    prompt:
      'Write sumList(numbers) that returns the total of every number in the array. An empty list should return 0.',
    starter: `function sumList(numbers) {
  // TODO: add up the numbers
  return 0
}
`,
    hint: 'Start a total at 0, loop over the array and add each number to it, then return the total.',
    tests: [
      { label: '[1, 2, 3]', args: [[1, 2, 3]], expected: 6 },
      { label: 'empty list', args: [[]], expected: 0 },
      { label: '[-4, 10, -6]', args: [[-4, 10, -6]], expected: 0 },
      { label: '[7]', args: [[7]], expected: 7 },
    ],
  },

  'big-o': {
    functionName: 'sumTo',
    prompt:
      'Write sumTo(n) that adds every whole number from 1 to n. For n = 0, return 0.',
    starter: `function sumTo(n) {
  // TODO: add the numbers from 1 to n
  return 0
}
`,
    hint: 'A for loop from 1 to n works. Bonus: the closed form n * (n + 1) / 2 is O(1)!',
    tests: [
      { label: 'n = 5', args: [5], expected: 15 },
      { label: 'n = 1', args: [1], expected: 1 },
      { label: 'n = 10', args: [10], expected: 55 },
      { label: 'n = 0', args: [0], expected: 0 },
    ],
  },

  arrays: {
    functionName: 'getLast',
    prompt:
      'Write getLast(items) that returns the last item in the array. Return null when the array is empty.',
    starter: `function getLast(items) {
  // TODO: return the last item, or null when empty
  return null
}
`,
    hint: 'The last index is items.length - 1. Check for an empty array first.',
    tests: [
      { label: '[3, 7, 2]', args: [[3, 7, 2]], expected: 2 },
      { label: "['a']", args: [['a']], expected: 'a' },
      { label: 'empty list', args: [[]], expected: null },
    ],
  },

  'bubble-sort': {
    functionName: 'bubbleSort',
    prompt:
      'Write bubbleSort(numbers) that returns a new sorted array, smallest to largest. Do not change the original array.',
    starter: `function bubbleSort(numbers) {
  const result = [...numbers]

  // TODO: compare neighbours and swap when out of order

  return result
}
`,
    hint: 'Use two loops. In the inner loop, swap result[j] and result[j + 1] when the left one is bigger.',
    tests: [
      { label: '[3, 1, 2]', args: [[3, 1, 2]], expected: [1, 2, 3] },
      { label: '[5, 5, 1]', args: [[5, 5, 1]], expected: [1, 5, 5] },
      { label: 'empty list', args: [[]], expected: [] },
      { label: '[9, 8, 7, 6]', args: [[9, 8, 7, 6]], expected: [6, 7, 8, 9] },
    ],
  },

  'selection-sort': {
    functionName: 'selectionSort',
    prompt:
      'Write selectionSort(numbers) that returns a new sorted array by repeatedly selecting the smallest remaining value.',
    starter: `function selectionSort(numbers) {
  const result = [...numbers]

  // TODO: find the smallest value and move it into place

  return result
}
`,
    hint: 'For each position i, scan the rest of the array for the smallest value and swap it into result[i].',
    tests: [
      { label: '[4, 2, 9, 1]', args: [[4, 2, 9, 1]], expected: [1, 2, 4, 9] },
      { label: 'empty list', args: [[]], expected: [] },
      { label: '[2, 2, 1]', args: [[2, 2, 1]], expected: [1, 2, 2] },
    ],
  },

  'insertion-sort': {
    functionName: 'insertionSort',
    prompt:
      'Write insertionSort(numbers) that returns a new sorted array by sliding each value into a growing sorted section.',
    starter: `function insertionSort(numbers) {
  const result = [...numbers]

  // TODO: slide each value left until it fits

  return result
}
`,
    hint: 'For each item, save it in a variable, shift bigger items right, then drop it into the gap.',
    tests: [
      { label: '[3, 8, 2, 5]', args: [[3, 8, 2, 5]], expected: [2, 3, 5, 8] },
      { label: '[1, 2, 3]', args: [[1, 2, 3]], expected: [1, 2, 3] },
      { label: '[4, 3, 2, 1]', args: [[4, 3, 2, 1]], expected: [1, 2, 3, 4] },
    ],
  },

  stacks: {
    functionName: 'isBalanced',
    prompt:
      'Write isBalanced(text) that returns true when every bracket pair is closed in the right order. Brackets are ( ), [ ] and { }.',
    starter: `function isBalanced(text) {
  const stack = []

  // TODO: push openers, then match each closer against the top

  return true
}
`,
    hint: 'Keep a stack of opening brackets. On a closer, the top of the stack must be its partner. The stack must be empty at the end.',
    tests: [
      { label: '()[]{}', args: ['()[]{}'], expected: true },
      { label: '(]', args: ['(]'], expected: false },
      { label: '([{}])', args: ['([{}])'], expected: true },
      { label: 'empty string', args: [''], expected: true },
      { label: ')(', args: [')('], expected: false },
      { label: '((()))', args: ['((()))'], expected: true },
    ],
  },

  queues: {
    functionName: 'serveLine',
    prompt:
      'Write serveLine(line, served) that serves people from the front of the line and returns the remaining line. Serving more people than the line has is fine — just return an empty array.',
    starter: `function serveLine(line, served) {
  const queue = [...line]

  // TODO: remove "served" people from the front

  return queue
}
`,
    hint: 'A loop that calls queue.shift() served times does the trick. Stop early if the queue is empty.',
    tests: [
      { label: "['A','B','C'], 1", args: [['A', 'B', 'C'], 1], expected: ['B', 'C'] },
      { label: "['A','B','C'], 0", args: [['A', 'B', 'C'], 0], expected: ['A', 'B', 'C'] },
      { label: 'serve more than the line', args: [['A', 'B', 'C'], 5], expected: [] },
      { label: 'serve two', args: [['A', 'B', 'C'], 2], expected: ['C'] },
    ],
  },

  'linked-lists': {
    functionName: 'countNodes',
    prompt:
      'Write countNodes(head) that walks a linked list and returns how many nodes it contains. Each node looks like { value, next }; an empty list is null.',
    starter: `function countNodes(head) {
  // TODO: walk from the head to null, counting nodes
  return 0
}
`,
    hint: 'Start a count at 0 and a current pointer at head. While current is not null, count it and move to current.next.',
    tests: [
      {
        label: 'three nodes',
        args: [{ value: 1, next: { value: 2, next: { value: 3, next: null } } }],
        expected: 3,
      },
      { label: 'empty list', args: [null], expected: 0 },
      { label: 'one node', args: [{ value: 9, next: null }], expected: 1 },
    ],
  },

  searching: {
    functionName: 'binarySearch',
    prompt:
      'Write binarySearch(sorted, target) that returns the index of target, or -1 if it is missing. The array is already sorted.',
    starter: `function binarySearch(sorted, target) {
  let low = 0
  let high = sorted.length - 1

  // TODO: halve the range until you find the target

  return -1
}
`,
    hint: 'While low <= high, check the middle. Move low right when the middle is too small, and high left when it is too big.',
    tests: [
      { label: '[1,3,5,7,9], target 7', args: [[1, 3, 5, 7, 9], 7], expected: 3 },
      { label: 'target missing', args: [[1, 3, 5, 7, 9], 8], expected: -1 },
      { label: 'empty list', args: [[], 3], expected: -1 },
      { label: 'first item', args: [[2, 4, 6], 2], expected: 0 },
      { label: 'last item', args: [[2, 4, 6], 6], expected: 2 },
    ],
  },

  'binary-trees': {
    functionName: 'treeHeight',
    prompt:
      'Write treeHeight(node) that returns the number of levels in a binary tree. A node looks like { value, left, right }. An empty tree is null and has height 0; a single leaf has height 1.',
    starter: `function treeHeight(node) {
  // TODO: base case, then combine the left and right heights
  return 0
}
`,
    hint: 'If node is null return 0. Otherwise return 1 + the larger of the left and right heights.',
    tests: [
      { label: 'empty tree', args: [null], expected: 0 },
      { label: 'single leaf', args: [{ value: 1, left: null, right: null }], expected: 1 },
      {
        label: 'full tree of 7 nodes',
        args: [
          {
            value: 1,
            left: {
              value: 2,
              left: { value: 4, left: null, right: null },
              right: { value: 5, left: null, right: null },
            },
            right: {
              value: 3,
              left: { value: 6, left: null, right: null },
              right: { value: 7, left: null, right: null },
            },
          },
        ],
        expected: 3,
      },
      {
        label: 'one long branch',
        args: [
          {
            value: 1,
            left: {
              value: 2,
              left: { value: 3, left: { value: 4, left: null, right: null }, right: null },
              right: null,
            },
            right: null,
          },
        ],
        expected: 4,
      },
    ],
  },

  recursion: {
    functionName: 'factorial',
    prompt:
      'Write factorial(n) using recursion. It should return n × (n−1) × … × 1, and 0! is 1. Your function should call itself.',
    starter: `function factorial(n) {
  // TODO: base case, then call factorial again with a smaller n
  return 1
}
`,
    hint: 'Base case: if n <= 1 return 1. Recursive case: return n * factorial(n - 1).',
    tests: [
      { label: 'factorial(0)', args: [0], expected: 1 },
      { label: 'factorial(1)', args: [1], expected: 1 },
      { label: 'factorial(5)', args: [5], expected: 120 },
      { label: 'factorial(7)', args: [7], expected: 5040 },
    ],
  },

  'hash-tables': {
    functionName: 'countWords',
    prompt:
      'Write countWords(words) that returns an object mapping each word to how many times it appears.',
    starter: `function countWords(words) {
  const counts = {}

  // TODO: count each word

  return counts
}
`,
    hint: 'Loop over the words. If counts[word] exists, add 1; otherwise set it to 1.',
    tests: [
      {
        label: "['apple','banana','apple']",
        args: [['apple', 'banana', 'apple']],
        expected: { apple: 2, banana: 1 },
      },
      { label: 'empty list', args: [[]], expected: {} },
      {
        label: "['a','b','c','b','b']",
        args: [['a', 'b', 'c', 'b', 'b']],
        expected: { a: 1, b: 3, c: 1 },
      },
    ],
  },

  graphs: {
    functionName: 'countReachable',
    prompt:
      'Write countReachable(graph, start) that returns how many nodes you can reach from start, including start itself. The graph is an adjacency list like { A: ["B"], B: ["A"], C: [] }.',
    starter: `function countReachable(graph, start) {
  // TODO: explore from start with BFS or DFS, tracking visited nodes
  return 0
}
`,
    hint: 'Use a queue or stack plus a visited set. Count each node the first time you see it.',
    tests: [
      {
        label: 'connected graph from A',
        args: [{ A: ['B', 'C'], B: ['A', 'D'], C: ['A'], D: ['B'] }, 'A'],
        expected: 4,
      },
      {
        label: 'disconnected node',
        args: [{ A: ['B'], B: ['A'], C: [] }, 'A'],
        expected: 2,
      },
      { label: 'lonely node', args: [{ A: [] }, 'A'], expected: 1 },
      { label: 'start on an isolated node', args: [{ A: ['B'], B: ['A'], C: [] }, 'C'], expected: 1 },
    ],
  },
}
