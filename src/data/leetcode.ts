import type { LeetCodeProblem } from '../types'

/**
 * Curated LeetCode practice for every lesson, keyed by lesson id.
 * Solutions are JavaScript (the same language used in the in-page challenges).
 * Node/tree problems use LeetCode's built-in ListNode and TreeNode definitions.
 */
export const leetcodeProblems: Record<string, LeetCodeProblem[]> = {
  algorithms: [
    {
      id: 1,
      title: 'Two Sum',
      slug: 'two-sum',
      difficulty: 'Easy',
      tags: ['Array', 'Hash Table'],
      summary:
        'Given an array of numbers and a target, return the indices of the two values that add up to the target. Exactly one answer exists, and you cannot use the same element twice.',
      examples: [
        { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
        { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
      ],
      approach:
        'The slow way checks every pair, which is O(n²). Instead, walk the array once and remember each number and its index in a Map. For every number x the partner you need is target - x. If that partner is already in the Map, you have the pair. This trades O(n) memory for a big speed-up — the classic time/space trade-off.',
      code: `function twoSum(nums, target) {
  const seen = new Map()

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    if (seen.has(need)) return [seen.get(need), i]
    seen.set(nums[i], i)
  }

  return []
}`,
      time: 'O(n)',
      space: 'O(n)',
      takeaway: 'Algorithms get faster when you remember work you have already done.',
    },
    {
      id: 9,
      title: 'Palindrome Number',
      slug: 'palindrome-number',
      difficulty: 'Easy',
      tags: ['Math'],
      summary:
        'Return true when an integer reads the same forwards and backwards. Negative numbers are never palindromes.',
      examples: [
        { input: 'x = 121', output: 'true' },
        { input: 'x = -121', output: 'false' },
      ],
      approach:
        'You could turn the number into a string, but reversing it with arithmetic is a nice exercise. Negative numbers fail immediately. Then repeatedly peel off the last digit and build a reversed number. Compare the reversed value with the original at the end.',
      code: `function isPalindrome(x) {
  if (x < 0) return false

  const original = x
  let reversed = 0

  while (x > 0) {
    reversed = reversed * 10 + (x % 10)
    x = Math.floor(x / 10)
  }

  return original === reversed
}`,
      time: 'O(log n)',
      space: 'O(1)',
      takeaway: 'A number with d digits takes about d steps to process — that is why the cost is O(log n).',
    },
  ],

  'big-o': [
    {
      id: 217,
      title: 'Contains Duplicate',
      slug: 'contains-duplicate',
      difficulty: 'Easy',
      tags: ['Array', 'Hash Table', 'Sorting'],
      summary:
        'Return true if any value appears at least twice in the array, and false if every element is distinct.',
      examples: [
        { input: 'nums = [1,2,3,1]', output: 'true' },
        { input: 'nums = [1,2,3,4]', output: 'false' },
      ],
      approach:
        'Sorting the array puts equal values next to each other, so one scan can spot a duplicate — O(n log n) time and O(1) extra space. A Set does it in one pass: if a value is already in the Set, return true. That is O(n) time but O(n) space. Choosing between them is exactly the Big-O trade-off this lesson is about.',
      code: `function containsDuplicate(nums) {
  const seen = new Set()

  for (const num of nums) {
    if (seen.has(num)) return true
    seen.add(num)
  }

  return false
}`,
      time: 'O(n)',
      space: 'O(n)',
      takeaway: 'The fastest algorithm is not always the best — memory and input size matter too.',
    },
    {
      id: 242,
      title: 'Valid Anagram',
      slug: 'valid-anagram',
      difficulty: 'Easy',
      tags: ['Hash Table', 'String', 'Sorting'],
      summary:
        'Two strings are anagrams when they use exactly the same letters with the same counts. Decide whether s and t are anagrams.',
      examples: [
        { input: 's = "anagram", t = "nagaram"', output: 'true' },
        { input: 's = "rat", t = "car"', output: 'false' },
      ],
      approach:
        'Sorting both strings and comparing them is O(n log n). A frequency map is O(n): count the letters in s, then walk t and subtract. If a count ever drops below zero, or the lengths differ, they are not anagrams. Because there are only 26 lowercase letters, the extra space is effectively O(1).',
      code: `function isAnagram(s, t) {
  if (s.length !== t.length) return false

  const counts = new Map()
  for (const char of s) {
    counts.set(char, (counts.get(char) || 0) + 1)
  }

  for (const char of t) {
    const left = counts.get(char) || 0
    if (left === 0) return false
    counts.set(char, left - 1)
  }

  return true
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Counting avoids sorting and turns an O(n log n) problem into O(n).',
    },
  ],

  arrays: [
    {
      id: 121,
      title: 'Best Time to Buy and Sell Stock',
      slug: 'best-time-to-buy-and-sell-stock',
      difficulty: 'Easy',
      tags: ['Array', 'Dynamic Programming'],
      summary:
        'Prices are given day by day. Buy on one day and sell on a later day to maximise profit. Return the best profit, or 0 if no profit is possible.',
      examples: [
        { input: 'prices = [7,1,5,3,6,4]', output: '5' },
        { input: 'prices = [7,6,4,3,1]', output: '0' },
      ],
      approach:
        'You only ever need the cheapest price seen so far. Walk the prices once: if today is cheaper than the minimum, update the minimum; otherwise today minus the minimum is a candidate profit. Keep the largest candidate. This avoids the nested loop that checks every buy/sell pair.',
      code: `function maxProfit(prices) {
  let minPrice = Infinity
  let best = 0

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price
    } else {
      best = Math.max(best, price - minPrice)
    }
  }

  return best
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'One pass that carries a running answer often replaces an O(n²) pair search.',
    },
    {
      id: 26,
      title: 'Remove Duplicates from Sorted Array',
      slug: 'remove-duplicates-from-sorted-array',
      difficulty: 'Easy',
      tags: ['Array', 'Two Pointers'],
      summary:
        'The array is sorted. Remove duplicates in place so each value appears once, and return the new length. The first k slots must hold the unique values.',
      examples: [
        { input: 'nums = [1,1,2]', output: '2, nums = [1,2,_]' },
        { input: 'nums = [0,0,1,1,1,2,2,3,3,4]', output: '5, nums = [0,1,2,3,4,_,_,_,_,_]' },
      ],
      approach:
        'Because the array is sorted, duplicates sit next to each other. Use a slow write pointer for the next unique slot and a fast read pointer to scan. Whenever the read value differs from the last written value, copy it forward. No extra array is needed, so the space cost stays constant.',
      code: `function removeDuplicates(nums) {
  if (nums.length === 0) return 0

  let write = 1
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) {
      nums[write] = nums[read]
      write++
    }
  }

  return write
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Two pointers can compact an array in place without allocating a new one.',
    },
  ],

  'bubble-sort': [
    {
      id: 75,
      title: 'Sort Colors',
      slug: 'sort-colors',
      difficulty: 'Medium',
      tags: ['Array', 'Two Pointers', 'Sorting'],
      summary:
        'An array contains only 0s, 1s and 2s. Sort it in place without using the built-in sort.',
      examples: [
        { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]' },
        { input: 'nums = [2,0,1]', output: '[0,1,2]' },
      ],
      approach:
        'Bubble sort would work but is O(n²). With only three possible values we can do better using the Dutch national flag partition. Keep three pointers: everything left of low is 0, between low and mid is 1, and right of high is 2. Swap 0s to the front, 2s to the back, and move mid forward on 1s. One pass finishes the job.',
      code: `function sortColors(nums) {
  let low = 0
  let mid = 0
  let high = nums.length - 1

  while (mid <= high) {
    if (nums[mid] === 0) {
      ;[nums[low], nums[mid]] = [nums[mid], nums[low]]
      low++
      mid++
    } else if (nums[mid] === 1) {
      mid++
    } else {
      ;[nums[mid], nums[high]] = [nums[high], nums[mid]]
      high--
    }
  }
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Knowing the range of values can beat a general-purpose sort.',
    },
    {
      id: 912,
      title: 'Sort an Array',
      slug: 'sort-an-array',
      difficulty: 'Medium',
      tags: ['Array', 'Sorting', 'Divide and Conquer'],
      summary:
        'Sort an array of integers in ascending order without using any built-in sort function.',
      examples: [
        { input: 'nums = [5,2,3,1]', output: '[1,2,3,5]' },
        { input: 'nums = [5,1,1,2,0,0]', output: '[0,0,1,1,2,5]' },
      ],
      approach:
        'Bubble sort is the algorithm from this lesson and it is correct, but the problem allows up to 50,000 values, where O(n²) is too slow. The accepted approach is divide and conquer: split the array in half, sort each half recursively, then merge the two sorted halves. Merging is linear, so the total is O(n log n).',
      code: `function sortArray(nums) {
  if (nums.length <= 1) return nums

  const mid = Math.floor(nums.length / 2)
  const left = sortArray(nums.slice(0, mid))
  const right = sortArray(nums.slice(mid))

  const merged = []
  let i = 0
  let j = 0

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) merged.push(left[i++])
    else merged.push(right[j++])
  }

  while (i < left.length) merged.push(left[i++])
  while (j < right.length) merged.push(right[j++])

  return merged
}`,
      time: 'O(n log n)',
      space: 'O(n)',
      takeaway: 'Bubble sort teaches the idea of sorting; merge sort is what handles big inputs.',
    },
  ],

  'selection-sort': [
    {
      id: 215,
      title: 'Kth Largest Element in an Array',
      slug: 'kth-largest-element-in-an-array',
      difficulty: 'Medium',
      tags: ['Array', 'Sorting', 'Heap', 'Quickselect'],
      summary:
        'Return the kth largest value in the array. Note that it is the kth largest in sorted order, not the kth distinct value.',
      examples: [
        { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
        { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' },
      ],
      approach:
        'Selection sort repeatedly finds the next smallest value. Running that k times gives O(nk), which is a useful mental model but not optimal. Sorting first is O(n log n) and is accepted here. For a faster average solution, use quickselect: partition around a pivot and only recurse into the side that contains the kth largest.',
      code: `function findKthLargest(nums, k) {
  const sorted = [...nums].sort((a, b) => b - a)
  return sorted[k - 1]
}`,
      time: 'O(n log n)',
      space: 'O(n)',
      takeaway: 'Selection sort finds one correct value per pass — good to understand, but sorting or quickselect scales better.',
    },
    {
      id: 905,
      title: 'Sort Array By Parity',
      slug: 'sort-array-by-parity',
      difficulty: 'Easy',
      tags: ['Array', 'Two Pointers', 'Sorting'],
      summary:
        'Rearrange the array so all even numbers come before all odd numbers. The order within each group does not matter.',
      examples: [
        { input: 'nums = [3,1,2,4]', output: '[2,4,3,1]' },
        { input: 'nums = [0]', output: '[0]' },
      ],
      approach:
        'This is a partition, similar to one pass of selection sort. Keep a write pointer at the next even slot. Scan with a read pointer; whenever you see an even number, swap it into the write slot and advance. Every element is visited once, and no second array is needed.',
      code: `function sortArrayByParity(nums) {
  let write = 0

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] % 2 === 0) {
      ;[nums[write], nums[read]] = [nums[read], nums[write]]
      write++
    }
  }

  return nums
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Selection-style swapping is powerful when you know exactly where a value belongs.',
    },
  ],

  'insertion-sort': [
    {
      id: 147,
      title: 'Insertion Sort List',
      slug: 'insertion-sort-list',
      difficulty: 'Medium',
      tags: ['Linked List', 'Sorting'],
      summary:
        'Sort a linked list using insertion sort, then return its head.',
      examples: [
        { input: 'head = [4,2,1,3]', output: '[1,2,3,4]' },
        { input: 'head = [-1,5,3,4,0]', output: '[-1,0,3,4,5]' },
      ],
      approach:
        'Insertion sort builds a sorted section one node at a time. A dummy node makes inserting at the front painless. For each node in the original list, walk the sorted part until the next value is larger, then splice the node in. Save current.next before rewiring, otherwise the rest of the list is lost.',
      code: `function insertionSortList(head) {
  const dummy = new ListNode(0)
  let current = head

  while (current) {
    const next = current.next

    let prev = dummy
    while (prev.next && prev.next.val < current.val) {
      prev = prev.next
    }

    current.next = prev.next
    prev.next = current
    current = next
  }

  return dummy.next
}`,
      time: 'O(n²)',
      space: 'O(1)',
      takeaway: 'A dummy node removes the special case of inserting at the head.',
    },
    {
      id: 88,
      title: 'Merge Sorted Array',
      slug: 'merge-sorted-array',
      difficulty: 'Easy',
      tags: ['Array', 'Two Pointers', 'Sorting'],
      summary:
        'nums1 has m real values followed by n empty slots. nums2 has n sorted values. Merge them into nums1 in sorted order, in place.',
      examples: [
        { input: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3', output: '[1,2,2,3,5,6]' },
        { input: 'nums1 = [1], m = 1, nums2 = [], n = 0', output: '[1]' },
      ],
      approach:
        'Merging from the front would overwrite values that have not been read yet. Fill from the back instead: compare the largest remaining values in nums1 and nums2, and place the bigger one at the end. When nums2 runs out you are done; any leftover nums1 values are already in place.',
      code: `function merge(nums1, m, nums2, n) {
  let i = m - 1
  let j = n - 1
  let write = m + n - 1

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[write--] = nums1[i--]
    } else {
      nums1[write--] = nums2[j--]
    }
  }
}`,
      time: 'O(m + n)',
      space: 'O(1)',
      takeaway: 'Going backwards often avoids overwriting data during an in-place merge.',
    },
  ],

  stacks: [
    {
      id: 20,
      title: 'Valid Parentheses',
      slug: 'valid-parentheses',
      difficulty: 'Easy',
      tags: ['String', 'Stack'],
      summary:
        'Given a string of brackets ( ) [ ] { }, decide whether every opener is closed by the matching closer in the right order.',
      examples: [
        { input: 's = "()[]{}"', output: 'true' },
        { input: 's = "(]"', output: 'false' },
      ],
      approach:
        'A stack is the natural fit: the most recently opened bracket must be the first one closed. Push every opener. On a closer, pop and check that it is the matching partner. At the end the stack must be empty, otherwise an opener was never closed. A closer with an empty stack also fails immediately.',
      code: `function isValid(s) {
  const stack = []
  const pairs = { ')': '(', ']': '[', '}': '{' }

  for (const char of s) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char)
    } else if (stack.pop() !== pairs[char]) {
      return false
    }
  }

  return stack.length === 0
}`,
      time: 'O(n)',
      space: 'O(n)',
      takeaway: 'When the most recent item must be handled first, think stack.',
    },
    {
      id: 155,
      title: 'Min Stack',
      slug: 'min-stack',
      difficulty: 'Medium',
      tags: ['Stack', 'Design'],
      summary:
        'Design a stack that supports push, pop, top and retrieving the minimum value — all in constant time.',
      examples: [
        { input: 'push(-2), push(0), push(-3), getMin()', output: '-3' },
        { input: 'pop(), top(), getMin()', output: '0, -2' },
      ],
      approach:
        'Scanning the whole stack for the minimum would be O(n). Instead keep a second stack of minimums. Each push records the smallest value seen so far at that depth. Popping the main stack also pops the minimum stack, so the current minimum is always one peek away.',
      code: `class MinStack {
  constructor() {
    this.stack = []
    this.mins = []
  }

  push(val) {
    this.stack.push(val)
    const currentMin = this.mins.length === 0
      ? val
      : Math.min(val, this.mins[this.mins.length - 1])
    this.mins.push(currentMin)
  }

  pop() {
    this.mins.pop()
    return this.stack.pop()
  }

  top() {
    return this.stack[this.stack.length - 1]
  }

  getMin() {
    return this.mins[this.mins.length - 1]
  }
}`,
      time: 'O(1) per operation',
      space: 'O(n)',
      takeaway: 'Storing a little extra information alongside your data can make queries instant.',
    },
  ],

  queues: [
    {
      id: 232,
      title: 'Implement Queue using Stacks',
      slug: 'implement-queue-using-stacks',
      difficulty: 'Easy',
      tags: ['Stack', 'Queue', 'Design'],
      summary:
        'Build a first-in-first-out queue using only two stacks. Support push, pop, peek and empty.',
      examples: [
        { input: 'push(1), push(2), peek(), pop(), empty()', output: '1, 1, false' },
      ],
      approach:
        'A stack reverses order, so use one stack for incoming items and one for outgoing items. Push goes to inbox. When you need the front, and outbox is empty, pour every item from inbox to outbox — now the oldest item is on top. Each item moves at most once, so the cost is amortised O(1).',
      code: `class MyQueue {
  constructor() {
    this.inbox = []
    this.outbox = []
  }

  push(x) {
    this.inbox.push(x)
  }

  move() {
    if (this.outbox.length === 0) {
      while (this.inbox.length > 0) {
        this.outbox.push(this.inbox.pop())
      }
    }
  }

  pop() {
    this.move()
    return this.outbox.pop()
  }

  peek() {
    this.move()
    return this.outbox[this.outbox.length - 1]
  }

  empty() {
    return this.inbox.length === 0 && this.outbox.length === 0
  }
}`,
      time: 'Amortised O(1) per operation',
      space: 'O(n)',
      takeaway: 'Two stacks can emulate a queue by reversing order only when needed.',
    },
    {
      id: 933,
      title: 'Number of Recent Calls',
      slug: 'number-of-recent-calls',
      difficulty: 'Easy',
      tags: ['Queue', 'Design', 'Data Stream'],
      summary:
        'Implement a counter that receives timestamps in increasing order and reports how many calls happened in the last 3000 milliseconds, including the current one.',
      examples: [
        { input: 'ping(1), ping(100), ping(3001), ping(3002)', output: '1, 2, 3, 3' },
      ],
      approach:
        'New calls arrive in order, so they form a queue. Append each timestamp, then remove timestamps older than t - 3000 from the front. The answer is the queue length. A head index avoids shifting the whole array on every removal, keeping each ping cheap.',
      code: `class RecentCounter {
  constructor() {
    this.calls = []
    this.head = 0
  }

  ping(t) {
    this.calls.push(t)

    while (this.calls[this.head] < t - 3000) {
      this.head++
    }

    return this.calls.length - this.head
  }
}`,
      time: 'O(1) amortised per ping',
      space: 'O(n)',
      takeaway: 'When old items expire in arrival order, a queue is the perfect fit.',
    },
  ],

  'linked-lists': [
    {
      id: 206,
      title: 'Reverse Linked List',
      slug: 'reverse-linked-list',
      difficulty: 'Easy',
      tags: ['Linked List', 'Recursion'],
      summary: 'Reverse a singly linked list and return the new head.',
      examples: [
        { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
        { input: 'head = []', output: '[]' },
      ],
      approach:
        'Walk the list with three pointers: prev, current and next. Save next before rewiring, point current.next backwards at prev, then shuffle everyone forward. When current becomes null, prev is the new head. No new nodes are created.',
      code: `function reverseList(head) {
  let prev = null
  let current = head

  while (current) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }

  return prev
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Save the next pointer before changing a link, or you lose the rest of the list.',
    },
    {
      id: 21,
      title: 'Merge Two Sorted Lists',
      slug: 'merge-two-sorted-lists',
      difficulty: 'Easy',
      tags: ['Linked List', 'Recursion'],
      summary:
        'Merge two sorted linked lists into one sorted list by splicing their existing nodes together. Return the new head.',
      examples: [
        { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
        { input: 'list1 = [], list2 = []', output: '[]' },
      ],
      approach:
        'Use a dummy node as a fixed starting point and a tail pointer to build the result. Compare the two current nodes, attach the smaller one, and advance that list. When one list runs out, attach the rest of the other list in one step. The dummy makes the first insertion identical to every other one.',
      code: `function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0)
  let tail = dummy

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1
      list1 = list1.next
    } else {
      tail.next = list2
      list2 = list2.next
    }
    tail = tail.next
  }

  tail.next = list1 || list2
  return dummy.next
}`,
      time: 'O(n + m)',
      space: 'O(1)',
      takeaway: 'A dummy head turns edge cases into ordinary cases.',
    },
    {
      id: 141,
      title: 'Linked List Cycle',
      slug: 'linked-list-cycle',
      difficulty: 'Easy',
      tags: ['Linked List', 'Two Pointers', 'Hash Table'],
      summary:
        'Return true if the linked list contains a cycle — a node whose next pointer leads back to an earlier node.',
      examples: [
        { input: 'head = [3,2,0,-4], cycle at index 1', output: 'true' },
        { input: 'head = [1,2], no cycle', output: 'false' },
      ],
      approach:
        'A Set of visited nodes works but costs O(n) memory. Floyd\u2019s tortoise and hare uses two pointers: slow moves one node, fast moves two. If a cycle exists, fast eventually laps slow and they meet. If fast reaches null, the list ends and there is no cycle.',
      code: `function hasCycle(head) {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast) return true
  }

  return false
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'In a cycle, a faster pointer must eventually catch a slower one.',
    },
  ],

  searching: [
    {
      id: 704,
      title: 'Binary Search',
      slug: 'binary-search',
      difficulty: 'Easy',
      tags: ['Array', 'Binary Search'],
      summary:
        'Given a sorted array of distinct integers and a target, return the target\u2019s index or -1 when it is missing.',
      examples: [
        { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
        { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' },
      ],
      approach:
        'Keep a low and high boundary around the possible answer. Check the middle: if it matches, done. If it is too small, discard the left half; if too big, discard the right half. Each step halves the search space, so even a million values need only about 20 checks.',
      code: `function search(nums, target) {
  let low = 0
  let high = nums.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] === target) return mid
    if (nums[mid] < target) low = mid + 1
    else high = mid - 1
  }

  return -1
}`,
      time: 'O(log n)',
      space: 'O(1)',
      takeaway: 'Binary search only works because the data is sorted — halving is impossible otherwise.',
    },
    {
      id: 35,
      title: 'Search Insert Position',
      slug: 'search-insert-position',
      difficulty: 'Easy',
      tags: ['Array', 'Binary Search'],
      summary:
        'Given a sorted array and a target, return its index. If it is missing, return the index where it should be inserted to keep the array sorted.',
      examples: [
        { input: 'nums = [1,3,5,6], target = 5', output: '2' },
        { input: 'nums = [1,3,5,6], target = 2', output: '1' },
      ],
      approach:
        'This is a lower-bound search: find the first position whose value is greater than or equal to the target. Use a half-open range and shrink it until low meets high. The final low is either the target\u2019s index or the correct insertion point.',
      code: `function searchInsert(nums, target) {
  let low = 0
  let high = nums.length

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] < target) low = mid + 1
    else high = mid
  }

  return low
}`,
      time: 'O(log n)',
      space: 'O(1)',
      takeaway: 'Lower-bound binary search answers both "where is it?" and "where should it go?".',
    },
  ],

  'binary-trees': [
    {
      id: 104,
      title: 'Maximum Depth of Binary Tree',
      slug: 'maximum-depth-of-binary-tree',
      difficulty: 'Easy',
      tags: ['Tree', 'Depth-First Search', 'Breadth-First Search'],
      summary:
        'Return the number of nodes along the longest path from the root down to a leaf.',
      examples: [
        { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
        { input: 'root = []', output: '0' },
      ],
      approach:
        'A tree\u2019s depth is 1 plus the depth of its deeper subtree. That is a natural recursive definition: an empty tree has depth 0, otherwise take the larger of the left and right depths and add one. Every node is visited exactly once. BFS with a queue also works by counting levels.',
      code: `function maxDepth(root) {
  if (!root) return 0
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))
}`,
      time: 'O(n)',
      space: 'O(h)',
      takeaway: 'Many tree answers are "solve both children, then combine" — recursion writes itself.',
    },
    {
      id: 226,
      title: 'Invert Binary Tree',
      slug: 'invert-binary-tree',
      difficulty: 'Easy',
      tags: ['Tree', 'Depth-First Search', 'Breadth-First Search'],
      summary:
        'Mirror a binary tree: every left child becomes a right child and vice versa. Return the root.',
      examples: [
        { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' },
        { input: 'root = []', output: '[]' },
      ],
      approach:
        'Invert the left subtree, invert the right subtree, then swap the two results. The base case is an empty tree. The order of the two recursive calls does not matter, which makes this a friendly first tree-recursion problem.',
      code: `function invertTree(root) {
  if (!root) return null

  const left = invertTree(root.left)
  const right = invertTree(root.right)

  root.left = right
  root.right = left

  return root
}`,
      time: 'O(n)',
      space: 'O(h)',
      takeaway: 'A post-order traversal is perfect when you need both children before changing the parent.',
    },
    {
      id: 98,
      title: 'Validate Binary Search Tree',
      slug: 'validate-binary-search-tree',
      difficulty: 'Medium',
      tags: ['Tree', 'Depth-First Search', 'Binary Search Tree'],
      summary:
        'Return true when a binary tree is a valid BST: every node in the left subtree is smaller, and every node in the right subtree is larger.',
      examples: [
        { input: 'root = [2,1,3]', output: 'true' },
        { input: 'root = [5,1,4,null,null,3,6]', output: 'false' },
      ],
      approach:
        'Checking only immediate children is a classic trap — a deep descendant can still violate the rule. Pass down an allowed range instead. The root may be anything. Going left tightens the upper bound to the parent\u2019s value; going right tightens the lower bound. A node outside its range invalidates the tree.',
      code: `function isValidBST(root, low = -Infinity, high = Infinity) {
  if (!root) return true
  if (root.val <= low || root.val >= high) return false

  return (
    isValidBST(root.left, low, root.val) &&
    isValidBST(root.right, root.val, high)
  )
}`,
      time: 'O(n)',
      space: 'O(h)',
      takeaway: 'For BST problems, carry the allowed range down instead of comparing only parent and child.',
    },
  ],

  recursion: [
    {
      id: 509,
      title: 'Fibonacci Number',
      slug: 'fibonacci-number',
      difficulty: 'Easy',
      tags: ['Math', 'Dynamic Programming', 'Recursion', 'Memoization'],
      summary:
        'Return the nth Fibonacci number, where F(0) = 0, F(1) = 1 and every later value is the sum of the previous two.',
      examples: [
        { input: 'n = 4', output: '3' },
        { input: 'n = 10', output: '55' },
      ],
      approach:
        'The textbook recursive definition calls itself twice per step, which explodes to O(2^n) because the same values are recomputed. Memoisation fixes that by caching results. Even better, an iterative loop only needs the previous two values, using O(1) space. Start with the recursion, then notice how the call stack can be collapsed.',
      code: `function fib(n) {
  if (n < 2) return n

  let prev = 0
  let current = 1

  for (let i = 2; i <= n; i++) {
    const next = prev + current
    prev = current
    current = next
  }

  return current
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Naive recursion can repeat work; caching or an iterative rewrite fixes it.',
    },
    {
      id: 231,
      title: 'Power of Two',
      slug: 'power-of-two',
      difficulty: 'Easy',
      tags: ['Math', 'Bit Manipulation', 'Recursion'],
      summary: 'Return true when n is a power of two (1, 2, 4, 8, …).',
      examples: [
        { input: 'n = 16', output: 'true' },
        { input: 'n = 3', output: 'false' },
      ],
      approach:
        'A recursive solution divides by 2 until it reaches 1 or a non-integer. Iteration does the same. The bit trick is much faster: powers of two have exactly one set bit, so n & (n - 1) clears that bit and gives 0. Guard n > 0 because zero and negatives are not powers of two.',
      code: `function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0
}`,
      time: 'O(1)',
      space: 'O(1)',
      takeaway: 'Understanding binary representation can turn a loop into a single bitwise check.',
    },
  ],

  'hash-tables': [
    {
      id: 49,
      title: 'Group Anagrams',
      slug: 'group-anagrams',
      difficulty: 'Medium',
      tags: ['Array', 'Hash Table', 'String', 'Sorting'],
      summary:
        'Group words that are anagrams of each other. Return the groups in any order.',
      examples: [
        { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]' },
        { input: 'strs = [""]', output: '[[""]]' },
      ],
      approach:
        'Anagrams share the same letters, so they need the same hash key. Sorting each word gives a canonical key: "eat", "tea" and "ate" all become "aet". Use a Map from key to group. Each word costs k log k to sort, where k is its length. A 26-slot letter count is an O(k) alternative key.',
      code: `function groupAnagrams(strs) {
  const groups = new Map()

  for (const word of strs) {
    const key = word.split('').sort().join('')
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(word)
  }

  return [...groups.values()]
}`,
      time: 'O(n · k log k)',
      space: 'O(n · k)',
      takeaway: 'A good hash key turns "are these alike?" into "do they land in the same bucket?".',
    },
    {
      id: 387,
      title: 'First Unique Character in a String',
      slug: 'first-unique-character-in-a-string',
      difficulty: 'Easy',
      tags: ['Hash Table', 'String', 'Queue', 'Counting'],
      summary:
        'Return the index of the first character in the string that does not repeat. Return -1 if every character repeats.',
      examples: [
        { input: 's = "leetcode"', output: '0' },
        { input: 's = "aabb"', output: '-1' },
      ],
      approach:
        'Do it in two passes. First count every character in a Map. Then scan the string from the start and return the first index whose count is 1. Scanning in order is what makes it the first unique character rather than any unique character. Total work is linear, and the alphabet is small.',
      code: `function firstUniqChar(s) {
  const counts = new Map()

  for (const char of s) {
    counts.set(char, (counts.get(char) || 0) + 1)
  }

  for (let i = 0; i < s.length; i++) {
    if (counts.get(s[i]) === 1) return i
  }

  return -1
}`,
      time: 'O(n)',
      space: 'O(1)',
      takeaway: 'Count first, answer second — two linear passes are still O(n).',
    },
  ],

  graphs: [
    {
      id: 200,
      title: 'Number of Islands',
      slug: 'number-of-islands',
      difficulty: 'Medium',
      tags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Union Find', 'Matrix'],
      summary:
        'A grid of "1" (land) and "0" (water) contains islands connected horizontally or vertically. Count the islands.',
      examples: [
        { input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]', output: '2' },
        { input: 'grid = [["1","1","1"],["1","1","1"],["1","1","1"]]', output: '1' },
      ],
      approach:
        'Scan every cell. When you find unvisited land, that is a new island: increment the count, then flood-fill from that cell, sinking each connected "1" to "0" so it is never counted twice. DFS is short and natural; BFS with a queue avoids deep recursion on large grids. Each cell is visited once.',
      code: `function numIslands(grid) {
  const rows = grid.length
  const cols = grid[0].length
  let count = 0

  function sink(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return
    if (grid[r][c] !== '1') return

    grid[r][c] = '0'
    sink(r + 1, c)
    sink(r - 1, c)
    sink(r, c + 1)
    sink(r, c - 1)
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++
        sink(r, c)
      }
    }
  }

  return count
}`,
      time: 'O(rows · cols)',
      space: 'O(rows · cols)',
      takeaway: 'Flood fill is DFS in disguise — mark visited cells so each region is explored once.',
    },
    {
      id: 733,
      title: 'Flood Fill',
      slug: 'flood-fill',
      difficulty: 'Easy',
      tags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Matrix'],
      summary:
        'Starting from a pixel, replace its colour and the colour of every connected pixel with a new colour. Connected means up, down, left or right.',
      examples: [
        { input: 'image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2', output: '[[2,2,2],[2,2,0],[2,0,1]]' },
        { input: 'same image, color = 1', output: 'unchanged image' },
      ],
      approach:
        'Remember the starting colour, then DFS through cells that still have it, painting each one before visiting its four neighbours. The early return when start === color is important — otherwise the fill would revisit painted cells forever. Visited cells no longer match the original colour, so they naturally stop the recursion.',
      code: `function floodFill(image, sr, sc, color) {
  const start = image[sr][sc]
  if (start === color) return image

  const rows = image.length
  const cols = image[0].length

  function fill(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return
    if (image[r][c] !== start) return

    image[r][c] = color
    fill(r + 1, c)
    fill(r - 1, c)
    fill(r, c + 1)
    fill(r, c - 1)
  }

  fill(sr, sc)
  return image
}`,
      time: 'O(rows · cols)',
      space: 'O(rows · cols)',
      takeaway: 'Changing a cell before recursing doubles as your visited marker.',
    },
  ],
}

export const leetcodeCount = Object.values(leetcodeProblems).reduce(
  (total, problems) => total + problems.length,
  0,
)
