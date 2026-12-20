/**
 * Pattern Quiz Questions — 3-5 question check after reading a pattern's explanation.
 * Each pattern ID maps to an array of quiz questions with multiple choice answers.
 */

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export const PATTERN_QUIZZES: Record<string, QuizQuestion[]> = {
  'linear-scan': [
    {
      id: 'linear-scan-q1',
      question: 'What is the time complexity of a linear scan?',
      options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
      correctIndex: 1,
      explanation: 'A linear scan visits each element once, so it takes O(n) time where n is the array length.',
    },
    {
      id: 'linear-scan-q2',
      question: 'When should you use a linear scan?',
      options: ['When the array is sorted', 'When you need to check every element', 'Only for sorted arrays', 'Never'],
      correctIndex: 1,
      explanation: 'Linear scan is used when you need to examine every element, such as finding a value without any ordering guarantees.',
    },
    {
      id: 'linear-scan-q3',
      question: 'Can binary search be used on an unsorted array?',
      options: ['Yes', 'No', 'Only for small arrays', 'Only for large arrays'],
      correctIndex: 1,
      explanation: 'Binary search requires a sorted array. On unsorted arrays, you must use linear scan.',
    },
  ],
  'two-pointers': [
    {
      id: 'two-pointers-q1',
      question: 'Two pointers work best on:',
      options: ['Unsorted arrays', 'Sorted arrays', 'Linked lists only', 'Hash maps'],
      correctIndex: 1,
      explanation: 'Two pointers work best on sorted arrays where you can move pointers based on value comparisons.',
    },
    {
      id: 'two-pointers-q2',
      question: 'In two pointers, when sum < target, what should you do?',
      options: ['Move left pointer right', 'Move right pointer left', 'Reset both pointers', 'Stop'],
      correctIndex: 0,
      explanation: 'If sum < target, you need a larger sum, so move the left pointer right to increase the sum.',
    },
  ],
  'sliding-window': [
    {
      id: 'sliding-window-q1',
      question: 'Sliding window is best for:',
      options: ['Finding pairs in sorted arrays', 'Subarray/substring problems', 'Tree traversal', 'Graph traversal'],
      correctIndex: 1,
      explanation: 'Sliding window is ideal for subarray/substring problems where you maintain a window and expand/shrink based on conditions.',
    },
    {
      id: 'sliding-window-q2',
      question: 'When should you shrink the window?',
      options: ['When window is valid', 'When window is invalid', 'Always', 'Never'],
      correctIndex: 1,
      explanation: 'Shrink the window when it becomes invalid (condition broken) to find the next valid window.',
    },
  ],
  'binary-search': [
    {
      id: 'binary-search-q1',
      question: 'Binary search requires:',
      options: ['Unsorted array', 'Sorted array', 'Linked list', 'Hash map'],
      correctIndex: 1,
      explanation: 'Binary search requires a sorted array because it relies on the ordering to discard half the search space.',
    },
    {
      id: 'binary-search-q2',
      question: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correctIndex: 1,
      explanation: 'Binary search halves the search space each step, giving O(log n) time complexity.',
    },
  ],
  'hashing': [
    {
      id: 'hashing-q1',
      question: 'Hash map lookup time complexity:',
      options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
      correctIndex: 1,
      explanation: 'Hash maps provide O(1) average lookup time using hash functions.',
    },
    {
      id: 'hashing-q2',
      question: 'In Two Sum, when should you check the map?',
      options: ['After inserting current value', 'Before inserting current value', 'Never', 'Always'],
      correctIndex: 1,
      explanation: 'Check the map BEFORE inserting current value to avoid pairing an element with itself.',
    },
  ],
}
