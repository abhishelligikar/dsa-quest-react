import type { StriverModule } from '../../types'

const hashing: StriverModule = {
  id: 'hashing',
  name: 'Hashing',
  emoji: '🗂️',
  blurb: 'Trade memory for speed with maps, sets, prefix sums and XOR tricks.',
  patterns: [
    {
      name: 'Hashing & Prefix Sums',
        description: "A hash map stores key-value pairs for O(1) average lookup. Prefix sums precompute cumulative totals so any range sum can be answered in O(1). Together they turn O(n²) problems into O(n).",
        keyConcepts: ["Hash map / dictionary","O(1) average lookup","Prefix sum array","Complement lookup","Collision handling"],
      problems: [
        {
          id: 13,
          title: 'Two Sum',
          slug: 'two-sum',
          difficulty: 'Basic',
          summary:
            'Given an array of integers and a target, return the indices of two numbers that add up to the target. Each input has exactly one answer, and the same index may not be used twice.',
          examples: [
            { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
            { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
          ],
          approach:
            'Walk the array once and keep a Map from value to index. For each number, compute its complement, target minus the number, and check whether that complement was already seen. If it was, the stored index and the current index form the answer. Storing the value only after the check also stops an element from pairing with itself.',
          code: `function twoSum(nums, target) {
  const seen = new Map()

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    if (seen.has(need)) return [seen.get(need), i]
    seen.set(nums[i], i)
  }

  return []
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>()

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]
    if (seen.has(need)) return [seen.get(need)!, i]
    seen.set(nums[i], i)
  }

  return []
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] TwoSum(int[] nums, int target) {
  var seen = new Dictionary<int, int>();

  for (int i = 0; i < nums.Length; i++) {
    int need = target - nums[i];
    if (seen.ContainsKey(need)) return new int[] { seen[need], i };
    seen[nums[i]] = i;
  }

  return Array.Empty<int>();
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def two_sum(nums, target):
    seen = {}

    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i

    return []`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'The complement lookup turns a nested pair search into a single pass.',
          pitfall: 'Check the map BEFORE inserting the current value — otherwise an element can pair with itself (e.g., target = 6, nums = [3,3] would wrongly return [0,0]).',
          explanation:
            'The brute-force idea — checking every pair of indices — takes O(n²) time. Hashing turns that into a single pass by trading a little memory for speed.\n\nAs you walk through the array, remember every value you have seen so far and the index where you saw it. For each new number, ask: "have I already seen the value that would complete the target sum?" That missing value is `target - current`, the complement. If it is in your map, you found the pair. If not, store the current number and keep going.\n\nChecking and inserting into a Map are both O(1) on average, so the whole pass is O(n) time. The map holds at most n entries, so O(n) space.\n\nThe order matters: check for the complement *before* adding the current number. That way an element can never pair with itself, which matters when the target is exactly twice a single element.\n\nExample walkthrough: `nums = [2, 7, 11, 15]`, target `9`.\n- See `2`: need `7`. Not seen yet. Store `2 -> 0`.\n- See `7`: need `2`. Found at index `0`. Return `[0, 1]`.',
          tests: [
            {
              label: 'nums = [2,7,11,15], target = 9',
              run: 'return twoSum([2,7,11,15], 9)',
              expected: [0, 1],
            },
            {
              label: 'nums = [3,2,4], target = 6',
              run: 'return twoSum([3,2,4], 6)',
              expected: [1, 2],
            },
            {
              label: 'duplicate values: nums = [3,3], target = 6',
              run: 'return twoSum([3,3], 6)',
              expected: [0, 1],
            },
          ],
        },
        {
          id: 14,
          title: 'Longest Consecutive Sequence in an Array',
          slug: 'longest-consecutive-sequence-in-an-array',
          difficulty: 'Core',
          summary:
            'Given an unsorted array of integers, return the length of the longest run of consecutive values. The values in a run do not have to sit next to each other in the array.',
          examples: [
            { input: 'nums = [100,4,200,1,3,2]', output: '4' },
            { input: 'nums = [0,3,7,2,5,8,4,6,0,1]', output: '9' },
          ],
          approach:
            'Put every value into a Set so membership checks cost O(1). Only start counting from a value that has no predecessor, because that is the true beginning of a run. From each start, keep walking upward while the next value exists and record the longest run found. Every value is touched a constant number of times, so the whole scan stays linear.',
          code: `function longestConsecutive(nums) {
  const values = new Set(nums)
  let best = 0

  for (const num of values) {
    if (values.has(num - 1)) continue

    let length = 1
    while (values.has(num + length)) length++
    best = Math.max(best, length)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function longestConsecutive(nums: number[]): number {
  const values = new Set<number>(nums)
  let best = 0

  for (const num of values) {
    if (values.has(num - 1)) continue

    let length = 1
    while (values.has(num + length)) length++
    best = Math.max(best, length)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LongestConsecutive(int[] nums) {
  var values = new HashSet<int>(nums);
  int best = 0;

  foreach (int num in values) {
    if (values.Contains(num - 1)) continue;

    int length = 1;
    while (values.Contains(num + length)) length++;
    best = Math.Max(best, length);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def longest_consecutive(nums):
    values = set(nums)
    best = 0

    for num in values:
        if num - 1 in values:
            continue

        length = 1
        while num + length in values:
            length += 1
        best = max(best, length)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'A run only needs to be counted from the value that has no predecessor.',
          explanation:
            'Sorting the array and scanning for consecutive runs would work but cost O(n log n). A hash set lets you do it in O(n) by avoiding the sort entirely.\n\nPut every number into a set. The key insight is that you only need to start counting from the *beginning* of a run — a number that has no predecessor (`num - 1` is not in the set). If a number does have a predecessor, it is in the middle or end of some run, and counting from it would redo work that starting from the run\u2019s true beginning already covers.\n\nFor each genuine run start, walk upward: check `num + 1`, then `num + 2`, and so on, counting how long the run stretches. Keep track of the longest run seen.\n\nWhy is this linear? Each value is the start of at most one run, and each value is visited at most once as part of an upward walk (when it is a successor). The inner while loop might look nested, but across the whole algorithm every element is examined a constant number of times.\n\nExample: `nums = [100, 4, 200, 1, 3, 2]`.\n- `100`: no predecessor (`99` missing), so start a run. `101` missing — run length `1`.\n- `4`: predecessor `3` exists — skip.\n- `200`: no predecessor — run length `1`.\n- `1`: no predecessor — walk up: `2` yes, `3` yes, `4` yes, `5` missing — run length `4`.\n- Best is `4`.',
          tests: [
            {
              label: 'nums = [100,4,200,1,3,2]',
              run: 'return longestConsecutive([100,4,200,1,3,2])',
              expected: 4,
            },
            {
              label: 'nums = [0,3,7,2,5,8,4,6,0,1]',
              run: 'return longestConsecutive([0,3,7,2,5,8,4,6,0,1])',
              expected: 9,
            },
            {
              label: 'empty array',
              run: 'return longestConsecutive([])',
              expected: 0,
            },
            {
              label: 'duplicates: nums = [1,2,0,1]',
              run: 'return longestConsecutive([1,2,0,1])',
              expected: 3,
            },
          ],
        },
        {
          id: 15,
          title: 'Longest subarray with sum K',
          slug: 'longest-subarray-with-sum-k',
          difficulty: 'Core',
          summary:
            'Given an array of positive integers and a target k, find the length of the longest contiguous subarray whose sum equals k. Return 0 when no such subarray exists.',
          examples: [
            { input: 'nums = [1,2,3,1,1,1,1], k = 3', output: '3' },
            { input: 'nums = [2,3,1,2,4,3], k = 7', output: '3' },
          ],
          approach:
            'Grow a window by adding the value on the right, then shrink it from the left while the sum is greater than k. Because every value is positive, removing elements strictly lowers the sum, so an oversized window can never become valid by growing further. Whenever the sum equals k, record the window length. Each index enters and leaves the window at most once.',
          code: `function longestSubarrayWithSumK(nums, k) {
  let left = 0
  let sum = 0
  let best = 0

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right]

    while (sum > k && left <= right) {
      sum -= nums[left]
      left++
    }

    if (sum === k) best = Math.max(best, right - left + 1)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function longestSubarrayWithSumK(nums: number[], k: number): number {
  let left = 0
  let sum = 0
  let best = 0

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right]

    while (sum > k && left <= right) {
      sum -= nums[left]
      left++
    }

    if (sum === k) best = Math.max(best, right - left + 1)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LongestSubarrayWithSumK(int[] nums, int k) {
  int left = 0;
  int sum = 0;
  int best = 0;

  for (int right = 0; right < nums.Length; right++) {
    sum += nums[right];

    while (sum > k && left <= right) {
      sum -= nums[left];
      left++;
    }

    if (sum == k) best = Math.Max(best, right - left + 1);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def longest_subarray_with_sum_k(nums, k):
    left = 0
    sum = 0
    best = 0

    for right in range(len(nums)):
        sum += nums[right]

        while sum > k and left <= right:
            sum -= nums[left]
            left += 1

        if sum == k:
            best = max(best, right - left + 1)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'With positive numbers a window can only grow or shrink, so one pass is enough.',
          explanation:
            'Since every number is positive, a sliding window is perfect. Expand the window by moving the right pointer and adding each new value to the running sum. If the sum exceeds k, shrink from the left — because all values are positive, removing the leftmost element strictly reduces the sum, so the window will eventually come back down.\n\nThe positivity constraint is what makes this safe: with negative numbers, shrinking the window could actually *increase* the sum, so a simple two-pointer pass would not work.\n\nEvery time the running sum equals k, the current window `[left, right]` is a valid subarray. Record its length if it beats the best so far. Because each index enters the window once (right moves forward) and leaves at most once (left moves forward), the total work is O(n) with O(1) extra space.\n\nExample: `nums = [1, 2, 3, 1, 1, 1, 1]`, k `= 3`.\n- Window grows: `[1]` sum 1, `[1,2]` sum 3 — length 2, `[1,2,3]` sum 6 too big — shrink left: `[2,3]` sum 5 — shrink: `[3]` sum 3 — length 1.\n- Continue: best found is `[1,2]` earlier... actually the answer is 3 from `[1,1,1]` somewhere. The walk finds all windows whose sum is exactly 3 and keeps the longest.',
          tests: [
            {
              label: 'nums = [1,2,3,1,1,1,1], k = 3',
              run: 'return longestSubarrayWithSumK([1,2,3,1,1,1,1], 3)',
              expected: 3,
            },
            {
              label: 'nums = [2,3,1,2,4,3], k = 7',
              run: 'return longestSubarrayWithSumK([2,3,1,2,4,3], 7)',
              expected: 3,
            },
            {
              label: 'no valid subarray: nums = [1,2,3], k = 100',
              run: 'return longestSubarrayWithSumK([1,2,3], 100)',
              expected: 0,
            },
            {
              label: 'nums = [1,1,1], k = 2',
              run: 'return longestSubarrayWithSumK([1,1,1], 2)',
              expected: 2,
            },
          ],
        },
        {
          id: 16,
          title: 'Count subarrays with given sum',
          slug: 'count-subarrays-with-given-sum',
          difficulty: 'Core',
          summary:
            'Count how many contiguous subarrays have a sum exactly equal to k. The array may contain negative numbers and zero.',
          examples: [
            { input: 'nums = [1,1,1], k = 2', output: '2' },
            { input: 'nums = [1,2,3], k = 3', output: '2' },
          ],
          approach:
            'Track the running prefix sum and how many times each prefix value has occurred so far. A subarray ending here sums to k exactly when some earlier prefix equals the current sum minus k, so add that prefix\u2019s frequency to the answer. Seed the Map with prefix 0 once so subarrays starting at index 0 are counted, then record the current prefix for later positions.',
          code: `function countSubarraysWithSum(nums, k) {
  const counts = new Map([[0, 1]])
  let sum = 0
  let total = 0

  for (const num of nums) {
    sum += num
    total += counts.get(sum - k) || 0
    counts.set(sum, (counts.get(sum) || 0) + 1)
  }

  return total
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function countSubarraysWithSum(nums: number[], k: number): number {
  const counts = new Map<number, number>([[0, 1]])
  let sum = 0
  let total = 0

  for (const num of nums) {
    sum += num
    total += counts.get(sum - k) ?? 0
    counts.set(sum, (counts.get(sum) ?? 0) + 1)
  }

  return total
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int CountSubarraysWithSum(int[] nums, int k) {
  var counts = new Dictionary<long, long> { { 0, 1 } };
  long sum = 0;
  long total = 0;

  foreach (int num in nums) {
    sum += num;
    long need = sum - k;
    if (counts.TryGetValue(need, out var freq)) total += freq;
    counts[sum] = counts.GetValueOrDefault(sum, 0) + 1;
  }

  return (int)total;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def count_subarrays_with_sum(nums, k):
    counts = {0: 1}
    sum = 0
    total = 0

    for num in nums:
        sum += num
        need = sum - k
        total += counts.get(need, 0)
        counts[sum] = counts.get(sum, 0) + 1

    return total`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Every subarray sum is the difference of two prefix sums.',
          explanation:
            'The sum of a subarray `nums[i..j]` equals `prefix[j] - prefix[i-1]`, where `prefix[x]` is the sum of everything up to index `x`. So a subarray ending at the current position sums to `k` exactly when some earlier prefix equals `current_sum - k`.\n\nWalk through the array keeping a running sum. Before adding the current number to the record, look up how many times `sum - k` has been seen as a prefix sum so far. Each occurrence marks the start of a valid subarray ending at the current index — add that count to the total.\n\nSeed the map with `{0: 1}` so that a subarray starting at index 0 (whose sum is just the current prefix) is counted when `sum == k`, because then `sum - k == 0`.\n\nAfter counting, record the current prefix sum for future positions.\n\nWith negatives allowed, the running sum is not monotonic, so a sliding window cannot work — but the prefix-sum frequency map handles it in O(n) time and O(n) space.\n\nExample: `nums = [1, 1, 1]`, k `= 2`.\n- `sum = 1`: need `1 - 2 = -1`, not seen. Record `1: 1`.\n- `sum = 2`: need `0`, seen once → total `1`. Record `2: 1`.\n- `sum = 3`: need `1`, seen once → total `2`. Record `3: 1`.\nAnswer: `2`.',
          tests: [
            {
              label: 'nums = [1,1,1], k = 2',
              run: 'return countSubarraysWithSum([1,1,1], 2)',
              expected: 2,
            },
            {
              label: 'nums = [1,2,3], k = 3',
              run: 'return countSubarraysWithSum([1,2,3], 3)',
              expected: 2,
            },
            {
              label: 'negatives and zero: nums = [1,-1,0], k = 0',
              run: 'return countSubarraysWithSum([1,-1,0], 0)',
              expected: 3,
            },
            {
              label: 'empty array',
              run: 'return countSubarraysWithSum([], 5)',
              expected: 0,
            },
          ],
        },
        {
          id: 17,
          title: 'Count subarrays with given xor K',
          slug: 'count-subarrays-with-given-xor-k',
          difficulty: 'Pro',
          summary:
            'Count how many contiguous subarrays have a bitwise XOR exactly equal to k. The array contains only non-negative integers.',
          examples: [
            { input: 'nums = [4,2,2,6,4], k = 6', output: '4' },
            { input: 'nums = [5,6,7,8,9], k = 5', output: '2' },
          ],
          approach:
            'Keep a running prefix XOR and a Map of how often each prefix value has appeared. A subarray from an earlier prefix p up to here has XOR k exactly when p XOR k equals the current prefix, so add the frequency of that value. Seed the Map with the empty prefix 0 once, then store the current prefix after counting so later subarrays can use it. XOR is its own inverse, which is why the same lookup pattern as prefix sums works.',
          code: `function countSubarraysWithXor(nums, k) {
  const counts = new Map([[0, 1]])
  let prefix = 0
  let total = 0

  for (const num of nums) {
    prefix ^= num
    total += counts.get(prefix ^ k) || 0
    counts.set(prefix, (counts.get(prefix) || 0) + 1)
  }

  return total
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function countSubarraysWithXor(nums: number[], k: number): number {
  const counts = new Map<number, number>([[0, 1]])
  let prefix = 0
  let total = 0

  for (const num of nums) {
    prefix ^= num
    total += counts.get(prefix ^ k) ?? 0
    counts.set(prefix, (counts.get(prefix) ?? 0) + 1)
  }

  return total
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int CountSubarraysWithXor(int[] nums, int k) {
  var counts = new Dictionary<int, int> { { 0, 1 } };
  int prefix = 0;
  int total = 0;

  foreach (int num in nums) {
    prefix ^= num;
    int need = prefix ^ k;
    if (counts.TryGetValue(need, out var freq)) total += freq;
    counts[prefix] = counts.GetValueOrDefault(prefix, 0) + 1;
  }

  return total;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def count_subarrays_with_xor(nums, k):
    counts = {0: 1}
    prefix = 0
    total = 0

    for num in nums:
        prefix ^= num
        need = prefix ^ k
        total += counts.get(need, 0)
        counts[prefix] = counts.get(prefix, 0) + 1

    return total`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Prefix XOR behaves like prefix sum, with XOR in place of addition.',
          explanation:
            'XOR has a magical property that makes this work exactly like prefix sums: XOR is its own inverse. If `a ^ b = c`, then `a ^ c = b` and `b ^ c = a`.\n\nThe XOR of a subarray `nums[i..j]` equals `prefix[j] ^ prefix[i-1]`, where `prefix[x]` is the XOR of everything up to index `x`. So a subarray ending at the current position has XOR `k` exactly when some earlier prefix `p` satisfies `p ^ current = k`, which rearranges to `p = current ^ k`.\n\nWalk the array keeping a running prefix XOR. For each new number, update the prefix, then look up how many times `prefix ^ k` has been seen before — each occurrence is a valid subarray ending here. Add that frequency to the total, then record the current prefix for later positions.\n\nSeed the map with `{0: 1}` so a subarray starting at index 0 is counted when the prefix itself equals `k` (because `prefix ^ k == 0`).\n\nExample: `nums = [4, 2, 2, 6, 4]`, k `= 6`.\n- `prefix = 4`: need `4 ^ 6 = 2`, not seen. Record `4: 1`.\n- `prefix = 4 ^ 2 = 6`: need `6 ^ 6 = 0`, seen once → total `1`. Record `6: 1`.\n- `prefix = 6 ^ 2 = 4`: need `4 ^ 6 = 2`, not seen. Record `4: 2`.\n- `prefix = 4 ^ 6 = 2`: need `2 ^ 6 = 4`, seen twice → total `3`. Record `2: 1`.\n- `prefix = 2 ^ 4 = 6`: need `6 ^ 6 = 0`, seen once → total `4`. Record `6: 2`.\nAnswer: `4`.',
          tests: [
            {
              label: 'nums = [4,2,2,6,4], k = 6',
              run: 'return countSubarraysWithXor([4,2,2,6,4], 6)',
              expected: 4,
            },
            {
              label: 'nums = [5,6,7,8,9], k = 5',
              run: 'return countSubarraysWithXor([5,6,7,8,9], 5)',
              expected: 2,
            },
            {
              label: 'nums = [1,1,1], k = 0',
              run: 'return countSubarraysWithXor([1,1,1], 0)',
              expected: 2,
            },
            {
              label: 'empty array',
              run: 'return countSubarraysWithXor([], 3)',
              expected: 0,
            },
          ],
        },
      ],
    },
  ],
}

export default hashing
