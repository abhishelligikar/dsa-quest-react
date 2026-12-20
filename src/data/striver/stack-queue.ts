import type { StriverModule } from '../../types'

const stackQueue: StriverModule = {
  id: 'stack-queue',
  name: 'Stack & Queues',
  emoji: '📚',
  blurb: 'Monotonic stacks, deques and data-structure design.',
  patterns: [
    {
      name: 'Monotonic Stack / Queue',
        description: "A monotonic stack keeps elements in strictly increasing or decreasing order. When a new element breaks the order, pop elements from the top — each popped element finds its answer (next greater/smaller). Each element is pushed and popped once — O(n).",
        keyConcepts: ["Monotonic property","Stack of indices","Next greater / smaller element","Each element pushed and popped once","O(n) time"],
      problems: [
        {
          id: 66,
          title: 'Next Greater Element',
          slug: 'next-greater-element',
          difficulty: 'Core',
          summary:
            'For every element, find the first value to its right that is strictly larger. Return -1 for positions where no larger value exists.',
          examples: [
            { input: 'nums = [4,5,2,25]', output: '[5,25,25,-1]' },
            { input: 'nums = [13,7,6,12]', output: '[-1,12,12,-1]' },
          ],
          approach:
            'Keep a stack of indices whose next greater element is still unknown. The values at those indices are always decreasing from bottom to top. When a new value arrives, it is the next greater element for every smaller value sitting on top, so pop them and record the answer. Anything left on the stack never sees a larger value to its right and stays -1.',
          code: `function nextGreaterElement(nums) {
  const result = new Array(nums.length).fill(-1)
  const stack = []

  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      result[stack.pop()] = nums[i]
    }
    stack.push(i)
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function nextGreaterElement(nums: number[]): number[] {
  const result: number[] = new Array(nums.length).fill(-1)
  const stack: number[] = []

  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      result[stack.pop()] = nums[i]
    }
    stack.push(i)
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] NextGreaterElement(int[] nums) {
  int[] result = new int[nums.Length];
  Array.Fill(result, -1);
  var stack = new Stack<int>();

  for (int i = 0; i < nums.Length; i++) {
    while (stack.Count > 0 && nums[stack.Peek()] < nums[i]) {
      result[stack.Pop()] = nums[i];
    }
    stack.Push(i);
  }

  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def next_greater_element(nums):
    result = [-1] * len(nums)
    stack = []

    for i in range(len(nums)):
        while stack and nums[stack[-1]] < nums[i]:
            result[stack.pop()] = nums[i]
        stack.append(i)

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'A decreasing stack keeps the questions open until the first bigger value answers them.',
          explanation:
            'We want to find, for each element, the first element to its right that is strictly larger. A naive O(n²) approach checks every element to the right of each position. A monotonic stack reduces this to O(n).\n\nThe stack stores indices of elements for which we have not yet found a next greater element. Crucially, the values at those indices are in decreasing order from bottom to top. This invariant means that when a new value arrives, it is larger than all values currently waiting on the stack that are smaller than it.\n\nAs we iterate through the array:\n1. While the stack is not empty and the value at the top index is smaller than the current value, the current value is the next greater element for that top index. Pop it and record the answer.\n2. Push the current index onto the stack.\n\nAny indices still on the stack at the end never found a larger value to their right, so their answer remains -1.\n\nEach index is pushed once and popped at most once, so O(n) time. The stack holds at most n indices, so O(n) space.\n\nExample: nums = [4, 5, 2, 25].\n- i=0 (4): stack=[0]\n- i=1 (5): 5 > 4, so result[0]=5, pop 0. stack=[1]\n- i=2 (2): 2 < 5, stack=[1, 2]\n- i=3 (25): 25 > 2, result[2]=25, pop 2. 25 > 5, result[1]=25, pop 1. stack=[3]\n- Result: [5, 25, 25, -1]. ✓',
          tests: [
            {
              label: 'nums = [4,5,2,25]',
              run: 'return nextGreaterElement([4,5,2,25])',
              expected: [5, 25, 25, -1],
            },
            {
              label: 'nums = [13,7,6,12]',
              run: 'return nextGreaterElement([13,7,6,12])',
              expected: [-1, 12, 12, -1],
            },
            {
              label: 'empty array',
              run: 'return nextGreaterElement([])',
              expected: [],
            },
          ],
        },
        {
          id: 67,
          title: 'Next Greater Element - 2',
          slug: 'next-greater-element---2',
          difficulty: 'Core',
          summary:
            'The array is circular, so after the last element you wrap around to the first. Return the next greater value for every position, or -1 when none exists.',
          examples: [
            { input: 'nums = [1,2,1]', output: '[2,-1,2]' },
            { input: 'nums = [1,2,3,4,3]', output: '[2,3,4,-1,4]' },
          ],
          approach:
            'Pretend the array is doubled by walking 2n - 1 steps and taking indices modulo n. The monotonic stack is filled during the first pass only, so every original index is waiting for its answer. The extra n - 1 steps give each element the chance to see a greater value that lives before it in the array. Answers are written at the original index, never at the mirrored one.',
          code: `function nextGreaterElements(nums) {
  const n = nums.length
  const result = new Array(n).fill(-1)
  const stack = []

  for (let i = 0; i < 2 * n - 1; i++) {
    const index = i % n

    while (stack.length && nums[stack[stack.length - 1]] < nums[index]) {
      result[stack.pop()] = nums[index]
    }

    if (i < n) stack.push(index)
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function nextGreaterElements(nums: number[]): number[] {
  const n = nums.length
  const result: number[] = new Array(n).fill(-1)
  const stack: number[] = []

  for (let i = 0; i < 2 * n - 1; i++) {
    const index = i % n

    while (stack.length && nums[stack[stack.length - 1]] < nums[index]) {
      result[stack.pop()] = nums[index]
    }

    if (i < n) stack.push(index)
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] NextGreaterElements(int[] nums) {
  int n = nums.Length;
  int[] result = new int[n];
  Array.Fill(result, -1);
  var stack = new Stack<int>();

  for (int i = 0; i < 2 * n - 1; i++) {
    int index = i % n;

    while (stack.Count > 0 && nums[stack.Peek()] < nums[index]) {
      result[stack.Pop()] = nums[index];
    }

    if (i < n) stack.Push(index);
  }

  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def next_greater_elements(nums):
    n = len(nums)
    result = [-1] * n
    stack = []

    for i in range(2 * n - 1):
        index = i % n

        while stack and nums[stack[-1]] < nums[index]:
            result[stack.pop()] = nums[index]

        if i < n:
            stack.append(index)

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Walking 2n - 1 steps with a modulo index simulates the circle without copying the array.',
          explanation:
            'In a circular array, the element after the last one is the first one. So the next greater element for an item near the end might be an item near the beginning.\n\nInstead of physically doubling the array, we simulate it by walking 2n - 1 steps and using i % n as the actual index. We only push indices during the first pass (i < n), so each original index appears exactly once on the stack waiting for its answer. The second pass gives each element a chance to find a greater value that wraps around from the beginning of the array.\n\nThe same monotonic decreasing stack logic applies: when a new value is larger than the value at the top of the stack, it is the next greater element for that top index.\n\nWe never write answers during the second pass (i >= n), so each original index gets exactly one answer.\n\nO(n) time: each index is pushed once and popped at most once across 2n steps. O(n) space for the stack and result array.\n\nExample: nums = [1, 2, 1].\n- i=0 (1): stack=[0]\n- i=1 (2): 2 > 1, result[0]=2, pop 0. stack=[1]\n- i=2 (1): 1 < 2, stack=[1, 2]\n- i=3 (1): 1 < 1 is false (equal), no pop. stack=[1, 2]\n- i=4 (2): 2 > 1, result[2]=2, pop 2. 2 > 2 is false, stop. stack=[1]\n- Result: [2, -1, 2]. ✓',
          tests: [
            {
              label: 'nums = [1,2,1]',
              run: 'return nextGreaterElements([1,2,1])',
              expected: [2, -1, 2],
            },
            {
              label: 'nums = [1,2,3,4,3]',
              run: 'return nextGreaterElements([1,2,3,4,3])',
              expected: [2, 3, 4, -1, 4],
            },
            {
              label: 'single element',
              run: 'return nextGreaterElements([5])',
              expected: [-1],
            },
          ],
        },
        {
          id: 68,
          title: 'Stock span problem',
          slug: 'stock-span-problem',
          difficulty: 'Core',
          summary:
            'For each day, the span is the number of consecutive days ending today whose price was less than or equal to today\u2019s price. Return the span for every day.',
          examples: [
            { input: 'prices = [100,80,60,70,60,75,85]', output: '[1,1,1,2,1,4,6]' },
            { input: 'prices = [10,4,5,90,120,80]', output: '[1,1,2,4,5,1]' },
          ],
          approach:
            'A day\u2019s span stops at the nearest previous day with a strictly higher price. Keep a stack of indices with decreasing prices so that the top is always that nearest higher day. Pop every price that is less than or equal to today before computing the distance from the new top. If nothing is left, today is the highest price so far and the span is simply the day count.',
          code: `function stockSpan(prices) {
  const spans = []
  const stack = []

  for (let i = 0; i < prices.length; i++) {
    while (stack.length && prices[stack[stack.length - 1]] <= prices[i]) {
      stack.pop()
    }

    spans.push(stack.length ? i - stack[stack.length - 1] : i + 1)
    stack.push(i)
  }

  return spans
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function stockSpan(prices: number[]): number[] {
  const spans: number[] = []
  const stack: number[] = []

  for (let i = 0; i < prices.length; i++) {
    while (stack.length && prices[stack[stack.length - 1]] <= prices[i]) {
      stack.pop()
    }

    spans.push(stack.length ? i - stack[stack.length - 1] : i + 1)
    stack.push(i)
  }

  return spans
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] StockSpan(int[] prices) {
  int[] spans = new int[prices.Length];
  var stack = new Stack<int>();

  for (int i = 0; i < prices.Length; i++) {
    while (stack.Count > 0 && prices[stack.Peek()] <= prices[i]) {
      stack.Pop();
    }

    spans[i] = stack.Count > 0 ? i - stack.Peek() : i + 1;
    stack.Push(i);
  }

  return spans;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def stock_span(prices):
    spans = []
    stack = []

    for i in range(len(prices)):
        while stack and prices[stack[-1]] <= prices[i]:
            stack.pop()

        spans.append(i - stack[-1] if stack else i + 1)
        stack.append(i)

    return spans`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'The span ends right before the nearest previous higher price — keep those prices on a stack.',
          explanation:
            'The stock span for a day is the number of consecutive days (including today) where the price was less than or equal to today\u2019s price. This is equivalent to finding the distance from today back to the nearest previous day with a strictly higher price.\n\nWe use a stack of indices with decreasing prices. The top of the stack always represents the most recent day with a price higher than all days after it.\n\nFor each day i:\n1. Pop all indices from the stack whose price is less than or equal to today\u2019s price. These days are \u201cblocked\u201d by today\u2019s price and cannot be the boundary for any future day either.\n2. If the stack is empty, today is the highest price so far, and the span is i + 1 (all days from the start).\n3. Otherwise, the span is i - stack.top() (the distance to the nearest previous higher price).\n4. Push today\u2019s index onto the stack.\n\nEach index is pushed once and popped at most once, so O(n) time. The stack holds at most n indices, so O(n) space.\n\nExample: prices = [100, 80, 60, 70, 60, 75, 85].\n- i=0 (100): stack empty, span=1. Push 0.\n- i=1 (80): 80 < 100, span=1. Push 1.\n- i=2 (60): 60 < 80, span=1. Push 2.\n- i=3 (70): 70 > 60, pop 2. 70 < 80, span=3-1=2. Push 3.\n- i=4 (60): 60 < 70, span=1. Push 4.\n- i=5 (75): 75 > 60, pop 4. 75 > 70, pop 3. 75 < 80, span=5-1=4. Push 5.\n- i=6 (85): 85 > 75, pop 5. 85 > 80, pop 1. 85 < 100, span=6-0=6. Push 6.\nResult: [1, 1, 1, 2, 1, 4, 6]. ✓',
          tests: [
            {
              label: 'prices = [100,80,60,70,60,75,85]',
              run: 'return stockSpan([100,80,60,70,60,75,85])',
              expected: [1, 1, 1, 2, 1, 4, 6],
            },
            {
              label: 'prices = [10,4,5,90,120,80]',
              run: 'return stockSpan([10,4,5,90,120,80])',
              expected: [1, 1, 2, 4, 5, 1],
            },
            {
              label: 'equal prices extend the span',
              run: 'return stockSpan([5,5,5])',
              expected: [1, 2, 3],
            },
          ],
        },
        {
          id: 69,
          title: 'Sum of Subarray Minimums',
          slug: 'sum-of-subarray-minimums',
          difficulty: 'Core',
          summary:
            'For every contiguous subarray, take its minimum value. Return the sum of all those minimums modulo 1e9 + 7.',
          examples: [
            { input: 'arr = [3,1,2,4]', output: '17' },
            { input: 'arr = [11,81,94,43,3]', output: '444' },
          ],
          approach:
            'Instead of visiting every subarray, ask how many subarrays have arr[i] as their minimum. Find the previous strictly smaller and next smaller-or-equal index; those boundaries stop arr[i] from being the minimum. The count of subarrays where it is the minimum is (i - prev) * (next - i). Multiplying by arr[i] and summing gives the answer, with the tie-breaking rule ensuring each subarray is counted exactly once.',
          code: `function sumSubarrayMins(arr) {
  const MOD = 1000000007
  const n = arr.length
  const prevSmaller = new Array(n)
  const nextSmaller = new Array(n)
  const stack = []

  for (let i = 0; i < n; i++) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) {
      stack.pop()
    }
    prevSmaller[i] = stack.length ? stack[stack.length - 1] : -1
    stack.push(i)
  }

  stack.length = 0

  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && arr[stack[stack.length - 1]] > arr[i]) {
      stack.pop()
    }
    nextSmaller[i] = stack.length ? stack[stack.length - 1] : n
    stack.push(i)
  }

  let total = 0

  for (let i = 0; i < n; i++) {
    const left = i - prevSmaller[i]
    const right = nextSmaller[i] - i
    total = (total + arr[i] * left * right) % MOD
  }

  return total
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function sumSubarrayMins(arr: number[]): number {
  const MOD = 1000000007
  const n = arr.length
  const prevSmaller: number[] = new Array(n)
  const nextSmaller: number[] = new Array(n)
  const stack: number[] = []

  for (let i = 0; i < n; i++) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) {
      stack.pop()
    }
    prevSmaller[i] = stack.length ? stack[stack.length - 1] : -1
    stack.push(i)
  }

  stack.length = 0

  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && arr[stack[stack.length - 1]] > arr[i]) {
      stack.pop()
    }
    nextSmaller[i] = stack.length ? stack[stack.length - 1] : n
    stack.push(i)
  }

  let total = 0

  for (let i = 0; i < n; i++) {
    const left = i - prevSmaller[i]
    const right = nextSmaller[i] - i
    total = (total + arr[i] * left * right) % MOD
  }

  return total
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int SumSubarrayMins(int[] arr) {
  const int MOD = 1000000007;
  int n = arr.Length;
  int[] prevSmaller = new int[n];
  int[] nextSmaller = new int[n];
  var stack = new Stack<int>();

  for (int i = 0; i < n; i++) {
    while (stack.Count > 0 && arr[stack.Peek()] >= arr[i]) {
      stack.Pop();
    }
    prevSmaller[i] = stack.Count > 0 ? stack.Peek() : -1;
    stack.Push(i);
  }

  stack.Clear();

  for (int i = n - 1; i >= 0; i--) {
    while (stack.Count > 0 && arr[stack.Peek()] > arr[i]) {
      stack.Pop();
    }
    nextSmaller[i] = stack.Count > 0 ? stack.Peek() : n;
    stack.Push(i);
  }

  long total = 0;

  for (int i = 0; i < n; i++) {
    long left = i - prevSmaller[i];
    long right = nextSmaller[i] - i;
    total = (total + (long)arr[i] * left * right) % MOD;
  }

  return (int)total;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def sum_subarray_mins(arr):
    MOD = 1000000007
    n = len(arr)
    prev_smaller = [0] * n
    next_smaller = [0] * n
    stack = []

    for i in range(n):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        prev_smaller[i] = stack[-1] if stack else -1
        stack.append(i)

    stack.clear()

    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        next_smaller[i] = stack[-1] if stack else n
        stack.append(i)

    total = 0

    for i in range(n):
        left = i - prev_smaller[i]
        right = next_smaller[i] - i
        total = (total + arr[i] * left * right) % MOD

    return total`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Flip the question: sum each element\u2019s value times the number of subarrays where it is the minimum.',
          explanation:
            'Instead of enumerating all O(n²) subarrays, we flip the question: for each element arr[i], how many subarrays have arr[i] as their minimum?\n\nFor arr[i] to be the minimum of a subarray, the subarray must start after the previous smaller element and end before the next smaller-or-equal element. The tie-breaking (strictly smaller on the left, smaller-or-equal on the right) ensures each subarray is counted exactly once.\n\nIf prevSmaller[i] is the index of the previous element strictly smaller than arr[i] (or -1 if none), and nextSmaller[i] is the index of the next element smaller than or equal to arr[i] (or n if none), then:\n- Left choices: i - prevSmaller[i] (any start from prevSmaller[i]+1 to i)\n- Right choices: nextSmaller[i] - i (any end from i to nextSmaller[i]-1)\n- Total subarrays where arr[i] is the minimum: left * right\n\nEach element contributes arr[i] * left * right to the sum. We compute both boundaries in O(n) using monotonic stacks.\n\nExample: arr = [3, 1, 2, 4].\n- arr[0]=3: prev=-1, next=1. left=1, right=1. Contribution: 3*1*1=3.\n- arr[1]=1: prev=-1, next=4. left=2, right=3. Contribution: 1*2*3=6.\n- arr[2]=2: prev=1, next=4. left=1, right=2. Contribution: 2*1*2=4.\n- arr[3]=4: prev=2, next=4. left=1, right=1. Contribution: 4*1*1=4.\n- Total: 3+6+4+4=17. ✓',
          tests: [
            {
              label: 'arr = [3,1,2,4]',
              run: 'return sumSubarrayMins([3,1,2,4])',
              expected: 17,
            },
            {
              label: 'arr = [11,81,94,43,3]',
              run: 'return sumSubarrayMins([11,81,94,43,3])',
              expected: 444,
            },
            {
              label: 'duplicates arr = [1,1]',
              run: 'return sumSubarrayMins([1,1])',
              expected: 3,
            },
          ],
        },
        {
          id: 70,
          title: 'Sum of Subarray Ranges',
          slug: 'sum-of-subarray-ranges',
          difficulty: 'Core',
          summary:
            'For every subarray, take the difference between its maximum and minimum. Return the sum of those ranges over all subarrays.',
          examples: [
            { input: 'nums = [1,2,3]', output: '4' },
            { input: 'nums = [1,3,3]', output: '4' },
          ],
          approach:
            'A range is a maximum minus a minimum, and both parts can be summed independently. Compute the total contribution of every element as a subarray maximum, then subtract its total contribution as a subarray minimum. The same nearest-greater and nearest-smaller boundary trick counts how many subarrays each element wins. Subtracting the two totals avoids enumerating subarrays at all.',
          code: `function sumOfSubarrayRanges(nums) {
  const n = nums.length

  function boundarySum(values, findMin) {
    const prev = new Array(n)
    const next = new Array(n)
    const stack = []

    for (let i = 0; i < n; i++) {
      while (
        stack.length &&
        (findMin
          ? values[stack[stack.length - 1]] >= values[i]
          : values[stack[stack.length - 1]] <= values[i])
      ) {
        stack.pop()
      }

      prev[i] = stack.length ? stack[stack.length - 1] : -1
      stack.push(i)
    }

    stack.length = 0

    for (let i = n - 1; i >= 0; i--) {
      while (
        stack.length &&
        (findMin
          ? values[stack[stack.length - 1]] > values[i]
          : values[stack[stack.length - 1]] < values[i])
      ) {
        stack.pop()
      }

      next[i] = stack.length ? stack[stack.length - 1] : n
      stack.push(i)
    }

    let total = 0

    for (let i = 0; i < n; i++) {
      total += values[i] * (i - prev[i]) * (next[i] - i)
    }

    return total
  }

  return boundarySum(nums, false) - boundarySum(nums, true)
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function sumOfSubarrayRanges(nums: number[]): number {
  const n = nums.length

  function boundarySum(values: number[], findMin: boolean): number {
    const prev: number[] = new Array(n)
    const next: number[] = new Array(n)
    const stack: number[] = []

    for (let i = 0; i < n; i++) {
      while (
        stack.length &&
        (findMin
          ? values[stack[stack.length - 1]] >= values[i]
          : values[stack[stack.length - 1]] <= values[i])
      ) {
        stack.pop()
      }

      prev[i] = stack.length ? stack[stack.length - 1] : -1
      stack.push(i)
    }

    stack.length = 0

    for (let i = n - 1; i >= 0; i--) {
      while (
        stack.length &&
        (findMin
          ? values[stack[stack.length - 1]] > values[i]
          : values[stack[stack.length - 1]] < values[i])
      ) {
        stack.pop()
      }

      next[i] = stack.length ? stack[stack.length - 1] : n
      stack.push(i)
    }

    let total = 0

    for (let i = 0; i < n; i++) {
      total += values[i] * (i - prev[i]) * (next[i] - i)
    }

    return total
  }

  return boundarySum(nums, false) - boundarySum(nums, true)
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public long SumSubarrayRanges(int[] nums) {
  int n = nums.Length;

  long BoundarySum(int[] values, bool findMin) {
    int[] prev = new int[n];
    int[] next = new int[n];
    var stack = new Stack<int>();

    for (int i = 0; i < n; i++) {
      while (stack.Count > 0) {
        bool cond = findMin ? values[stack.Peek()] >= values[i] : values[stack.Peek()] <= values[i];
        if (!cond) break;
        stack.Pop();
      }
      prev[i] = stack.Count > 0 ? stack.Peek() : -1;
      stack.Push(i);
    }

    stack.Clear();

    for (int i = n - 1; i >= 0; i--) {
      while (stack.Count > 0) {
        bool cond = findMin ? values[stack.Peek()] > values[i] : values[stack.Peek()] < values[i];
        if (!cond) break;
        stack.Pop();
      }
      next[i] = stack.Count > 0 ? stack.Peek() : n;
      stack.Push(i);
    }

    long total = 0;
    for (int i = 0; i < n; i++) {
      total += (long)values[i] * (i - prev[i]) * (next[i] - i);
    }

    return total;
  }

  return BoundarySum(nums, false) - BoundarySum(nums, true);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def sum_subarray_ranges(nums):
    n = len(nums)

    def boundary_sum(values, find_min):
        prev = [0] * n
        next_arr = [0] * n
        stack = []

        for i in range(n):
            while stack:
                if find_min:
                    cond = values[stack[-1]] >= values[i]
                else:
                    cond = values[stack[-1]] <= values[i]
                if not cond:
                    break
                stack.pop()
            prev[i] = stack[-1] if stack else -1
            stack.append(i)

        stack.clear()

        for i in range(n - 1, -1, -1):
            while stack:
                if find_min:
                    cond = values[stack[-1]] > values[i]
                else:
                    cond = values[stack[-1]] < values[i]
                if not cond:
                    break
                stack.pop()
            next_arr[i] = stack[-1] if stack else n
            stack.append(i)

        total = 0
        for i in range(n):
            total += values[i] * (i - prev[i]) * (next_arr[i] - i)

        return total

    return boundary_sum(nums, False) - boundary_sum(nums, True)`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Sum of ranges is sum of maximums minus sum of minimums — solve both with boundaries.',
          explanation:
            'The sum of ranges over all subarrays equals (sum of all subarray maximums) minus (sum of all subarray minimums). We can compute each part independently using the same boundary technique.\n\nFor the sum of maximums, for each element we count how many subarrays have it as the maximum. This is determined by the nearest greater element on the left and right — the element is the maximum for any subarray that starts after the left greater element and ends before the right greater element.\n\nFor the sum of minimums, we use the nearest smaller element on each side.\n\nThe key insight is that we compute both sums using monotonic stacks in O(n) each, then subtract. We avoid enumerating all O(n²) subarrays.\n\nTie-breaking matters: for maximums, we use strictly greater on one side and greater-or-equal on the other to avoid double-counting. For minimums, the reverse.\n\nExample: nums = [1, 2, 3].\n- Subarrays: [1] range=0, [2] range=0, [3] range=0, [1,2] range=1, [2,3] range=1, [1,2,3] range=2.\n- Sum of ranges: 0+0+0+1+1+2=4. ✓',
          tests: [
            {
              label: 'nums = [1,2,3]',
              run: 'return sumOfSubarrayRanges([1,2,3])',
              expected: 4,
            },
            {
              label: 'nums = [1,3,3]',
              run: 'return sumOfSubarrayRanges([1,3,3])',
              expected: 4,
            },
            {
              label: 'single element has range zero',
              run: 'return sumOfSubarrayRanges([7])',
              expected: 0,
            },
          ],
        },
        {
          id: 71,
          title: 'Remove K Digits',
          slug: 'remove-k-digits',
          difficulty: 'Core',
          summary:
            'Remove exactly k digits from a numeric string so the remaining number is as small as possible. Return it as a string without leading zeros.',
          examples: [
            { input: 'num = "1432219", k = 3', output: '"1219"' },
            { input: 'num = "10200", k = 1', output: '"200"' },
          ],
          approach:
            'A larger digit in a more significant position always hurts, so build the answer as a monotonic increasing stack. Whenever the incoming digit is smaller than the top and removals remain, pop the top — that is the greedy improvement. If removals are left after the scan, drop digits from the end because the number is already increasing. Finally strip leading zeros, and return "0" when nothing remains.',
          code: `function removeKdigits(num, k) {
  const stack = []

  for (const digit of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > digit) {
      stack.pop()
      k--
    }
    stack.push(digit)
  }

  while (k > 0) {
    stack.pop()
    k--
  }

  let start = 0
  while (start < stack.length && stack[start] === '0') start++

  const result = stack.slice(start).join('')
  return result === '' ? '0' : result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function removeKdigits(num: string, k: number): string {
  const stack: string[] = []

  for (const digit of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > digit) {
      stack.pop()
      k--
    }
    stack.push(digit)
  }

  while (k > 0) {
    stack.pop()
    k--
  }

  let start = 0
  while (start < stack.length && stack[start] === '0') start++

  const result = stack.slice(start).join('')
  return result === '' ? '0' : result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public string RemoveKdigits(string num, int k) {
  var stack = new Stack<char>();

  foreach (char digit in num) {
    while (k > 0 && stack.Count > 0 && stack.Peek() > digit) {
      stack.Pop();
      k--;
    }
    stack.Push(digit);
  }

  while (k > 0) {
    stack.Pop();
    k--;
  }

  var result = new string(stack.Reverse().ToArray()).TrimStart('0');
  return result === "" ? "0" : result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def remove_k_digits(num, k):
    stack = []

    for digit in num:
        while k > 0 and stack and stack[-1] > digit:
            stack.pop()
            k -= 1
        stack.append(digit)

    while k > 0:
        stack.pop()
        k -= 1

    result = ''.join(stack).lstrip('0')
    return result if result else '0'`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Drop a bigger earlier digit whenever a smaller one arrives — smaller digits belong in front.',
          explanation:
            'We want to remove k digits to make the remaining number as small as possible. The key insight is that a larger digit in a more significant (left) position hurts more than a larger digit in a less significant position. So we should remove larger digits that appear before smaller digits.\n\nWe build the answer using a monotonic increasing stack. For each digit:\n- While we still have removals (k > 0) and the stack is not empty and the top of the stack is larger than the current digit, pop the stack (remove that larger digit) and decrement k.\n- Push the current digit.\n\nAfter processing all digits, if we still have removals left (k > 0), it means the digits are in non-decreasing order, so we remove from the end.\n\nFinally, strip leading zeros and handle the empty case.\n\nEach digit is pushed once and popped at most once, so O(n) time. The stack holds at most n digits, so O(n) space.\n\nExample: num = "1432219", k = 3.\n- Process 1: stack=[1]\n- Process 4: stack=[1,4]\n- Process 3: 3 < 4, pop 4, k=2. stack=[1]. Push 3: stack=[1,3]\n- Process 2: 2 < 3, pop 3, k=1. stack=[1]. Push 2: stack=[1,2]\n- Process 2: stack=[1,2,2]\n- Process 1: 1 < 2, pop 2, k=0. stack=[1,2]. Push 1: stack=[1,2,1]\n- Process 9: stack=[1,2,1,9]\n- No more removals. Strip leading zeros: "1219". ✓',
          tests: [
            {
              label: 'num = "1432219", k = 3',
              run: 'return removeKdigits("1432219", 3)',
              expected: '1219',
            },
            {
              label: 'num = "10200", k = 1',
              run: 'return removeKdigits("10200", 1)',
              expected: '200',
            },
            {
              label: 'removing every digit returns "0"',
              run: 'return removeKdigits("10", 2)',
              expected: '0',
            },
          ],
        },
        {
          id: 72,
          title: 'Sliding Window Maximum',
          slug: 'sliding-window-maximum',
          difficulty: 'Pro',
          summary:
            'A window of size k slides across the array one step at a time. Return the maximum value inside the window at every position.',
          examples: [
            { input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]' },
            { input: 'nums = [1], k = 1', output: '[1]' },
          ],
          approach:
            'Store indices in a deque whose values are decreasing from front to back. The front is therefore always the current window maximum. Before adding a new index, drop the front if it slid out of the window and pop the back while its value is no larger than the incoming one. Those popped values can never be the maximum again because the new value is both bigger and newer.',
          code: `function maxSlidingWindow(nums, k) {
  const deque = []
  const result = []

  for (let i = 0; i < nums.length; i++) {
    while (deque.length && deque[0] <= i - k) {
      deque.shift()
    }

    while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop()
    }

    deque.push(i)

    if (i >= k - 1) result.push(nums[deque[0]])
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maxSlidingWindow(nums: number[], k: number): number[] {
  const deque: number[] = []
  const result: number[] = []

  for (let i = 0; i < nums.length; i++) {
    while (deque.length && deque[0] <= i - k) {
      deque.shift()
    }

    while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop()
    }

    deque.push(i)

    if (i >= k - 1) result.push(nums[deque[0]])
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] MaxSlidingWindow(int[] nums, int k) {
  var deque = new System.Collections.Generic.LinkedList<int>();
  var result = new List<int>();

  for (int i = 0; i < nums.Length; i++) {
    while (deque.Count > 0 && deque.First.Value <= i - k) {
      deque.RemoveFirst();
    }

    while (deque.Count > 0 && nums[deque.Last.Value] <= nums[i]) {
      deque.RemoveLast();
    }

    deque.AddLast(i);

    if (i >= k - 1) result.Add(nums[deque.First.Value]);
  }

  return result.ToArray();
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `from collections import deque

def max_sliding_window(nums, k):
    dq = deque()
    result = []

    for i in range(len(nums)):
        while dq and dq[0] <= i - k:
            dq.popleft()

        while dq and nums[dq[-1]] <= nums[i]:
            dq.pop()

        dq.append(i)

        if i >= k - 1:
            result.append(nums[dq[0]])

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(k)',
          takeaway: 'Keep only indices that can still win — a decreasing deque exposes the maximum at its front.',
          explanation:
            'A naive approach would scan each window of size k, giving O(n*k) time. A monotonic deque reduces this to O(n).\n\nThe deque stores indices of elements that are candidates for being the window maximum. The values at those indices are in decreasing order from front to back. The front always holds the index of the maximum element in the current window.\n\nFor each new element at index i:\n1. Remove indices from the front that have slid out of the window (index <= i - k).\n2. Remove indices from the back whose values are less than or equal to nums[i]. Those values can never be the maximum again because nums[i] is both larger and will stay in the window longer.\n3. Add i to the deque.\n4. If we have processed at least k elements, the front of the deque is the maximum for the current window.\n\nEach index is added once and removed at most once, so O(n) time. The deque holds at most k indices, so O(k) space.\n\nExample: nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3.\n- i=0 (1): dq=[0]\n- i=1 (3): 3 > 1, pop 0. dq=[1]\n- i=2 (-1): -1 < 3, dq=[1, 2]. i>=2, result=[3]\n- i=3 (-3): -3 < -1, dq=[1, 2, 3]. Remove front (1 <= 3-3=0 is false). result=[3, 3]\n- i=4 (5): 5 > -3, pop 3. 5 > -1, pop 2. 5 > 3, pop 1. dq=[4]. result=[3, 3, 5]\n- ...continues...',
          tests: [
            {
              label: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
              run: 'return maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3)',
              expected: [3, 3, 5, 5, 6, 7],
            },
            {
              label: 'nums = [1], k = 1',
              run: 'return maxSlidingWindow([1], 1)',
              expected: [1],
            },
            {
              label: 'nums = [7,2,4], k = 2',
              run: 'return maxSlidingWindow([7,2,4], 2)',
              expected: [7, 4],
            },
          ],
        },
        {
          id: 73,
          title: 'Largest rectangle in a histogram',
          slug: 'largest-rectangle-in-a-histogram',
          difficulty: 'Pro',
          summary:
            'Each bar has width 1 and the given height. Find the area of the largest rectangle that fits entirely inside the histogram.',
          examples: [
            { input: 'heights = [2,1,5,6,2,3]', output: '10' },
            { input: 'heights = [2,4]', output: '4' },
          ],
          approach:
            'For each bar, the best rectangle using it as the shortest bar extends until the first lower bar on either side. Maintain a stack of indices with increasing heights. When a lower bar appears, pop each taller bar and compute its width from the new stack top to the current index. Appending a sentinel height of 0 flushes every remaining bar at the end.',
          code: `function largestRectangleArea(heights) {
  const stack = []
  const bars = [...heights, 0]
  let best = 0

  for (let i = 0; i < bars.length; i++) {
    while (stack.length && bars[stack[stack.length - 1]] > bars[i]) {
      const height = bars[stack.pop()]
      const left = stack.length ? stack[stack.length - 1] : -1
      best = Math.max(best, height * (i - left - 1))
    }
    stack.push(i)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function largestRectangleArea(heights: number[]): number {
  const stack: number[] = []
  const bars: number[] = [...heights, 0]
  let best = 0

  for (let i = 0; i < bars.length; i++) {
    while (stack.length && bars[stack[stack.length - 1]] > bars[i]) {
      const height = bars[stack.pop()]!
      const left = stack.length ? stack[stack.length - 1] : -1
      best = Math.max(best, height * (i - left - 1))
    }
    stack.push(i)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LargestRectangleArea(int[] heights) {
  var stack = new Stack<int>();
  var bars = new int[heights.Length + 1];
  Array.Copy(heights, bars, heights.Length);
  int best = 0;

  for (int i = 0; i < bars.Length; i++) {
    while (stack.Count > 0 && bars[stack.Peek()] > bars[i]) {
      int height = bars[stack.Pop()];
      int left = stack.Count > 0 ? stack.Peek() : -1;
      best = Math.Max(best, height * (i - left - 1));
    }
    stack.Push(i);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def largest_rectangle_area(heights):
    stack = []
    bars = heights + [0]
    best = 0

    for i in range(len(bars)):
        while stack and bars[stack[-1]] > bars[i]:
            height = bars[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, height * (i - left - 1))
        stack.append(i)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'A taller bar dies at the first shorter bar — pop it then and lock in its widest rectangle.',
          explanation:
            'For each bar, the largest rectangle that uses that bar as the shortest bar extends from the first lower bar on the left to the first lower bar on the right. The width is (right_boundary - left_boundary - 1) and the area is height * width.\n\nWe use a stack of indices with increasing heights. When we encounter a bar that is shorter than the bar at the top of the stack, the top bar\u2019s right boundary has been found (the current index). We pop it and compute its rectangle width using the new stack top as the left boundary.\n\nAppending a sentinel height of 0 at the end ensures all remaining bars are popped and processed.\n\nExample: heights = [2, 1, 5, 6, 2, 3].\n- Append 0: bars = [2, 1, 5, 6, 2, 3, 0]\n- i=0 (2): stack=[0]\n- i=1 (1): 1 < 2, pop 0. height=2, left=-1, width=1-(-1)-1=1, area=2. stack=[1]\n- i=2 (5): stack=[1, 2]\n- i=3 (6): stack=[1, 2, 3]\n- i=4 (2): 2 < 6, pop 3. height=6, left=2, width=4-2-1=1, area=6. 2 < 5, pop 2. height=5, left=1, width=4-1-1=2, area=10. stack=[1, 4]\n- i=5 (3): stack=[1, 4, 5]\n- i=6 (0): 0 < 3, pop 5. height=3, left=4, width=6-4-1=1, area=3. 0 < 2, pop 4. height=2, left=1, width=6-1-1=4, area=8. 0 < 1, pop 1. height=1, left=-1, width=6-(-1)-1=6, area=6.\n- Best: 10. ✓',
          tests: [
            {
              label: 'heights = [2,1,5,6,2,3]',
              run: 'return largestRectangleArea([2,1,5,6,2,3])',
              expected: 10,
            },
            {
              label: 'heights = [2,4]',
              run: 'return largestRectangleArea([2,4])',
              expected: 4,
            },
            {
              label: 'empty histogram',
              run: 'return largestRectangleArea([])',
              expected: 0,
            },
          ],
        },
        {
          id: 74,
          title: 'Maximum Rectangles',
          slug: 'maximum-rectangles',
          difficulty: 'Pro',
          summary:
            'A binary matrix contains only 0s and 1s, given here as "0" and "1" strings. Find the area of the largest rectangle made entirely of 1s.',
          examples: [
            {
              input:
                'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
              output: '6',
            },
            { input: 'matrix = [["0"]]', output: '0' },
          ],
          approach:
            'Treat each row as the base of a histogram. A cell holding 1 adds one to the height of the column above it; a 0 resets that column\u2019s height to zero. After updating the heights, run the largest-rectangle-in-histogram algorithm on them. Taking the best result over all rows covers every possible rectangle because each rectangle has some bottom row.',
          code: `function maximalRectangle(matrix) {
  if (matrix.length === 0) return 0

  function largestRectangleArea(heights) {
    const stack = []
    const bars = [...heights, 0]
    let best = 0

    for (let i = 0; i < bars.length; i++) {
      while (stack.length && bars[stack[stack.length - 1]] > bars[i]) {
        const height = bars[stack.pop()]
        const left = stack.length ? stack[stack.length - 1] : -1
        best = Math.max(best, height * (i - left - 1))
      }
      stack.push(i)
    }

    return best
  }

  const cols = matrix[0].length
  const heights = new Array(cols).fill(0)
  let best = 0

  for (const row of matrix) {
    for (let j = 0; j < cols; j++) {
      const filled = row[j] === '1' || row[j] === 1
      heights[j] = filled ? heights[j] + 1 : 0
    }
    best = Math.max(best, largestRectangleArea(heights))
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maximalRectangle(matrix: string[][]): number {
  if (matrix.length === 0) return 0

  function largestRectangleArea(heights: number[]): number {
    const stack: number[] = []
    const bars: number[] = [...heights, 0]
    let best = 0

    for (let i = 0; i < bars.length; i++) {
      while (stack.length && bars[stack[stack.length - 1]] > bars[i]) {
        const height = bars[stack.pop()]!
        const left = stack.length ? stack[stack.length - 1] : -1
        best = Math.max(best, height * (i - left - 1))
      }
      stack.push(i)
    }

    return best
  }

  const cols = matrix[0].length
  const heights: number[] = new Array(cols).fill(0)
  let best = 0

  for (const row of matrix) {
    for (let j = 0; j < cols; j++) {
      const filled = row[j] === '1' || row[j] === 1
      heights[j] = filled ? heights[j] + 1 : 0
    }
    best = Math.max(best, largestRectangleArea(heights))
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MaximalRectangle(char[][] matrix) {
  if (matrix.Length == 0) return 0;

  int LargestRectangleArea(int[] heights) {
    var stack = new Stack<int>();
    var bars = new int[heights.Length + 1];
    Array.Copy(heights, bars, heights.Length);
    int best = 0;

    for (int i = 0; i < bars.Length; i++) {
      while (stack.Count > 0 && bars[stack.Peek()] > bars[i]) {
        int height = bars[stack.Pop()];
        int left = stack.Count > 0 ? stack.Peek() : -1;
        best = Math.Max(best, height * (i - left - 1));
      }
      stack.Push(i);
    }

    return best;
  }

  int cols = matrix[0].Length;
  int[] heights = new int[cols];
  int best = 0;

  for (int i = 0; i < matrix.Length; i++) {
    for (int j = 0; j < cols; j++) {
      bool filled = matrix[i][j] == '1';
      heights[j] = filled ? heights[j] + 1 : 0;
    }
    best = Math.Max(best, LargestRectangleArea(heights));
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def maximal_rectangle(matrix):
    if not matrix:
        return 0

    def largest_rectangle_area(heights):
        stack = []
        bars = heights + [0]
        best = 0

        for i in range(len(bars)):
            while stack and bars[stack[-1]] > bars[i]:
                height = bars[stack.pop()]
                left = stack[-1] if stack else -1
                best = max(best, height * (i - left - 1))
            stack.append(i)

        return best

    cols = len(matrix[0])
    heights = [0] * cols
    best = 0

    for row in matrix:
        for j in range(cols):
            filled = row[j] == '1'
            heights[j] = heights[j] + 1 if filled else 0
        best = max(best, largest_rectangle_area(heights))

    return best`,
              runnable: false,
            },
          ],
          time: 'O(rows * cols)',
          space: 'O(cols)',
          takeaway: 'Compress every row into histogram heights, then reuse the histogram solution.',
          explanation:
            'The key insight is that each row of the binary matrix can be treated as the base of a histogram. For each column, the height is the number of consecutive 1s ending at that row (including the current row). If the current cell is 0, the height resets to 0.\n\nAfter computing the heights for a row, we apply the largest-rectangle-in-histogram algorithm to find the best rectangle that has its bottom edge on that row. Taking the maximum over all rows gives the overall answer, because every rectangle has some bottom row.\n\nThe heights array is updated row by row in O(cols) time, and the histogram algorithm runs in O(cols) time per row. Total O(rows * cols) time, O(cols) space.\n\nExample: matrix = [["1","0","1","0","0"], ["1","0","1","1","1"], ["1","1","1","1","1"], ["1","0","0","1","0"]].\n- Row 0: heights=[1,0,1,0,0], best=1\n- Row 1: heights=[2,0,2,1,1], best=3\n- Row 2: heights=[3,1,3,2,2], best=6\n- Row 3: heights=[4,0,0,3,0], best=6\n- Answer: 6. ✓',
          tests: [
            {
              label: '4 x 5 example matrix',
              run: 'return maximalRectangle([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]])',
              expected: 6,
            },
            {
              label: 'matrix = [["0"]]',
              run: 'return maximalRectangle([["0"]])',
              expected: 0,
            },
            {
              label: 'single filled cell',
              run: 'return maximalRectangle([["1"]])',
              expected: 1,
            },
          ],
        },
      ],
    },
    {
      name: 'Data Structure Design',
      problems: [
        {
          id: 75,

            patternId: 'data-structure-design',
          title: 'Implement Min Stack',
          slug: 'implement-min-stack',
          difficulty: 'Core',
          summary:
            'Design a stack that supports push, pop, top and getMin, all in O(1) time. getMin returns the smallest value currently in the stack.',
          examples: [
            {
              input: '["push(-2)","push(0)","push(-3)","getMin()"]',
              output: '-3',
            },
            {
              input: '["pop()","top()","getMin()"]',
              output: '0, -2',
            },
          ],
          approach:
            'Keep a second stack that stores the minimum of everything up to the matching depth. On push, the new minimum is either the pushed value or the previous minimum, whichever is smaller. On pop, remove the top of both stacks so the minimum stack always stays in sync. getMin is then just a peek at the top of the second stack.',
          code: `class MinStack {
  constructor() {
    this.stack = []
    this.minStack = []
  }

  push(value) {
    this.stack.push(value)

    const minimum = this.minStack.length
      ? Math.min(value, this.minStack[this.minStack.length - 1])
      : value

    this.minStack.push(minimum)
  }

  pop() {
    this.minStack.pop()
    return this.stack.pop()
  }

  top() {
    return this.stack[this.stack.length - 1]
  }

  getMin() {
    return this.minStack[this.minStack.length - 1]
  }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class MinStack {
  private stack: number[]
  private minStack: number[]

  constructor() {
    this.stack = []
    this.minStack = []
  }

  push(value: number): void {
    this.stack.push(value)
    const minimum = this.minStack.length
      ? Math.min(value, this.minStack[this.minStack.length - 1])
      : value
    this.minStack.push(minimum)
  }

  pop(): void {
    this.minStack.pop()
    this.stack.pop()
  }

  top(): number {
    return this.stack[this.stack.length - 1]
  }

  getMin(): number {
    return this.minStack[this.minStack.length - 1]
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class MinStack {
  private readonly Stack<int> _stack = new();
  private readonly Stack<int> _minStack = new();

  public void Push(int val) {
    _stack.Push(val);
    _minStack.Push(_minStack.Count > 0 ? Math.Min(val, _minStack.Peek()) : val);
  }

  public void Pop() {
    _minStack.Pop();
    _stack.Pop();
  }

  public int Top() => _stack.Peek();

  public int GetMin() => _minStack.Peek();
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        minimum = min(val, self.min_stack[-1]) if self.min_stack else val
        self.min_stack.append(minimum)

    def pop(self) -> None:
        self.min_stack.pop()
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`,
              runnable: false,
            },
          ],
          time: 'O(1) per operation',
          space: 'O(n)',
          takeaway: 'Store the running minimum alongside every push so history is never lost on pop.',
          explanation:
            'A regular stack supports push, pop, and top in O(1), but getMin requires scanning all elements, which is O(n). To get getMin in O(1), we maintain a second stack that tracks the running minimum.\n\nOn push(x), we push x onto the main stack. For the min stack, we push min(x, current_min) where current_min is the top of the min stack (or x if the min stack is empty). This way, the top of the min stack always holds the minimum of all elements currently in the main stack.\n\nOn pop, we pop from both stacks, keeping them synchronized.\n\ngMin simply returns the top of the min stack.\n\nAll operations are O(1) time. The extra space is O(n) for the min stack.\n\nExample: push(-2), push(0), push(-3), getMin, pop, top, getMin.\n- push(-2): stack=[-2], min_stack=[-2]\n- push(0): stack=[-2,0], min_stack=[-2,-2] (min(0,-2)=-2)\n- push(-3): stack=[-2,0,-3], min_stack=[-2,-2,-3] (min(-3,-2)=-3)\n- getMin: returns -3 (top of min_stack)\n- pop: stack=[-2,0], min_stack=[-2,-2]\n- top: returns 0 (top of stack)\n- getMin: returns -2 (top of min_stack) ✓',
          tests: [
            {
              label: 'push(-2), push(0), push(-3), getMin, pop, top, getMin',
              run: 'const s = new MinStack(); const out = []; s.push(-2); s.push(0); s.push(-3); out.push(s.getMin()); s.pop(); out.push(s.top()); out.push(s.getMin()); return out',
              expected: [-3, 0, -2],
            },
            {
              label: 'duplicate minimums',
              run: 'const s = new MinStack(); const out = []; s.push(2); s.push(2); s.push(1); out.push(s.getMin()); s.pop(); out.push(s.getMin()); out.push(s.top()); return out',
              expected: [1, 2, 2],
            },
            {
              label: 'single value',
              run: 'const s = new MinStack(); s.push(42); return [s.top(), s.getMin()]',
              expected: [42, 42],
            },
          ],
        },
        {
          id: 76,

            patternId: 'data-structure-design',
          title: 'Asteroid Collision',
          slug: 'asteroid-collision',
          difficulty: 'Core',
          summary:
            'Each number is an asteroid: positive moves right and negative moves left. When two meet the smaller explodes, equal sizes destroy both, and same-direction asteroids never meet — return the final state.',
          examples: [
            { input: 'asteroids = [5,10,-5]', output: '[5,10]' },
            { input: 'asteroids = [10,2,-5]', output: '[10]' },
          ],
          approach:
            'Process asteroids left to right and keep the survivors on a stack. A collision only happens when the incoming asteroid moves left and the stack top moves right. The smaller one dies, an equal pair removes both, and a surviving left mover keeps colliding with the new top. Asteroids moving right are simply pushed because nothing to their left can hit them yet.',
          code: `function asteroidCollision(asteroids) {
  const stack = []

  for (const asteroid of asteroids) {
    let alive = true

    while (alive && asteroid < 0 && stack.length && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1]

      if (top < -asteroid) {
        stack.pop()
      } else if (top === -asteroid) {
        stack.pop()
        alive = false
      } else {
        alive = false
      }
    }

    if (alive) stack.push(asteroid)
  }

  return stack
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function asteroidCollision(asteroids: number[]): number[] {
  const stack: number[] = []

  for (const asteroid of asteroids) {
    let alive = true

    while (alive && asteroid < 0 && stack.length && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1]

      if (top < -asteroid) {
        stack.pop()
      } else if (top === -asteroid) {
        stack.pop()
        alive = false
      } else {
        alive = false
      }
    }

    if (alive) stack.push(asteroid)
  }

  return stack
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] AsteroidCollision(int[] asteroids) {
  var stack = new Stack<int>();

  foreach (int asteroid in asteroids) {
    bool alive = true;

    while (alive && asteroid < 0 && stack.Count > 0 && stack.Peek() > 0) {
      int top = stack.Peek();

      if (top < -asteroid) {
        stack.Pop();
      } else if (top == -asteroid) {
        stack.Pop();
        alive = false;
      } else {
        alive = false;
      }
    }

    if (alive) stack.Push(asteroid);
  }

  return stack.Reverse().ToArray();
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def asteroid_collision(asteroids):
    stack = []

    for asteroid in asteroids:
        alive = True

        while alive and asteroid < 0 and stack and stack[-1] > 0:
            top = stack[-1]

            if top < -asteroid:
                stack.pop()
            elif top == -asteroid:
                stack.pop()
                alive = False
            else:
                alive = False

        if alive:
            stack.append(asteroid)

    return stack`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Only a right-mover on the stack and a left-mover arriving can collide — simulate exactly that.',
          explanation:
            'Asteroids move in a line: positive values move right, negative values move left. A collision only occurs when a right-moving asteroid is to the left of a left-moving asteroid. All other combinations (right-mover followed by right-mover, left-mover followed by left-mover, left-mover followed by right-mover) never collide because they move away from each other or in the same direction.\n\nWe process asteroids left to right, maintaining a stack of survivors. When a new left-moving asteroid arrives, it may collide with right-moving asteroids on the stack:\n- If the incoming asteroid is larger (|incoming| > |top|), the top explodes (pop), and the incoming asteroid continues to potentially collide with the next stack top.\n- If they are equal, both explode (pop top, mark incoming as dead).\n- If the incoming is smaller, it explodes (mark as dead).\n\nAsteroids moving right are simply pushed onto the stack because no asteroid to their left can catch up to hit them.\n\nEach asteroid is pushed once and popped at most once, so O(n) time. The stack holds at most n asteroids, so O(n) space.\n\nExample: asteroids = [5, 10, -5].\n- Push 5: stack=[5]\n- Push 10: stack=[5, 10]\n- Process -5: -5 < 0 and top=10 > 0. 10 < 5 is false. 10 == 5 is false. 10 > 5, so -5 dies. stack=[5, 10].\n- Result: [5, 10]. ✓',
          tests: [
            {
              label: 'asteroids = [5,10,-5]',
              run: 'return asteroidCollision([5,10,-5])',
              expected: [5, 10],
            },
            {
              label: 'asteroids = [10,2,-5]',
              run: 'return asteroidCollision([10,2,-5])',
              expected: [10],
            },
            {
              label: 'equal sizes annihilate',
              run: 'return asteroidCollision([8,-8])',
              expected: [],
            },
            {
              label: 'same-direction asteroids never meet',
              run: 'return asteroidCollision([-2,-1,1,2])',
              expected: [-2, -1, 1, 2],
            },
          ],
        },
        {
          id: 77,

            patternId: 'data-structure-design',
          title: 'Celebrity Problem',
          slug: 'celebrity-problem',
          difficulty: 'Core',
          summary:
            'A celebrity is known by everyone else but knows nobody. Given an n x n matrix where matrix[a][b] is 1 when person a knows person b, return the celebrity\u2019s index or -1.',
          examples: [
            {
              input: 'matrix = [[0,1,1,1],[0,0,1,1],[0,0,0,1],[0,0,0,0]]',
              output: '3',
            },
            { input: 'matrix = [[0,0],[0,0]]', output: '-1' },
          ],
          approach:
            'Eliminate candidates with one pass. If the current candidate knows the next person, the candidate cannot be the celebrity, so switch to that person; otherwise the next person cannot be the celebrity. After the pass only one candidate can survive. Verify it in a second pass by checking it knows nobody and everybody knows it.',
          code: `function findCelebrity(matrix) {
  const n = matrix.length
  let candidate = 0

  for (let i = 1; i < n; i++) {
    if (matrix[candidate][i] === 1) candidate = i
  }

  for (let i = 0; i < n; i++) {
    if (i === candidate) continue

    const candidateKnows = matrix[candidate][i] === 1
    const knownByI = matrix[i][candidate] === 1

    if (candidateKnows || !knownByI) return -1
  }

  return candidate
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findCelebrity(matrix: number[][]): number {
  const n = matrix.length
  let candidate = 0

  for (let i = 1; i < n; i++) {
    if (matrix[candidate][i] === 1) candidate = i
  }

  for (let i = 0; i < n; i++) {
    if (i === candidate) continue

    const candidateKnows = matrix[candidate][i] === 1
    const knownByI = matrix[i][candidate] === 1

    if (candidateKnows || !knownByI) return -1
  }

  return candidate
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindCelebrity(int[][] matrix) {
  int n = matrix.Length;
  int candidate = 0;

  for (int i = 1; i < n; i++) {
    if (matrix[candidate][i] == 1) candidate = i;
  }

  for (int i = 0; i < n; i++) {
    if (i == candidate) continue;

    bool candidateKnows = matrix[candidate][i] == 1;
    bool knownByI = matrix[i][candidate] == 1;

    if (candidateKnows || !knownByI) return -1;
  }

  return candidate;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_celebrity(matrix):
    n = len(matrix)
    candidate = 0

    for i in range(1, n):
        if matrix[candidate][i] == 1:
            candidate = i

    for i in range(n):
        if i == candidate:
            continue

        candidate_knows = matrix[candidate][i] == 1
        known_by_i = matrix[i][candidate] == 1

        if candidate_knows or not known_by_i:
            return -1

    return candidate`,
              runnable: false,
            },
          ],
          time: 'O(n²)',
          space: 'O(1)',
          takeaway: 'Every comparison eliminates one person, so a single pass narrows the field to one candidate.',
          explanation:
            'The celebrity is the one person whom everyone knows but who knows nobody. This gives us an elimination strategy:\n\n1. If person A knows person B, then A cannot be the celebrity (celebrities know nobody). So B becomes the new candidate.\n2. If person A does not know person B, then B cannot be the celebrity (everyone knows the celebrity). So A remains the candidate.\n\nWe iterate through all people, maintaining a single candidate. After n-1 comparisons, only one candidate remains.\n\nThen we verify: the candidate must know nobody (row all zeros except diagonal) and everyone must know the candidate (column all ones except diagonal).\n\nThe elimination pass is O(n), and the verification pass is O(n), so total O(n) time. O(1) extra space.\n\nExample: matrix = [[0,1,1,1],[0,0,1,1],[0,0,0,1],[0,0,0,0]].\n- candidate=0. i=1: matrix[0][1]=1, candidate=1.\n- i=2: matrix[1][2]=1, candidate=2.\n- i=3: matrix[2][3]=1, candidate=3.\n- Verify candidate 3: matrix[3][0]=0, matrix[3][1]=0, matrix[3][2]=0 (knows nobody). matrix[0][3]=1, matrix[1][3]=1, matrix[2][3]=1 (everyone knows 3).\n- Return 3. ✓',
          tests: [
            {
              label: '4 x 4 matrix with celebrity 3',
              run: 'return findCelebrity([[0,1,1,1],[0,0,1,1],[0,0,0,1],[0,0,0,0]])',
              expected: 3,
            },
            {
              label: 'nobody knows anybody',
              run: 'return findCelebrity([[0,0],[0,0]])',
              expected: -1,
            },
            {
              label: 'celebrity 2 in a 3 x 3 matrix',
              run: 'return findCelebrity([[0,1,1],[0,0,1],[0,0,0]])',
              expected: 2,
            },
            {
              label: 'no celebrity exists',
              run: 'return findCelebrity([[0,1],[1,0]])',
              expected: -1,
            },
          ],
        },
        {
          id: 78,

            patternId: 'data-structure-design',
          title: 'LRU Cache',
          slug: 'lru-cache',
          difficulty: 'Pro',
          summary:
            'Design a cache with a fixed capacity that supports get and put in O(1). When full, evict the least recently used key, where both get and put count as use.',
          examples: [
            {
              input: 'capacity = 2; put(1,1); put(2,2); get(1)',
              output: '1',
            },
            {
              input: 'put(3,3); get(2)',
              output: '-1',
            },
          ],
          approach:
            'A JavaScript Map remembers insertion order, which is exactly recency order if every access reinserts the key. On get, delete and re-set the key so it moves to the newest position. On put, update the value the same way, then if the size exceeds capacity remove the first key in the map. That first key is precisely the least recently used one.',
          code: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity
    this.map = new Map()
  }

  get(key) {
    if (!this.map.has(key)) return -1

    const value = this.map.get(key)
    this.map.delete(key)
    this.map.set(key, value)
    return value
  }

  put(key, value) {
    if (this.map.has(key)) this.map.delete(key)

    this.map.set(key, value)

    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value
      this.map.delete(oldest)
    }
  }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class LRUCache {
  private capacity: number
  private map: Map<number, number>

  constructor(capacity: number) {
    this.capacity = capacity
    this.map = new Map()
  }

  get(key: number): number {
    if (!this.map.has(key)) return -1

    const value = this.map.get(key)!
    this.map.delete(key)
    this.map.set(key, value)
    return value
  }

  put(key: number, value: number): void {
    if (this.map.has(key)) this.map.delete(key)

    this.map.set(key, value)

    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value!
      this.map.delete(oldest)
    }
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class LRUCache {
  private readonly int _capacity;
  private readonly LinkedList<int> _keys = new();
  private readonly Dictionary<int, LinkedListNode<int>> _nodes = new();
  private readonly Dictionary<int, int> _values = new();

  public LRUCache(int capacity) {
    _capacity = capacity;
  }

  public int Get(int key) {
    if (!_nodes.ContainsKey(key)) return -1;

    var node = _nodes[key];
    _keys.Remove(node);
    _keys.AddLast(node);
    return _values[key];
  }

  public void Put(int key, int value) {
    if (_nodes.ContainsKey(key)) {
      _keys.Remove(_nodes[key]);
    }

    var node = new LinkedListNode<int>(key);
    _keys.AddLast(node);
    _nodes[key] = node;
    _values[key] = value;

    if (_nodes.Count > _capacity) {
      var oldest = _keys.First;
      _keys.RemoveFirst();
      _nodes.Remove(oldest.Value);
      _values.Remove(oldest.Value);
    }
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            del self.cache[key]
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
              runnable: false,
            },
          ],
          time: 'O(1) per operation',
          space: 'O(capacity)',
          takeaway: 'Reinsert on every access so insertion order doubles as least-recently-used order.',
          explanation:
            'An LRU (Least Recently Used) cache evicts the item that was accessed least recently when the cache is full. Both get and put operations count as \u201cuse,\u201d so the recency order must be updated on every access.\n\nA JavaScript Map remembers insertion order. By deleting and re-setting a key on every access, we move it to the end of the map, making the map order equivalent to recency order.\n\nOn get(key): if the key exists, delete it and re-set it (moving it to the end), then return the value. If not found, return -1.\n\nOn put(key, value): if the key exists, delete it first. Then set the key-value pair. If the map size exceeds capacity, remove the first key (oldest/least recently used) from the map.\n\nBoth operations are O(1) average time. Space is O(capacity).\n\nExample: capacity=2.\n- put(1,1): map={1:1}\n- put(2,2): map={1:1, 2:2}\n- get(1): returns 1, map={2:2, 1:1} (1 moved to end)\n- put(3,3): capacity exceeded, remove 2. map={1:1, 3:3}\n- get(2): returns -1 (2 was evicted)\n- get(3): returns 3 ✓',
          tests: [
            {
              label: 'capacity 2: put, put, get, evict, get',
              run: 'const c = new LRUCache(2); const out = []; c.put(1,1); c.put(2,2); out.push(c.get(1)); c.put(3,3); out.push(c.get(2)); out.push(c.get(3)); return out',
              expected: [1, -1, 3],
            },
            {
              label: 'updating a key refreshes its value',
              run: 'const c = new LRUCache(2); const out = []; c.put(2,1); c.put(2,2); out.push(c.get(2)); c.put(1,1); c.put(4,4); out.push(c.get(2)); out.push(c.get(1)); out.push(c.get(4)); return out',
              expected: [2, -1, 1, 4],
            },
            {
              label: 'capacity 1 evicts the only key',
              run: 'const c = new LRUCache(1); const out = []; c.put(1,1); c.put(2,2); out.push(c.get(1)); out.push(c.get(2)); return out',
              expected: [-1, 2],
            },
          ],
        },
        {
          id: 79,

            patternId: 'data-structure-design',
          title: 'LFU Cache',
          slug: 'lfu-cache',
          difficulty: 'Pro',
          summary:
            'Design a cache that evicts the least frequently used key when full. Break ties by evicting the least recently used among keys with the smallest frequency.',
          examples: [
            {
              input: 'capacity = 2; put(1,1); put(2,2); get(1)',
              output: '1',
            },
            {
              input: 'put(3,3); get(2)',
              output: '-1',
            },
          ],
          approach:
            'Keep a map from key to {value, frequency} and a map from frequency to the set of keys at that frequency. Each set preserves insertion order, so its first key is the least recently used at that frequency. Track minFreq so eviction is a single lookup instead of a scan. On every access, move the key up one frequency bucket and update minFreq when the lowest bucket empties.',
          code: `class LFUCache {
  constructor(capacity) {
    this.capacity = capacity
    this.minFreq = 0
    this.nodes = new Map()
    this.freqs = new Map()
  }

  touch(key) {
    const node = this.nodes.get(key)
    const oldFreq = node.freq

    this.freqs.get(oldFreq).delete(key)

    if (this.freqs.get(oldFreq).size === 0) {
      this.freqs.delete(oldFreq)
      if (this.minFreq === oldFreq) this.minFreq++
    }

    node.freq = oldFreq + 1

    if (!this.freqs.has(node.freq)) this.freqs.set(node.freq, new Set())
    this.freqs.get(node.freq).add(key)
  }

  get(key) {
    if (!this.nodes.has(key)) return -1

    this.touch(key)
    return this.nodes.get(key).value
  }

  put(key, value) {
    if (this.capacity === 0) return

    if (this.nodes.has(key)) {
      this.nodes.get(key).value = value
      this.touch(key)
      return
    }

    if (this.nodes.size === this.capacity) {
      const bucket = this.freqs.get(this.minFreq)
      const evictKey = bucket.values().next().value

      bucket.delete(evictKey)
      if (bucket.size === 0) this.freqs.delete(this.minFreq)
      this.nodes.delete(evictKey)
    }

    this.nodes.set(key, { value, freq: 1 })

    if (!this.freqs.has(1)) this.freqs.set(1, new Set())
    this.freqs.get(1).add(key)
    this.minFreq = 1
  }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `interface LFUNode {
  value: number
  freq: number
}

class LFUCache {
  private capacity: number
  private minFreq: number
  private nodes: Map<number, LFUNode>
  private freqs: Map<number, Set<number>>

  constructor(capacity: number) {
    this.capacity = capacity
    this.minFreq = 0
    this.nodes = new Map()
    this.freqs = new Map()
  }

  private touch(key: number): void {
    const node = this.nodes.get(key)!
    const oldFreq = node.freq

    this.freqs.get(oldFreq)!.delete(key)

    if (this.freqs.get(oldFreq)!.size === 0) {
      this.freqs.delete(oldFreq)
      if (this.minFreq === oldFreq) this.minFreq++
    }

    node.freq = oldFreq + 1

    if (!this.freqs.has(node.freq)) this.freqs.set(node.freq, new Set())
    this.freqs.get(node.freq)!.add(key)
  }

  get(key: number): number {
    if (!this.nodes.has(key)) return -1

    this.touch(key)
    return this.nodes.get(key)!.value
  }

  put(key: number, value: number): void {
    if (this.capacity === 0) return

    if (this.nodes.has(key)) {
      this.nodes.get(key)!.value = value
      this.touch(key)
      return
    }

    if (this.nodes.size === this.capacity) {
      const bucket = this.freqs.get(this.minFreq)!
      const evictKey = bucket.values().next().value!

      bucket.delete(evictKey)
      if (bucket.size === 0) this.freqs.delete(this.minFreq)
      this.nodes.delete(evictKey)
    }

    this.nodes.set(key, { value, freq: 1 })

    if (!this.freqs.has(1)) this.freqs.set(1, new Set())
    this.freqs.get(1)!.add(key)
    this.minFreq = 1
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class LFUCache {
  private readonly int _capacity;
  private int _minFreq;
  private readonly Dictionary<int, (int Value, int Freq)> _nodes = new();
  private readonly Dictionary<int, LinkedList<int>> _freqs = new();

  public LFUCache(int capacity) {
    _capacity = capacity;
    _minFreq = 0;
  }

  public int Get(int key) {
    if (!_nodes.ContainsKey(key)) return -1;

    Touch(key);
    return _nodes[key].Value;
  }

  public void Put(int key, int value) {
    if (_capacity == 0) return;

    if (_nodes.ContainsKey(key)) {
      _nodes[key] = (_nodes[key].Value, value);
      Touch(key);
      return;
    }

    if (_nodes.Count == _capacity) {
      var bucket = _freqs[_minFreq];
      var evictKey = bucket.First.Value;

      bucket.RemoveFirst();
      if (bucket.Count == 0) _freqs.Remove(_minFreq);
      _nodes.Remove(evictKey);
    }

    _nodes[key] = (value, 1);

    if (!_freqs.ContainsKey(1)) _freqs[1] = new LinkedList<int>();
    _freqs[1].AddLast(key);
    _minFreq = 1;
  }

  private void Touch(int key) {
    var node = _nodes[key];
    int oldFreq = node.Freq;

    _freqs[oldFreq].Remove(key);

    if (_freqs[oldFreq].Count == 0) {
      _freqs.Remove(oldFreq);
      if (_minFreq == oldFreq) _minFreq++;
    }

    _nodes[key] = (node.Value, oldFreq + 1);

    if (!_freqs.ContainsKey(oldFreq + 1)) _freqs[oldFreq + 1] = new LinkedList<int>();
    _freqs[oldFreq + 1].AddLast(key);
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `from collections import OrderedDict, defaultdict

class LFUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.min_freq = 0
        self.nodes = {}  # key -> (value, freq)
        self.freqs = defaultdict(OrderedDict)  # freq -> OrderedDict of keys

    def touch(self, key):
        value, freq = self.nodes[key]
        del self.freqs[freq][key]

        if not self.freqs[freq]:
            del self.freqs[freq]
            if self.min_freq == freq:
                self.min_freq += 1

        self.nodes[key] = (value, freq + 1)
        self.freqs[freq + 1][key] = None

    def get(self, key: int) -> int:
        if key not in self.nodes:
            return -1

        self.touch(key)
        return self.nodes[key][0]

    def put(self, key: int, value: int) -> None:
        if self.capacity == 0:
            return

        if key in self.nodes:
            old_value, freq = self.nodes[key]
            self.nodes[key] = (value, freq)
            self.touch(key)
            return

        if len(self.nodes) == self.capacity:
            evict_key, _ = self.freqs[self.min_freq].popitem(last=False)
            del self.nodes[evict_key]
            if not self.freqs[self.min_freq]:
                del self.freqs[self.min_freq]

        self.nodes[key] = (value, 1)
        self.freqs[1][key] = None
        self.min_freq = 1`,
              runnable: false,
            },
          ],
          time: 'O(1) per operation',
          space: 'O(capacity)',
          takeaway: 'Frequency buckets plus a minFreq pointer make LFU eviction a constant-time lookup.',
          explanation:
            'An LFU (Least Frequently Used) cache evicts the item with the lowest access count. When multiple items have the same lowest frequency, the least recently used among them is evicted.\n\nWe maintain two data structures:\n1. nodes: maps each key to its value and frequency.\n2. freqs: maps each frequency to an ordered set (LinkedHashSet/OrderedDict) of keys at that frequency, preserving insertion order within each frequency.\n\nWe also track minFreq, the current minimum frequency among all keys.\n\nOn get(key): if the key exists, we move it to the next frequency bucket (increment its frequency) and return the value.\n\nOn put(key, value): if the key exists, update its value and touch it (increment frequency). If it is a new key and the cache is full, evict the first key in the minFreq bucket (least recently used among least frequently used), then insert the new key with frequency 1.\n\nThe touch operation moves a key from one frequency bucket to the next. If the old bucket becomes empty and it was the minFreq bucket, we increment minFreq.\n\nAll operations are O(1) average time. Space is O(capacity).\n\nExample: capacity=2.\n- put(1,1): nodes={1:(1,1)}, freqs={1:{1}}, minFreq=1\n- put(2,2): nodes={1:(1,1), 2:(2,1)}, freqs={1:{1,2}}, minFreq=1\n- get(1): touch(1), nodes={1:(1,2), 2:(2,1)}, freqs={1:{2}, 2:{1}}, minFreq=1. Returns 1.\n- put(3,3): capacity full. Evict from minFreq=1 bucket: key 2 (first in bucket). nodes={1:(1,2), 3:(3,1)}, freqs={2:{1}, 1:{3}}, minFreq=1.\n- get(2): returns -1 (not in nodes). ✓',
          tests: [
            {
              label: 'capacity 2: evict least frequent key',
              run: 'const c = new LFUCache(2); const out = []; c.put(1,1); c.put(2,2); out.push(c.get(1)); c.put(3,3); out.push(c.get(2)); out.push(c.get(3)); c.put(4,4); out.push(c.get(1)); out.push(c.get(3)); out.push(c.get(4)); return out',
              expected: [1, -1, 3, -1, 3, 4],
            },
            {
              label: 'capacity 1 always evicts the previous key',
              run: 'const c = new LFUCache(1); const out = []; c.put(1,1); c.put(2,2); out.push(c.get(1)); out.push(c.get(2)); c.put(2,3); out.push(c.get(2)); return out',
              expected: [-1, 2, 3],
            },
            {
              label: 'capacity 0 ignores every put',
              run: 'const c = new LFUCache(0); c.put(1,1); return c.get(1)',
              expected: -1,
            },
          ],
        },
      ],
    },
  ],
}

export default stackQueue
