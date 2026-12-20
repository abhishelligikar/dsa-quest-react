import type { StriverModule } from '../../types'

const arrays: StriverModule = {
  id: 'arrays',
  name: 'Arrays',
  emoji: '🧮',
  blurb: 'The interview workhorse. Master linear scans, two pointers and divide-and-conquer on arrays.',
  patterns: [
    {
      name: 'Linear Scan',
        description: "A linear scan visits each element exactly once in order. It is the simplest way to search, count, or compute a value from an array when no ordering or structure can be exploited.",
        keyConcepts: ["Single pass","O(n) time","O(1) extra space","Brute force baseline"],
      problems: [
        {
          id: 1,
          patternId: 'linear-scan',
          title: 'Majority Element-I',
          slug: 'majority-element-i',
          difficulty: 'Core',
          summary:
            'Every element appears exactly twice except one element that appears more than n / 2 times. Find that majority element.',
          examples: [
            { input: 'nums = [3,2,3]', output: '3' },
            { input: 'nums = [2,2,1,1,1,2,2]', output: '2' },
          ],
          approach:
            'Boyer-Moore voting treats the array like a battle: keep a candidate and a count. A different value cancels one vote; when the count hits zero, adopt the current value as the new candidate. Because the majority appears more than half the time, it cannot be fully cancelled, so it survives at the end.',
          code: `function majorityElement(nums) {
  let candidate = nums[0]
  let count = 0

  for (const num of nums) {
    if (count === 0) candidate = num
    count += num === candidate ? 1 : -1
  }

  return candidate
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function majorityElement(nums: number[]): number {
  let candidate = nums[0]
  let count = 0

  for (const num of nums) {
    if (count === 0) candidate = num
    count += num === candidate ? 1 : -1
  }

  return candidate
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MajorityElement(int[] nums) {
  int candidate = nums[0];
  int count = 0;

  foreach (int num in nums) {
    if (count == 0) candidate = num;
    count += (num == candidate) ? 1 : -1;
  }

  return candidate;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def majority_element(nums):
    candidate = nums[0]
    count = 0

    for num in nums:
        if count == 0:
            candidate = num
        count += 1 if num == candidate else -1

    return candidate`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Pair up different values and cancel them — the majority has no partner left.',
          pitfall: 'Do NOT use a hash map unless you need O(n) space — Boyer-Moore solves this in O(1) space with a single pass.',
          explanation:
            'Imagine every element is a voter. Each distinct value cancels out one vote of a different value. We keep one current candidate and a running count. When we see our candidate, we add a vote; when we see anything else, we remove one. If the count ever drops to zero, it means all votes so far are perfectly balanced, so we pick the next element as the new candidate and restart counting.\n\nBecause the true majority element appears more than half the time, no amount of cancelling can remove all of its votes. Even if every non-majority element teamed up against it, there would still be at least one majority vote left standing at the end. That survivor is our answer.\n\nThe algorithm only needs one pass through the array and two integer variables, so it runs in O(n) time and O(1) space.',
          tests: [
            {
              label: 'nums = [3,2,3]',
              run: 'return majorityElement([3,2,3])',
              expected: 3,
            },
            {
              label: 'nums = [2,2,1,1,1,2,2]',
              run: 'return majorityElement([2,2,1,1,1,2,2])',
              expected: 2,
            },
            {
              label: 'single element nums = [1]',
              run: 'return majorityElement([1])',
              expected: 1,
            },
          ],
        },
        {
          id: 2,
          title: "Kadane's Algorithm",
          slug: "kadane's-algorithm",
          difficulty: 'Core',
          summary:
            'Find the contiguous subarray with the largest sum and return that sum. The array contains positive and negative numbers.',
          examples: [
            { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6' },
            { input: 'nums = [1]', output: '1' },
          ],
          approach:
            'At every index you only have two choices: extend the previous subarray, or start fresh at the current value. Keep the better of those two as the best sum ending here, then track the largest value ever seen. Negative running sums are abandoned automatically because starting over beats carrying them.',
          code: `function maxSubArray(nums) {
  let best = nums[0]
  let current = nums[0]

  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i])
    best = Math.max(best, current)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maxSubArray(nums: number[]): number {
  let best = nums[0]
  let current = nums[0]

  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i])
    best = Math.max(best, current)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MaxSubArray(int[] nums) {
  int best = nums[0];
  int current = nums[0];

  for (int i = 1; i < nums.Length; i++) {
    current = Math.Max(nums[i], current + nums[i]);
    best = Math.Max(best, current);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def max_sub_array(nums):
    best = nums[0]
    current = nums[0]

    for i in range(1, len(nums)):
        current = max(nums[i], current + nums[i])
        best = max(best, current)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'A running sum is only useful while it is positive — otherwise restart.',
          pitfall: 'Do NOT reset current to 0 when it goes negative — reset to nums[i] instead, because a single negative element could be the answer.',
          explanation:
            'Think of walking through the array while carrying a running total. At each new number, you decide whether to keep adding to your current streak or to abandon it and start a new streak from this number alone. You take whichever gives the larger sum.\n\nWhy would you ever abandon? Because if your running total has become negative, dragging it forward only makes the next number smaller. Starting fresh at the current number is always better than carrying a negative burden.\n\nWhile you walk, you also remember the best total you have ever seen. At the end, that remembered best is the answer. Negative numbers are handled naturally: a single negative number can be the best answer if all numbers are negative, because starting fresh at that element beats extending any negative streak.\n\nOne pass, two variables, O(n) time and O(1) space.',
          tests: [
            {
              label: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
              run: 'return maxSubArray([-2,1,-3,4,-1,2,1,-5,4])',
              expected: 6,
            },
            {
              label: 'single element nums = [1]',
              run: 'return maxSubArray([1])',
              expected: 1,
            },
            {
              label: 'all negatives nums = [-3,-1,-2]',
              run: 'return maxSubArray([-3,-1,-2])',
              expected: -1,
            },
          ],
        },
        {
          id: 3,
          title: 'Majority Element-II',
          slug: 'majority-element-ii',
          difficulty: 'Core',
          summary:
            'Return every element that appears more than n / 3 times. At most two such elements can exist.',
          examples: [
            { input: 'nums = [3,2,3]', output: '[3]' },
            { input: 'nums = [1,1,1,3,3,2,2,2]', output: '[1,2]' },
          ],
          approach:
            'Extend Boyer-Moore to two candidates. A value that appears more than n / 3 times needs its own slot, so maintain two candidates and two counts. Cancel opposing values in pairs. After the scan, verify both candidates with a second pass because, unlike the strict majority problem, a candidate is not guaranteed to be valid.',
          code: `function majorityElementTwo(nums) {
  let first = null
  let second = null
  let count1 = 0
  let count2 = 0

  for (const num of nums) {
    if (num === first) {
      count1++
    } else if (num === second) {
      count2++
    } else if (count1 === 0) {
      first = num
      count1 = 1
    } else if (count2 === 0) {
      second = num
      count2 = 1
    } else {
      count1--
      count2--
    }
  }

  count1 = 0
  count2 = 0

  for (const num of nums) {
    if (num === first) count1++
    else if (num === second) count2++
  }

  const limit = Math.floor(nums.length / 3)
  const result = []
  if (count1 > limit) result.push(first)
  if (count2 > limit) result.push(second)

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function majorityElementTwo(nums: number[]): number[] {
  let first: number | null = null
  let second: number | null = null
  let count1 = 0
  let count2 = 0

  for (const num of nums) {
    if (num === first) {
      count1++
    } else if (num === second) {
      count2++
    } else if (count1 === 0) {
      first = num
      count1 = 1
    } else if (count2 === 0) {
      second = num
      count2 = 1
    } else {
      count1--
      count2--
    }
  }

  count1 = 0
  count2 = 0

  for (const num of nums) {
    if (num === first) count1++
    else if (num === second) count2++
  }

  const limit = Math.floor(nums.length / 3)
  const result: number[] = []
  if (count1 > limit) result.push(first!)
  if (count2 > limit) result.push(second!)

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<int> MajorityElementTwo(int[] nums) {
  int? first = null;
  int? second = null;
  int count1 = 0;
  int count2 = 0;

  foreach (int num in nums) {
    if (first.HasValue && num == first.Value) {
      count1++;
    } else if (second.HasValue && num == second.Value) {
      count2++;
    } else if (count1 == 0) {
      first = num;
      count1 = 1;
    } else if (count2 == 0) {
      second = num;
      count2 = 1;
    } else {
      count1--;
      count2--;
    }
  }

  count1 = 0;
  count2 = 0;
  foreach (int num in nums) {
    if (first.HasValue && num == first.Value) count1++;
    else if (second.HasValue && num == second.Value) count2++;
  }

  var result = new List<int>();
  int limit = nums.Length / 3;
  if (count1 > limit) result.Add(first.Value);
  if (count2 > limit) result.Add(second.Value);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def majority_element_two(nums):
    first = second = None
    count1 = count2 = 0

    for num in nums:
        if first is not None and num == first:
            count1 += 1
        elif second is not None and num == second:
            count2 += 1
        elif count1 == 0:
            first = num
            count1 = 1
        elif count2 == 0:
            second = num
            count2 = 1
        else:
            count1 -= 1
            count2 -= 1

    count1 = count2 = 0
    for num in nums:
        if num == first:
            count1 += 1
        elif num == second:
            count2 += 1

    limit = len(nums) // 3
    result = []
    if count1 > limit:
        result.append(first)
    if count2 > limit:
        result.append(second)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'For a threshold of n / 3, at most two candidates survive — track both.',
          pitfall: 'You MUST verify both candidates with a second pass — unlike n/2 majority, a candidate here is not guaranteed to appear > n/3 times.',
          explanation:
            'If we need elements appearing more than n / 3 times, there can never be more than two of them (three such elements would already exceed the whole array). So we generalize the Boyer-Moore idea to two candidates instead of one.\n\nWe keep two candidate slots and two counters. As we scan, matching a candidate increments its counter. If a counter is zero, we claim that slot with the current element. If the current element matches neither slot and both counters are nonzero, we decrement both — this represents pairing off three distinct elements, none of which can be a majority.\n\nAfter the first pass, the two survivors are only candidates, not guarantees. Because the threshold is looser than n / 2, a candidate might not actually appear enough times. So we make a second pass to count each candidate for real, and keep only those whose count exceeds n / 3.\n\nStill one pass for voting, one pass for verification — O(n) time and O(1) space.',
          tests: [
            {
              label: 'nums = [3,2,3]',
              run: 'return majorityElementTwo([3,2,3])',
              expected: [3],
            },
            {
              label: 'nums = [1,1,1,3,3,2,2,2]',
              run: 'return majorityElementTwo([1,1,1,3,3,2,2,2])',
              expected: [1, 2],
            },
            {
              label: 'no element above n / 3, nums = [1,2,3]',
              run: 'return majorityElementTwo([1,2,3])',
              expected: [],
            },
          ],
        },
        {
          id: 4,
          title: 'Maximum Product Subarray in an Array',
          slug: 'maximum-product-subarray-in-an-array',
          difficulty: 'Core',
          summary:
            'Find the contiguous subarray with the largest product and return that product.',
          examples: [
            { input: 'nums = [2,3,-2,4]', output: '6' },
            { input: 'nums = [-2,0,-1]', output: '0' },
          ],
          approach:
            'A negative number flips the sign, so the smallest product can suddenly become the largest. Track both the maximum and minimum product ending at the current index. For each new value, consider the value alone, value times the previous max, and value times the previous min. The best of those becomes the new maximum.',
          code: `function maxProduct(nums) {
  let best = nums[0]
  let maxHere = nums[0]
  let minHere = nums[0]

  for (let i = 1; i < nums.length; i++) {
    const value = nums[i]
    const options = [value, maxHere * value, minHere * value]
    maxHere = Math.max(...options)
    minHere = Math.min(...options)
    best = Math.max(best, maxHere)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maxProduct(nums: number[]): number {
  let best = nums[0]
  let maxHere = nums[0]
  let minHere = nums[0]

  for (let i = 1; i < nums.length; i++) {
    const value = nums[i]
    const options = [value, maxHere * value, minHere * value]
    maxHere = Math.max(...options)
    minHere = Math.min(...options)
    best = Math.max(best, maxHere)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MaxProduct(int[] nums) {
  int best = nums[0];
  int maxHere = nums[0];
  int minHere = nums[0];

  for (int i = 1; i < nums.Length; i++) {
    int value = nums[i];
    int option1 = value;
    int option2 = maxHere * value;
    int option3 = minHere * value;
    maxHere = Math.Max(option1, Math.Max(option2, option3));
    minHere = Math.Min(option1, Math.Min(option2, option3));
    best = Math.Max(best, maxHere);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def max_product(nums):
    best = max_here = min_here = nums[0]

    for value in nums[1:]:
        options = (value, max_here * value, min_here * value)
        max_here = max(options)
        min_here = min(options)
        best = max(best, max_here)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Keep the minimum too — multiplying by a negative flips the ranking.',
          pitfall: 'Do NOT track only max — a negative number can flip min to max, so you must track both max_ending_here and min_ending_here.',
          explanation:
            'With products, a negative number is a plot twist: it can turn the worst product so far into the best. That means we cannot track only the maximum product ending at each position — we must also track the minimum, because a negative times a negative becomes positive.\n\nAt each new element, three things could give us the best product ending here: the element alone (start fresh), the element times the previous maximum, or the element times the previous minimum. We compute all three, take the max as the new running maximum, and the min as the new running minimum (since the same flip could make a new minimum).\n\nZeros are handled automatically: multiplying by zero resets both running values to zero, and on the next element we start fresh with that element alone. We keep a global best that remembers the highest product ever seen.\n\nOne pass, three variables, O(n) time and O(1) space.',
          tests: [
            {
              label: 'nums = [2,3,-2,4]',
              run: 'return maxProduct([2,3,-2,4])',
              expected: 6,
            },
            {
              label: 'nums = [-2,0,-1]',
              run: 'return maxProduct([-2,0,-1])',
              expected: 0,
            },
            {
              label: 'two negatives make the whole product best, nums = [-2,3,-4]',
              run: 'return maxProduct([-2,3,-4])',
              expected: 24,
            },
          ],
        },
      ],
    },
    {
      name: 'Two Pointers',
        description: "Two pointers move through an array from opposite ends or at different speeds to solve problems in O(n) time instead of O(n²). Works on sorted arrays or when a condition lets you safely discard one side.",
        keyConcepts: ["Left and right pointers","Fast and slow pointers","Sorted array requirement","O(n) time, O(1) space"],
      problems: [
        {
          id: 5,
          title: "Sort an array of 0's 1's and 2's",
          slug: "sort-an-array-of-0's-1's-and-2's",
          difficulty: 'Core',
          summary:
            'The array contains only 0s, 1s and 2s. Sort it in place without using a built-in sort.',
          examples: [
            { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]' },
            { input: 'nums = [2,0,1]', output: '[0,1,2]' },
          ],
          approach:
            'The Dutch national flag algorithm keeps three regions: 0s on the left, 1s in the middle and 2s on the right. Walk the middle pointer. A 0 swaps to the low boundary, a 2 swaps to the high boundary, and a 1 just moves forward. Every element is touched at most once.',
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
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function sortColors(nums: number[]): void {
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
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public void SortColors(int[] nums) {
  int low = 0;
  int mid = 0;
  int high = nums.Length - 1;

  while (mid <= high) {
    if (nums[mid] == 0) {
      int temp = nums[low];
      nums[low] = nums[mid];
      nums[mid] = temp;
      low++;
      mid++;
    } else if (nums[mid] == 1) {
      mid++;
    } else {
      int temp = nums[mid];
      nums[mid] = nums[high];
      nums[high] = temp;
      high--;
    }
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def sort_colors(nums):
    low = mid = 0
    high = len(nums) - 1

    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Three pointers partition an array into three regions in one pass.',
          pitfall: 'When you swap with high, do NOT increment mid — the swapped-in element still needs to be examined.',
          explanation:
            'Imagine the array as three colored zones: red (0) on the left, white (1) in the middle, and blue (2) on the right. We use three pointers to maintain these zones as we walk through.\n\n`low` marks the boundary where the next 0 should go. `high` marks the boundary where the next 2 should go. `mid` is our explorer walking from left to right.\n\nWhen `mid` finds a 0, it swaps with the element at `low`, expanding the 0-zone, and both `low` and `mid` move forward. When `mid` finds a 1, it already belongs in the middle, so `mid` just moves forward. When `mid` finds a 2, it swaps with the element at `high`, expanding the 2-zone from the right, and `high` moves left — but `mid` stays put because the swapped-in element still needs to be examined.\n\nThe loop ends when `mid` crosses `high`, meaning every element has been placed. Each element is touched at most once, giving O(n) time and O(1) extra space.',
          tests: [
            {
              label: 'nums = [2,0,2,1,1,0]',
              run: 'const nums = [2,0,2,1,1,0]; sortColors(nums); return nums',
              expected: [0, 0, 1, 1, 2, 2],
            },
            {
              label: 'nums = [2,0,1]',
              run: 'const nums = [2,0,1]; sortColors(nums); return nums',
              expected: [0, 1, 2],
            },
            {
              label: 'already sorted nums = [0,0,1,2,2]',
              run: 'const nums = [0,0,1,2,2]; sortColors(nums); return nums',
              expected: [0, 0, 1, 2, 2],
            },
          ],
          animation: {
            title: 'Dutch National Flag — three-way partition',
            steps: [
              {
                array: [2, 0, 2, 1, 1, 0],
                low: 0,
                mid: 0,
                high: 5,
                active: [0, 5],
                message: "mid sees 2 — swap with high, then shrink high",
              },
              {
                array: [0, 0, 2, 1, 1, 2],
                low: 1,
                mid: 1,
                high: 4,
                active: [0, 1],
                message: "mid sees 0 — swap with low, advance low and mid",
              },
              {
                array: [0, 0, 2, 1, 1, 2],
                low: 2,
                mid: 2,
                high: 4,
                active: [2],
                message: "mid sees 2 — swap with high, shrink high",
              },
              {
                array: [0, 0, 1, 1, 2, 2],
                low: 2,
                mid: 3,
                high: 3,
                active: [3],
                message: "mid sees 1 — just advance mid",
              },
              {
                array: [0, 0, 1, 1, 2, 2],
                low: 2,
                mid: 4,
                high: 3,
                active: [],
                message: "mid crossed high — all 0s, 1s and 2s are in place",
              },
            ],
          },
        },
        {
          id: 6,
          title: '3 Sum',
          slug: '3-sum',
          difficulty: 'Core',
          summary:
            'Return all unique triplets that add up to zero. The answer must not contain duplicate triplets.',
          examples: [
            {
              input: 'nums = [-1,0,1,2,-1,-4]',
              output: '[[-1,-1,2],[-1,0,1]]',
            },
            { input: 'nums = [0,1,1]', output: '[]' },
          ],
          approach:
            'Sort first. Fix one value, then solve 2Sum on the rest with a left and right pointer. If the sum is too small move left up; too large move right down. Skip duplicate fixed values and duplicate pointer values so each triplet appears once. Sorting is what makes the two-pointer sweep possible.',
          code: `function threeSum(nums) {
  nums.sort((a, b) => a - b)
  const result = []

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue

    let left = i + 1
    let right = nums.length - 1

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]

      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        while (left < right && nums[left] === nums[left + 1]) left++
        while (left < right && nums[right] === nums[right - 1]) right--
        left++
        right--
      } else if (sum < 0) {
        left++
      } else {
        right--
      }
    }
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b)
  const result: number[][] = []

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue

    let left = i + 1
    let right = nums.length - 1

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]

      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        while (left < right && nums[left] === nums[left + 1]) left++
        while (left < right && nums[right] === nums[right - 1]) right--
        left++
        right--
      } else if (sum < 0) {
        left++
      } else {
        right--
      }
    }
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<int>> ThreeSum(int[] nums) {
  Array.Sort(nums);
  var result = new List<IList<int>>();

  for (int i = 0; i < nums.Length - 2; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;

    int left = i + 1;
    int right = nums.Length - 1;

    while (left < right) {
      int sum = nums[i] + nums[left] + nums[right];

      if (sum == 0) {
        result.Add(new List<int> { nums[i], nums[left], nums[right] });
        while (left < right && nums[left] == nums[left + 1]) left++;
        while (left < right && nums[right] == nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def three_sum(nums):
    nums.sort()
    result = []

    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        left = i + 1
        right = len(nums) - 1

        while left < right:
            total = nums[i] + nums[left] + nums[right]

            if total == 0:
                result.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left += 1
                while left < right and nums[right] == nums[right - 1]:
                    right -= 1
                left += 1
                right -= 1
            elif total < 0:
                left += 1
            else:
                right -= 1

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n²)',
          space: 'O(1) extra',
          takeaway: 'Fix one element, then use the sorted two-pointer sweep for the other two.',
          pitfall: 'You MUST sort first and skip duplicate values at every level (i, left, right) — otherwise you get duplicate triplets.',
          explanation:
            'If we tried every triplet, it would be O(n³) — too slow. Sorting is the key that unlocks the two-pointer technique.\n\nAfter sorting, we fix one element at index `i`. Then we need two more elements from the rest that sum to `-nums[i]`. We place `left` just after `i` and `right` at the end. If the three-way sum is too small, moving `left` right increases it; if too large, moving `right` left decreases it.\n\nWhen we find a zero-sum triplet, we record it. Then we skip over any duplicate values for both `left` and `right` so the same triplet is not reported twice. We also skip duplicate `i` values so we do not start with the same fixed number twice.\n\nSorting costs O(n log n), and the outer loop runs n times while the inner two-pointer sweep is O(n) — so O(n²) overall. Extra space is O(1) beyond the output.',
          tests: [
            {
              label: 'nums = [-1,0,1,2,-1,-4]',
              run: 'return threeSum([-1,0,1,2,-1,-4]).map(function (t) { return t.slice().sort(function (a, b) { return a - b }).join(",") }).sort()',
              expected: ['-1,-1,2', '-1,0,1'],
            },
            {
              label: 'no triplet sums to zero, nums = [0,1,1]',
              run: 'return threeSum([0,1,1]).map(function (t) { return t.join(",") }).sort()',
              expected: [],
            },
            {
              label: 'duplicates collapse to one triplet, nums = [0,0,0,0]',
              run: 'return threeSum([0,0,0,0]).map(function (t) { return t.join(",") }).sort()',
              expected: ['0,0,0'],
            },
          ],
        },
        {
          id: 7,
          title: 'Next Permutation',
          slug: 'next-permutation',
          difficulty: 'Core',
          summary:
            'Rearrange the array into the next lexicographically greater permutation. If none exists, wrap around to the smallest order.',
          examples: [
            { input: 'nums = [1,2,3]', output: '[1,3,2]' },
            { input: 'nums = [3,2,1]', output: '[1,2,3]' },
          ],
          approach:
            'Scan from the right to find the first index i where nums[i] < nums[i + 1]. Everything after i is decreasing, so swap nums[i] with the smallest larger value on its right. Then reverse the suffix to make it as small as possible. If no such i exists, the array is the largest permutation, so reversing the whole array gives the smallest.',
          code: `function nextPermutation(nums) {
  let i = nums.length - 2

  while (i >= 0 && nums[i] >= nums[i + 1]) i--

  if (i >= 0) {
    let j = nums.length - 1
    while (nums[j] <= nums[i]) j--
    ;[nums[i], nums[j]] = [nums[j], nums[i]]
  }

  let left = i + 1
  let right = nums.length - 1

  while (left < right) {
    ;[nums[left], nums[right]] = [nums[right], nums[left]]
    left++
    right--
  }

  return nums
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function nextPermutation(nums: number[]): void {
  let i = nums.length - 2

  while (i >= 0 && nums[i] >= nums[i + 1]) i--

  if (i >= 0) {
    let j = nums.length - 1
    while (nums[j] <= nums[i]) j--
    ;[nums[i], nums[j]] = [nums[j], nums[i]]
  }

  let left = i + 1
  let right = nums.length - 1

  while (left < right) {
    ;[nums[left], nums[right]] = [nums[right], nums[left]]
    left++
    right--
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public void NextPermutation(int[] nums) {
  int i = nums.Length - 2;

  while (i >= 0 && nums[i] >= nums[i + 1]) i--;

  if (i >= 0) {
    int j = nums.Length - 1;
    while (nums[j] <= nums[i]) j--;
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
  }

  int left = i + 1;
  int right = nums.Length - 1;
  while (left < right) {
    int temp = nums[left];
    nums[left] = nums[right];
    nums[right] = temp;
    left++;
    right--;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def next_permutation(nums):
    i = len(nums) - 2

    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1

    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]

    left = i + 1
    right = len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Find the rightmost rise, swap in the next larger value, then reverse the tail.',
          pitfall: 'Do NOT forget to reverse the suffix after swapping — without reversing, you get a larger permutation but not the NEXT one.',
          explanation:
            'To find the next permutation in dictionary order, we want to change as little as possible — specifically, we want to change the rightmost position that can be increased.\n\nScanning from the right, we look for the first place where the sequence stops decreasing: `nums[i] < nums[i + 1]`. Everything to the right of `i` is in descending order, so it is already the largest arrangement of that suffix. To make the next larger permutation, we swap `nums[i]` with the smallest value to its right that is larger than it.\n\nAfter the swap, the suffix is still in descending order. To make it as small as possible (so the overall result is the immediate next permutation), we reverse the suffix into ascending order.\n\nIf we never find such an `i`, the whole array is descending — it is already the largest permutation. Reversing it gives the smallest (ascending) order, wrapping around.\n\nOne pass to find `i`, one pass to find `j`, one pass to reverse — O(n) time and O(1) space.',
          tests: [
            {
              label: 'nums = [1,2,3]',
              run: 'const nums = [1,2,3]; nextPermutation(nums); return nums',
              expected: [1, 3, 2],
            },
            {
              label: 'largest permutation wraps around, nums = [3,2,1]',
              run: 'const nums = [3,2,1]; nextPermutation(nums); return nums',
              expected: [1, 2, 3],
            },
            {
              label: 'repeated values, nums = [1,1,5]',
              run: 'const nums = [1,1,5]; nextPermutation(nums); return nums',
              expected: [1, 5, 1],
            },
          ],
        },
        {
          id: 8,
          title: '4 Sum',
          slug: '4-sum',
          difficulty: 'Pro',
          summary:
            'Return all unique quadruplets that add up to the target. Each quadruplet must use four different indices.',
          examples: [
            {
              input: 'nums = [1,0,-1,0,-2,2], target = 0',
              output: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]',
            },
            { input: 'nums = [2,2,2,2,2], target = 8', output: '[[2,2,2,2]]' },
          ],
          approach:
            'Sort, then nest two fixed-index loops and finish each pair with a two-pointer sweep. This turns a four-loop O(n⁴) search into O(n³). Skip duplicates at every level so the same quadruplet is not added twice. Sorting also lets you stop early when the smallest remaining sum is already too large.',
          code: `function fourSum(nums, target) {
  nums.sort((a, b) => a - b)
  const result = []

  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue

    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue

      let left = j + 1
      let right = nums.length - 1

      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right]

        if (sum === target) {
          result.push([nums[i], nums[j], nums[left], nums[right]])
          while (left < right && nums[left] === nums[left + 1]) left++
          while (left < right && nums[right] === nums[right - 1]) right--
          left++
          right--
        } else if (sum < target) {
          left++
        } else {
          right--
        }
      }
    }
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function fourSum(nums: number[], target: number): number[][] {
  nums.sort((a, b) => a - b)
  const result: number[][] = []

  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue

    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue

      let left = j + 1
      let right = nums.length - 1

      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right]

        if (sum === target) {
          result.push([nums[i], nums[j], nums[left], nums[right]])
          while (left < right && nums[left] === nums[left + 1]) left++
          while (left < right && nums[right] === nums[right - 1]) right--
          left++
          right--
        } else if (sum < target) {
          left++
        } else {
          right--
        }
      }
    }
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<int>> FourSum(int[] nums, int target) {
  Array.Sort(nums);
  var result = new List<IList<int>>();

  for (int i = 0; i < nums.Length - 3; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;

    for (int j = i + 1; j < nums.Length - 2; j++) {
      if (j > i + 1 && nums[j] == nums[j - 1]) continue;

      int left = j + 1;
      int right = nums.Length - 1;

      while (left < right) {
        int sum = nums[i] + nums[j] + nums[left] + nums[right];

        if (sum == target) {
          result.Add(new List<int> { nums[i], nums[j], nums[left], nums[right] });
          while (left < right && nums[left] == nums[left + 1]) left++;
          while (left < right && nums[right] == nums[right - 1]) right--;
          left++;
          right--;
        } else if (sum < target) {
          left++;
        } else {
          right--;
        }
      }
    }
  }

  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def four_sum(nums, target):
    nums.sort()
    result = []

    for i in range(len(nums) - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        for j in range(i + 1, len(nums) - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue

            left = j + 1
            right = len(nums) - 1

            while left < right:
                total = nums[i] + nums[j] + nums[left] + nums[right]

                if total == target:
                    result.append([nums[i], nums[j], nums[left], nums[right]])
                    while left < right and nums[left] == nums[left + 1]:
                        left += 1
                    while left < right and nums[right] == nums[right - 1]:
                        right -= 1
                    left += 1
                    right -= 1
                elif total < target:
                    left += 1
                else:
                    right -= 1

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n³)',
          space: 'O(1) extra',
          takeaway: 'Each extra fixed number removes one loop from the brute force — two pointers handle the last two.',
          pitfall: 'You MUST sort first and skip duplicates at i, j, left, AND right levels — missing any level produces duplicate quadruplets.',
          explanation:
            'Four Sum is 3 Sum with one more fixed number. After sorting, we fix two elements with nested loops (`i` and `j`), then use a two-pointer sweep (`left`, `right`) over the remaining slice to find the other two.\n\nThis reduces what would be four nested loops (O(n⁴)) into two loops plus a linear sweep (O(n³)). At each step we compare the four-way sum to the target and move `left` up if too small or `right` down if too large.\n\nDuplicates are skipped at all three levels — `i`, `j`, and after a match on `left`/`right` — so each unique quadruplet appears only once. Because the array is sorted, we can also break early when the smallest possible sum already exceeds the target.\n\nO(n³) time, O(1) extra space besides the output list.',
          tests: [
            {
              label: 'nums = [1,0,-1,0,-2,2], target = 0',
              run: 'return fourSum([1,0,-1,0,-2,2], 0).map(function (q) { return q.join(",") }).sort()',
              expected: ['-1,0,0,1', '-2,-1,1,2', '-2,0,0,2'],
            },
            {
              label: 'nums = [2,2,2,2,2], target = 8',
              run: 'return fourSum([2,2,2,2,2], 8).map(function (q) { return q.join(",") }).sort()',
              expected: ['2,2,2,2'],
            },
            {
              label: 'no quadruplet matches, nums = [1,2,3,4], target = 100',
              run: 'return fourSum([1,2,3,4], 100).map(function (q) { return q.join(",") }).sort()',
              expected: [],
            },
          ],
        },
        {
          id: 9,
          title: 'Merge two sorted arrays without extra space',
          slug: 'merge-two-sorted-arrays-without-extra-space',
          difficulty: 'Core',
          summary:
            'Merge two sorted arrays into sorted order in place, without allocating another array.',
          examples: [
            {
              input: 'a = [1,4,8,10], b = [2,3,9]',
              output: 'a = [1,2,3,4], b = [8,9,10]',
            },
          ],
          approach:
            'The gap method treats the two arrays as one virtual array. Compare values a gap apart and swap when they are out of order, then shrink the gap. When the gap reaches zero the virtual array is sorted, and because the swaps happen inside a and b, both arrays end up individually sorted with no extra memory.',
          code: `function mergeSortedArrays(a, b) {
  const n = a.length
  const total = n + b.length
  let gap = Math.ceil(total / 2)

  const valueAt = (index) => (index < n ? a[index] : b[index - n])
  const setAt = (index, value) => {
    if (index < n) a[index] = value
    else b[index - n] = value
  }

  while (gap > 0) {
    let i = 0

    while (i + gap < total) {
      if (valueAt(i) > valueAt(i + gap)) {
        const temp = valueAt(i)
        setAt(i, valueAt(i + gap))
        setAt(i + gap, temp)
      }
      i++
    }

    gap = gap === 1 ? 0 : Math.ceil(gap / 2)
  }

  return { a, b }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function mergeSortedArrays(a: number[], b: number[]): { a: number[]; b: number[] } {
  const n = a.length
  const total = n + b.length
  let gap = Math.ceil(total / 2)

  const valueAt = (index: number): number =>
    index < n ? a[index] : b[index - n]
  const setAt = (index: number, value: number): void => {
    if (index < n) a[index] = value
    else b[index - n] = value
  }

  while (gap > 0) {
    let i = 0

    while (i + gap < total) {
      if (valueAt(i) > valueAt(i + gap)) {
        const temp = valueAt(i)
        setAt(i, valueAt(i + gap))
        setAt(i + gap, temp)
      }
      i++
    }

    gap = gap === 1 ? 0 : Math.ceil(gap / 2)
  }

  return { a, b }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public (int[] a, int[] b) MergeSortedArrays(int[] a, int[] b) {
  int n = a.Length;
  int total = n + b.Length;
  int gap = (int)Math.Ceiling(total / 2.0);

  while (gap > 0) {
    int i = 0;
    while (i + gap < total) {
      int left = i < n ? a[i] : b[i - n];
      int right = (i + gap) < n ? a[i + gap] : b[(i + gap) - n];
      if (left > right) {
        int temp = left;
        if (i < n) a[i] = right;
        else b[i - n] = right;
        if ((i + gap) < n) a[i + gap] = temp;
        else b[(i + gap) - n] = temp;
      }
      i++;
    }
    gap = gap == 1 ? 0 : (int)Math.Ceiling(gap / 2.0);
  }

  return (a, b);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def merge_sorted_arrays(a, b):
    n = len(a)
    total = n + len(b)
    gap = (total + 1) // 2

    def value_at(index):
        return a[index] if index < n else b[index - n]

    def set_at(index, value):
        if index < n:
            a[index] = value
        else:
            b[index - n] = value

    while gap > 0:
        i = 0
        while i + gap < total:
            if value_at(i) > value_at(i + gap):
                temp = value_at(i)
                set_at(i, value_at(i + gap))
                set_at(i + gap, temp)
            i += 1
        gap = 0 if gap == 1 else (gap + 1) // 2

    return a, b`,
              runnable: false,
            },
          ],
          time: 'O((n + m) log(n + m))',
          space: 'O(1)',
          takeaway: 'A shrinking gap compares far-apart elements first, like a shell-sort merge.',
          pitfall: 'Do NOT use a third array — the gap method swaps elements in place across both arrays, treating them as one virtual array.',
          explanation:
            'We want both arrays sorted and merged, but we cannot allocate a third array. The gap method (from shell sort) treats `a` and `b` as one virtual array of length `n + m`.\n\nWe start with a gap equal to half the total length (rounded up). We compare elements that far apart: if the left one is greater than the right one, we swap them. Then we walk through the whole virtual array once.\n\nAfter each pass, we halve the gap (rounding up). When the gap reaches 1, we do one final pass — that is essentially a single insertion-sort-style pass over the nearly-sorted virtual array. After that, every element is in its correct relative position, which means `a` holds the smallest `n` values sorted and `b` holds the rest sorted.\n\nEach pass is O(n + m), and there are O(log(n + m)) passes, giving O((n + m) log(n + m)) time and O(1) extra space.',
          tests: [
            {
              label: 'a = [1,4,8,10], b = [2,3,9]',
              run: 'const a = [1,4,8,10]; const b = [2,3,9]; const result = mergeSortedArrays(a, b); return { a: result.a, b: result.b }',
              expected: { a: [1, 2, 3, 4], b: [8, 9, 10] },
            },
            {
              label: 'interleaved values, a = [1,10,20], b = [5,15]',
              run: 'const a = [1,10,20]; const b = [5,15]; const result = mergeSortedArrays(a, b); return { a: result.a, b: result.b }',
              expected: { a: [1, 5, 10], b: [15, 20] },
            },
            {
              label: 'empty second array, a = [1,3,5], b = []',
              run: 'const a = [1,3,5]; const b = []; const result = mergeSortedArrays(a, b); return { a: result.a, b: result.b }',
              expected: { a: [1, 3, 5], b: [] },
            },
          ],
        },
        {
          id: 10,
          title: 'Trapping Rainwater',
          slug: 'trapping-rainwater',
          difficulty: 'Pro',
          summary:
            'Given bar heights, compute how many units of rainwater are trapped between them after it rains.',
          examples: [
            { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' },
            { input: 'height = [4,2,0,3,2,5]', output: '9' },
          ],
          approach:
            'Water above a bar is limited by the shorter of the tallest wall on its left and right. Use two pointers and track the maximum height seen from each side. Always advance the side with the smaller maximum, because that side is the bottleneck. The trapped amount is the side maximum minus the current bar.',
          code: `function trap(height) {
  let left = 0
  let right = height.length - 1
  let leftMax = 0
  let rightMax = 0
  let water = 0

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left])
      water += leftMax - height[left]
      left++
    } else {
      rightMax = Math.max(rightMax, height[right])
      water += rightMax - height[right]
      right--
    }
  }

  return water
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function trap(height: number[]): number {
  let left = 0
  let right = height.length - 1
  let leftMax = 0
  let rightMax = 0
  let water = 0

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left])
      water += leftMax - height[left]
      left++
    } else {
      rightMax = Math.max(rightMax, height[right])
      water += rightMax - height[right]
      right--
    }
  }

  return water
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int Trap(int[] height) {
  int left = 0;
  int right = height.Length - 1;
  int leftMax = 0;
  int rightMax = 0;
  int water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.Max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.Max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }

  return water;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def trap(height):
    left = 0
    right = len(height) - 1
    left_max = right_max = 0
    water = 0

    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1

    return water`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'The smaller side decides the water level — move that pointer inward.',
          pitfall: 'Do NOT move the pointer on the taller side — the water level is limited by the shorter side, so always move the shorter side pointer.',
          explanation:
            'Water can sit above a bar only if there are taller walls on both its left and right. The water level at any bar is limited by the shorter of those two walls — if one side is shorter, water spills over that side no matter how tall the other side is.\n\nWith two pointers starting at both ends, we track the tallest wall seen so far from the left (`leftMax`) and from the right (`rightMax`). We always process the side with the smaller current maximum, because that side is the bottleneck: the water level there is capped by its own side max, regardless of what is on the other side.\n\nIf `height[left] < height[right]`, we know the left side is the limiting side. We update `leftMax`, and any water trapped at `left` is `leftMax - height[left]`. Then we move `left` inward. The right side is symmetric.\n\nOne pass from both ends, O(n) time and O(1) space.',
          tests: [
            {
              label: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
              run: 'return trap([0,1,0,2,1,0,1,3,2,1,2,1])',
              expected: 6,
            },
            {
              label: 'height = [4,2,0,3,2,5]',
              run: 'return trap([4,2,0,3,2,5])',
              expected: 9,
            },
            {
              label: 'no walls, height = [1,2,3]',
              run: 'return trap([1,2,3])',
              expected: 0,
            },
          ],
        },
      ],
    },
    {
      name: 'Divide and Conquer',
      problems: [
        {
          id: 11,

            patternId: 'divide-and-conquer',
          title: 'Count Inversions',
          slug: 'count-inversions',
          difficulty: 'Pro',
          summary:
            'An inversion is a pair i < j where nums[i] > nums[j]. Count how many inversions the array contains.',
          examples: [
            { input: 'nums = [2,4,1,3,5]', output: '3' },
            { input: 'nums = [5,4,3,2,1]', output: '10' },
          ],
          approach:
            'Merge sort already compares elements across two sorted halves. Whenever an element from the right half is smaller than the next left element, it is smaller than every remaining element in the left half — that is a whole batch of inversions. Add that batch size during the merge and recurse.',
          code: `function countInversions(nums) {
  function mergeSort(array) {
    if (array.length <= 1) return { sorted: array, count: 0 }

    const mid = Math.floor(array.length / 2)
    const left = mergeSort(array.slice(0, mid))
    const right = mergeSort(array.slice(mid))

    let i = 0
    let j = 0
    let count = left.count + right.count
    const merged = []

    while (i < left.sorted.length && j < right.sorted.length) {
      if (left.sorted[i] <= right.sorted[j]) {
        merged.push(left.sorted[i++])
      } else {
        merged.push(right.sorted[j++])
        count += left.sorted.length - i
      }
    }

    while (i < left.sorted.length) merged.push(left.sorted[i++])
    while (j < right.sorted.length) merged.push(right.sorted[j++])

    return { sorted: merged, count }
  }

  return mergeSort(nums).count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function countInversions(nums: number[]): number {
  function mergeSort(array: number[]): { sorted: number[]; count: number } {
    if (array.length <= 1) return { sorted: array, count: 0 }

    const mid = Math.floor(array.length / 2)
    const left = mergeSort(array.slice(0, mid))
    const right = mergeSort(array.slice(mid))

    let i = 0
    let j = 0
    let count = left.count + right.count
    const merged: number[] = []

    while (i < left.sorted.length && j < right.sorted.length) {
      if (left.sorted[i] <= right.sorted[j]) {
        merged.push(left.sorted[i++])
      } else {
        merged.push(right.sorted[j++])
        count += left.sorted.length - i
      }
    }

    while (i < left.sorted.length) merged.push(left.sorted[i++])
    while (j < right.sorted.length) merged.push(right.sorted[j++])

    return { sorted: merged, count }
  }

  return mergeSort(nums).count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public long CountInversions(int[] nums) {
  var (_, count) = MergeSort(nums);
  return count;

  (int[] sorted, long count) MergeSort(int[] array) {
    if (array.Length <= 1) return (array, 0);

    int mid = array.Length / 2;
    int[] leftArray = array.Take(mid).ToArray();
    int[] rightArray = array.Skip(mid).ToArray();

    var (left, leftCount) = MergeSort(leftArray);
    var (right, rightCount) = MergeSort(rightArray);

    long count = leftCount + rightCount;
    int i = 0, j = 0;
    var merged = new List<int>();

    while (i < left.Length && j < right.Length) {
      if (left[i] <= right[j]) {
        merged.Add(left[i++]);
      } else {
        merged.Add(right[j++]);
        count += left.Length - i;
      }
    }

    while (i < left.Length) merged.Add(left[i++]);
    while (j < right.Length) merged.Add(right[j++]);

    return (merged.ToArray(), count);
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def count_inversions(nums):
    def merge_sort(array):
        if len(array) <= 1:
            return array, 0

        mid = len(array) // 2
        left, left_count = merge_sort(array[:mid])
        right, right_count = merge_sort(array[mid:])

        count = left_count + right_count
        i = j = 0
        merged = []

        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                j += 1
                count += len(left) - i

        merged.extend(left[i:])
        merged.extend(right[j:])
        return merged, count

    _, count = merge_sort(nums)
    return count`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(n)',
          takeaway: 'Count inversions for free during merge sort instead of checking every pair.',
          explanation:
            'Checking every pair i < j is O(n²). Merge sort gives us a smarter way: while merging two sorted halves, we naturally discover inversions across the halves.\n\nWhen merging, if the next element from the right half is smaller than the next element from the left half, then it is smaller than every remaining element in the left half (because the left half is sorted). That single right element therefore forms `len(left) - i` inversions — a whole batch at once.\n\nWe add that batch size to the count during each merge, and recurse on both halves. Inversions within each half are counted by the recursive calls; inversions across halves are counted during the merge.\n\nThis turns the problem into a merge sort with a small extra counter: O(n log n) time and O(n) space for the temporary arrays.',
          tests: [
            {
              label: 'nums = [2,4,1,3,5]',
              run: 'return countInversions([2,4,1,3,5])',
              expected: 3,
            },
            {
              label: 'descending nums = [5,4,3,2,1]',
              run: 'return countInversions([5,4,3,2,1])',
              expected: 10,
            },
            {
              label: 'already sorted nums = [1,2,3,4]',
              run: 'return countInversions([1,2,3,4])',
              expected: 0,
            },
          ],
        },
        {
          id: 12,

            patternId: 'divide-and-conquer',
          title: 'Reverse Pairs',
          slug: 'reverse-pairs',
          difficulty: 'Pro',
          summary:
            'Count pairs i < j where nums[i] > 2 * nums[j]. This is a stricter version of counting inversions.',
          examples: [
            { input: 'nums = [1,3,2,3,1]', output: '2' },
            { input: 'nums = [2,4,3,5,1]', output: '3' },
          ],
          approach:
            'Use merge sort again, but count before merging. For each element in the sorted left half, advance a pointer in the sorted right half while left > 2 * right. Because both halves are sorted, the pointer never moves backward. Add the pointer position to the count, then merge normally.',
          code: `function reversePairs(nums) {
  function mergeSort(array) {
    if (array.length <= 1) return { sorted: array, count: 0 }

    const mid = Math.floor(array.length / 2)
    const left = mergeSort(array.slice(0, mid))
    const right = mergeSort(array.slice(mid))

    let count = left.count + right.count
    let j = 0

    for (let i = 0; i < left.sorted.length; i++) {
      while (j < right.sorted.length && left.sorted[i] > 2 * right.sorted[j]) {
        j++
      }
      count += j
    }

    const merged = []
    let i = 0
    j = 0

    while (i < left.sorted.length && j < right.sorted.length) {
      if (left.sorted[i] <= right.sorted[j]) merged.push(left.sorted[i++])
      else merged.push(right.sorted[j++])
    }

    while (i < left.sorted.length) merged.push(left.sorted[i++])
    while (j < right.sorted.length) merged.push(right.sorted[j++])

    return { sorted: merged, count }
  }

  return mergeSort(nums).count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function reversePairs(nums: number[]): number {
  function mergeSort(array: number[]): { sorted: number[]; count: number } {
    if (array.length <= 1) return { sorted: array, count: 0 }

    const mid = Math.floor(array.length / 2)
    const left = mergeSort(array.slice(0, mid))
    const right = mergeSort(array.slice(mid))

    let count = left.count + right.count
    let j = 0

    for (let i = 0; i < left.sorted.length; i++) {
      while (j < right.sorted.length && left.sorted[i] > 2 * right.sorted[j]) {
        j++
      }
      count += j
    }

    const merged: number[] = []
    let i = 0
    j = 0

    while (i < left.sorted.length && j < right.sorted.length) {
      if (left.sorted[i] <= right.sorted[j]) merged.push(left.sorted[i++])
      else merged.push(right.sorted[j++])
    }

    while (i < left.sorted.length) merged.push(left.sorted[i++])
    while (j < right.sorted.length) merged.push(right.sorted[j++])

    return { sorted: merged, count }
  }

  return mergeSort(nums).count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int ReversePairs(int[] nums) {
  var (_, count) = MergeSort(nums);
  return (int)count;

  (int[] sorted, long count) MergeSort(int[] array) {
    if (array.Length <= 1) return (array, 0);

    int mid = array.Length / 2;
    int[] leftArray = array.Take(mid).ToArray();
    int[] rightArray = array.Skip(mid).ToArray();

    var (left, leftCount) = MergeSort(leftArray);
    var (right, rightCount) = MergeSort(rightArray);

    long count = leftCount + rightCount;
    int j = 0;

    for (int i = 0; i < left.Length; i++) {
      while (j < right.Length && (long)left[i] > 2L * right[j]) {
        j++;
      }
      count += j;
    }

    int[] merged = new int[left.Length + right.Length];
    int k = 0;
    i = 0;
    j = 0;
    while (i < left.Length && j < right.Length) {
      if (left[i] <= right[j]) merged[k++] = left[i++];
      else merged[k++] = right[j++];
    }
    while (i < left.Length) merged[k++] = left[i++];
    while (j < right.Length) merged[k++] = right[j++];

    return (merged, count);
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def reverse_pairs(nums):
    def merge_sort(array):
        if len(array) <= 1:
            return array, 0

        mid = len(array) // 2
        left, left_count = merge_sort(array[:mid])
        right, right_count = merge_sort(array[mid:])

        count = left_count + right_count
        j = 0

        for i in range(len(left)):
            while j < len(right) and left[i] > 2 * right[j]:
                j += 1
            count += j

        merged = []
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                j += 1
        merged.extend(left[i:])
        merged.extend(right[j:])
        return merged, count

    _, count = merge_sort(nums)
    return count`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(n)',
          takeaway: 'Sorted halves let one pointer count all valid partners in linear time.',
          explanation:
            'Reverse Pairs is Counting Inversions with a stricter condition: we need `nums[i] > 2 * nums[j]` instead of just `nums[i] > nums[j]`. The same merge-sort structure works.\n\nWhile merging two sorted halves, we first count cross-half pairs. For each element in the sorted left half, we advance a pointer through the sorted right half while `left > 2 * right`. Because the right half is sorted in ascending order, once `left <= 2 * right[j]`, every later right element is even larger, so the pointer never needs to move backward. The pointer position tells us exactly how many right elements form valid pairs with this left element.\n\nAfter counting, we merge the two sorted halves normally to keep the array sorted for the parent call.\n\nThe recursive calls handle pairs within each half; the counting loop handles pairs across halves. O(n log n) time and O(n) space.',
          tests: [
            {
              label: 'nums = [1,3,2,3,1]',
              run: 'return reversePairs([1,3,2,3,1])',
              expected: 2,
            },
            {
              label: 'nums = [2,4,3,5,1]',
              run: 'return reversePairs([2,4,3,5,1])',
              expected: 3,
            },
            {
              label: 'no reverse pairs, nums = [1,2,3]',
              run: 'return reversePairs([1,2,3])',
              expected: 0,
            },
          ],
        },
      ],
    },
  ],
}

export default arrays
