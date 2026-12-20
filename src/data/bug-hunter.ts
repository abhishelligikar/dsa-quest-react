export interface BugHunterProblem {
  id: number
  title: string
  slug: string
  difficulty: 'Basic' | 'Core' | 'Pro'
  summary: string
  buggyCode: string
  hint: string
  tests: Array<{ label: string; run: string; expected: unknown }>
  xp: number
}

/**
 * Bug Hunter problems — each contains deliberately buggy JavaScript code
 * with one or more logical errors. The user must find and fix the bugs so
 * all tests pass. Code is run in the same sandbox as Striver solutions.
 */

export const bugHunterProblems: BugHunterProblem[] = [
  {
    id: 1,
    title: 'Two Sum — find pair indices',
    slug: 'two-sum-bug-hunter',
    difficulty: 'Basic',
    summary:
      'Given an array of integers and a target, return the indices of two numbers that add up to the target.',
    buggyCode: `function twoSum(nums, target) {
  const map = new Map()

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]

    // BUG: should check map.has(complement) before inserting current value
    map.set(nums[i], i)

    if (map.has(complement)) {
      return [map.get(complement), i]
    }
  }

  return []
}`,
    hint:
      'Check the map for the complement BEFORE adding the current number to it. Otherwise you might match a number with itself.',
    tests: [
      {
        label: 'two sum in [2,7,11,15] target 9',
        run: 'return twoSum([2,7,11,15], 9)',
        expected: [0, 1],
      },
      {
        label: 'two sum in [3,2,4] target 6',
        run: 'return twoSum([3,2,4], 6)',
        expected: [1, 2],
      },
      {
        label: 'two sum in [3,3] target 6',
        run: 'return twoSum([3,3], 6)',
        expected: [0, 1],
      },
    ],
    xp: 15,
  },
  {
    id: 2,
    title: 'Reverse a string',
    slug: 'reverse-string-bug-hunter',
    difficulty: 'Basic',
    summary: 'Given a string, return it reversed.',
    buggyCode: `function reverseString(s) {
  let result = ''

  // BUG: loop direction is wrong — it builds the same string, not reversed
  for (let i = 0; i < s.length; i++) {
    result = s[i] + result
  }

  return result
}`,
    hint:
      'To reverse, prepend each character to the result (result = char + result), or iterate from the end.',
    tests: [
      { label: 'reverse hello', run: 'return reverseString("hello")', expected: 'olleh' },
      { label: 'reverse abcd', run: 'return reverseString("abcd")', expected: 'dcba' },
      { label: 'reverse empty string', run: 'return reverseString("")', expected: '' },
    ],
    xp: 10,
  },
  {
    id: 3,
    title: 'Maximum subarray sum (Kadane)',
    slug: 'max-subarray-bug-hunter',
    difficulty: 'Core',
    summary: 'Find the contiguous subarray with the largest sum and return that sum.',
    buggyCode: `function maxSubArray(nums) {
  let max = nums[0]
  let current = 0

  for (let i = 0; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i])

    // BUG: max should be updated every iteration, not only when current > 0
    if (current > 0) {
      max = Math.max(max, current)
    }
  }

  return max
}`,
    hint:
      'Update max on every iteration — even when current is negative, the single element nums[i] might be the new max.',
    tests: [
      {
        label: 'max subarray of [-2,1,-3,4,-1,2,1,-5,4]',
        run: 'return maxSubArray([-2,1,-3,4,-1,2,1,-5,4])',
        expected: 6,
      },
      { label: 'single element [1]', run: 'return maxSubArray([1])', expected: 1 },
      {
        label: 'all negatives [-2,-1]',
        run: 'return maxSubArray([-2,-1])',
        expected: -1,
      },
    ],
    xp: 20,
  },
  {
    id: 4,
    title: 'Binary search',
    slug: 'binary-search-bug-hunter',
    difficulty: 'Core',
    summary: 'Given a sorted array and a target, return the index of the target or -1 if not found.',
    buggyCode: `function binarySearch(nums, target) {
  let left = 0
  let right = nums.length - 1

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)

    if (nums[mid] === target) return mid

    // BUG: when target is smaller, we should move right inward, not left
    if (target < nums[mid]) {
      left = mid + 1
    } else {
      right = mid - 1
    }
  }

  return -1
}`,
    hint:
      'If the target is smaller than the middle element, search the left half — so move right = mid - 1, not left.',
    tests: [
      {
        label: 'find 4 in [-1,0,3,5,9,12]',
        run: 'return binarySearch([-1,0,3,5,9,12], 4)',
        expected: -1,
      },
      {
        label: 'find 9 in [-1,0,3,5,9,12]',
        run: 'return binarySearch([-1,0,3,5,9,12], 9)',
        expected: 4,
      },
      {
        label: 'find 0 in [-1,0,3,5,9,12]',
        run: 'return binarySearch([-1,0,3,5,9,12], 0)',
        expected: 1,
      },
    ],
    xp: 20,
  },
  {
    id: 5,
    title: 'Valid parentheses',
    slug: 'valid-parentheses-bug-hunter',
    difficulty: 'Basic',
    summary: 'Given a string of brackets, determine if they are validly nested and closed.',
    buggyCode: `function isValid(s) {
  const stack = []
  const pairs = { ')': '(', '}': '{', ']': '[' }

  for (const char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char)
    } else {
      // BUG: should check stack is not empty and top matches before popping
      const top = stack.pop()
      if (pairs[char] !== top) return false
    }
  }

  return stack.length === 0
}`,
    hint:
      'Before popping, make sure the stack isn\u2019t empty — otherwise popping on an empty stack returns undefined and breaks the match check.',
    tests: [
      { label: '() is valid', run: 'return isValid("()")', expected: true },
      { label: '()[]{} is valid', run: 'return isValid("()[]{}")', expected: true },
      { label: '(] is invalid', run: 'return isValid("(]")', expected: false },
    ],
    xp: 15,
  },
  {
    id: 6,
    title: 'Merge two sorted lists',
    slug: 'merge-lists-bug-hunter',
    difficulty: 'Basic',
    summary: 'Merge two sorted linked lists into one sorted list.',
    buggyCode: `function mergeTwoLists(list1, list2) {
  const dummy = { val: 0, next: null }
  let current = dummy

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      current.next = list1
      list1 = list1.next
    } else {
      current.next = list2
      list2 = list2.next
    }

    // BUG: current must advance to the node just linked
    // current = current.next
  }

  if (list1) current.next = list1
  if (list2) current.next = list2

  return dummy.next
}`,
    hint:
      'After linking a node to current.next, advance current so the next iteration links after it.',
    tests: [
      {
        label: 'merge [1,2,4] and [1,3,4]',
        run: 'return listToArray(mergeTwoLists(buildList([1,2,4]), buildList([1,3,4])))',
        expected: [1, 1, 2, 3, 4, 4],
      },
      { label: 'merge [] and []', run: 'return listToArray(mergeTwoLists(null, null))', expected: [] },
      {
        label: 'merge [] and [0]',
        run: 'return listToArray(mergeTwoLists(null, buildList([0])))',
        expected: [0],
      },
    ],
    xp: 15,
  },
  {
    id: 7,
    title: 'FizzBuzz',
    slug: 'fizzbuzz-bug-hunter',
    difficulty: 'Basic',
    summary: 'Return "Fizz" for multiples of 3, "Buzz" for multiples of 5, "FizzBuzz" for both, else the number.',
    buggyCode: `function fizzBuzz(n) {
  if (n % 3 === 0) return 'Fizz'
  if (n % 5 === 0) return 'Buzz'
  if (n % 3 === 0 && n % 5 === 0) return 'FizzBuzz'
  return String(n)
}`,
    hint:
      'Check for "FizzBuzz" (both 3 and 5) FIRST — otherwise the single checks return early.',
    tests: [
      { label: 'fizzBuzz 3', run: 'return fizzBuzz(3)', expected: 'Fizz' },
      { label: 'fizzBuzz 5', run: 'return fizzBuzz(5)', expected: 'Buzz' },
      { label: 'fizzBuzz 15', run: 'return fizzBuzz(15)', expected: 'FizzBuzz' },
      { label: 'fizzBuzz 7', run: 'return fizzBuzz(7)', expected: '7' },
    ],
    xp: 10,
  },
  {
    id: 8,
    title: 'Contains duplicate',
    slug: 'contains-duplicate-bug-hunter',
    difficulty: 'Basic',
    summary: 'Return true if any value appears at least twice in the array.',
    buggyCode: `function containsDuplicate(nums) {
  const set = new Set()

  for (const num of nums) {
    // BUG: should return true when the value is already in the set
    if (set.has(num)) {
      return false
    }
    set.add(num)
  }

  return true
}`,
    hint:
      'If the value is already in the set, that means a duplicate was found — return true, not false.',
    tests: [
      { label: '[1,2,3,1] has duplicate', run: 'return containsDuplicate([1,2,3,1])', expected: true },
      { label: '[1,2,3,4] no duplicate', run: 'return containsDuplicate([1,2,3,4])', expected: false },
      { label: '[1,1,1,3] has duplicate', run: 'return containsDuplicate([1,1,1,3])', expected: true },
    ],
    xp: 10,
  },
]
