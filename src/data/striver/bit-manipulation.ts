import type { StriverModule } from '../../types'

const bitManipulation: StriverModule = {
  id: 'bit-manipulation',
  name: 'Bit Manipulation',
  emoji: '🔌',
  blurb: 'Trade memory for speed with maps, sets, prefix sums and XOR tricks.',
  patterns: [
    {
      name: 'Bit Manipulation',
        description: "Bit manipulation operates on individual bits using operators like AND, OR, XOR, NOT, and shifts. XOR cancels pairs (a ^ a = 0), isolates bits, and enables O(1) space tricks like finding the single non-repeating element.",
        keyConcepts: ["XOR, AND, OR, NOT","Left and right shift","XOR cancels pairs","Bit masking","O(1) space tricks"],
      problems: [
        {
          id: 18,
          title: 'Single Number',
          slug: 'single-number',
          difficulty: 'Basic',
          summary:
            'Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.',
          examples: [
            { input: 'nums = [2,2,1]', output: '1' },
            { input: 'nums = [4,1,2,1,2]', output: '4' },
          ],
          approach:
            'XOR of a number with itself is 0, and XOR with 0 is the number itself. XORing all elements cancels every pair, leaving only the unique element.',
          code: `function singleNumber(nums) {
  let result = 0
  for (const num of nums) result ^= num
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function singleNumber(nums: number[]): number {
  let result = 0
  for (const num of nums) result ^= num
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int SingleNumber(int[] nums) {
  int result = 0;
  foreach (int num in nums) result ^= num;
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def single_number(nums):
    result = 0
    for num in nums:
        result ^= num
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'XOR cancels every pair, leaving only the odd one out.',
          tests: [
            { label: 'nums = [2,2,1]', run: 'return singleNumber([2,2,1])', expected: 1 },
            { label: 'nums = [4,1,2,1,2]', run: 'return singleNumber([4,1,2,1,2])', expected: 4 },
            { label: 'nums = [1]', run: 'return singleNumber([1])', expected: 1 },
          ],
        },
        {
          id: 178,
          title: 'Single Number - III',
          slug: 'single-number---iii',
          difficulty: 'Pro',
          summary:
            'Given an array nums where every element appears exactly twice except two elements that appear only once. Find the two elements that appear only once.',
          examples: [
            { input: 'nums = [1,2,1,3,2,5]', output: '[3,5]' },
            { input: 'nums = [-1,0]', output: '[-1,0]' },
          ],
          approach:
            'XOR every number to get xor = a ^ b where a and b are the two unique numbers. Pick any set bit of xor (e.g., xor & -xor) to partition the numbers into two groups: those with that bit set and those without. XOR within each group cancels pairs and leaves one unique number per group.',
          code: `function singleNumberThree(nums) {
  let xor = 0
  for (const num of nums) xor ^= num
  const diff = xor & -xor
  let result = [0, 0]
  for (const num of nums) {
    if (num & diff) result[0] ^= num
    else result[1] ^= num
  }
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function singleNumberThree(nums: number[]): number[] {
  let xor = 0
  for (const num of nums) xor ^= num
  const diff = xor & -xor
  let result = [0, 0]
  for (const num of nums) {
    if (num & diff) result[0] ^= num
    else result[1] ^= num
  }
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] SingleNumber(int[] nums) {
  int xor = 0;
  foreach (int num in nums) xor ^= num;
  int diff = xor & -xor;
  int[] result = new int[2];
  foreach (int num in nums) {
    if ((num & diff) != 0) result[0] ^= num;
    else result[1] ^= num;
  }
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def single_number_three(nums):
    xor = 0
    for num in nums:
        xor ^= num
    diff = xor & -xor
    result = [0, 0]
    for num in nums:
        if num & diff:
            result[0] ^= num
        else:
            result[1] ^= num
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'XOR cancels pairs; splitting by a differing bit separates the two uniques.',
          tests: [
            { label: 'nums = [1,2,1,3,2,5]', run: 'return singleNumberThree([1,2,1,3,2,5]).sort((a,b)=>a-b)', expected: [3,5] },
            { label: 'nums = [-1,0]', run: 'return singleNumberThree([-1,0]).sort((a,b)=>a-b)', expected: [-1,0] },
            { label: 'nums = [1,2,3,1,3,4]', run: 'return singleNumberThree([1,2,3,1,3,4]).sort((a,b)=>a-b)', expected: [2,4] },
          ],
        },
        {
          id: 179,
          title: 'Find the repeating and missing number',
          slug: 'find-the-repeating-and-missing-number',
          difficulty: 'Core',
          summary:
            'Given an array nums containing n numbers from 1 to n with one duplicate and one missing, find both. Return [duplicate, missing].',
          examples: [
            { input: 'nums = [3,1,2,5,3]', output: '[3,4]' },
            { input: 'nums = [1,2,2,4]', output: '[2,3]' },
          ],
          approach:
            'XOR all array elements with all numbers 1..n. The result is missing XOR duplicate. Pick any set bit; split the array and range values by that bit. XOR each side: one side gets one unique number, the other side gets the other. Count occurrences of each candidate in the original array to identify which is repeated.',
          code: `function findRepeatingAndMissing(nums) {
  const n = nums.length
  let xor = 0
  for (let i = 0; i < n; i++) xor ^= nums[i] ^ (i + 1)
  const bit = xor & -xor
  let groupA = 0
  let groupB = 0
  for (let i = 0; i < n; i++) {
    if (nums[i] & bit) groupA ^= nums[i]
    else groupB ^= nums[i]
    if ((i + 1) & bit) groupA ^= i + 1
    else groupB ^= i + 1
  }
  let countA = 0
  for (const num of nums) if (num === groupA) countA++
  return countA > 1 ? [groupA, groupB] : [groupB, groupA]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findRepeatingAndMissing(nums: number[]): number[] {
  const n = nums.length
  let xor = 0
  for (let i = 0; i < n; i++) xor ^= nums[i] ^ (i + 1)
  const bit = xor & -xor
  let groupA = 0
  let groupB = 0
  for (let i = 0; i < n; i++) {
    if (nums[i] & bit) groupA ^= nums[i]
    else groupB ^= nums[i]
    if ((i + 1) & bit) groupA ^= i + 1
    else groupB ^= i + 1
  }
  let countA = 0
  for (const num of nums) if (num === groupA) countA++
  return countA > 1 ? [groupA, groupB] : [groupB, groupA]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] FindRepeatingAndMissing(int[] nums) {
  int n = nums.Length;
  int xor = 0;
  for (int i = 0; i < n; i++) xor ^= nums[i] ^ (i + 1);
  int bit = xor & -xor;
  int groupA = 0, groupB = 0;
  for (int i = 0; i < n; i++) {
    if ((nums[i] & bit) != 0) groupA ^= nums[i];
    else groupB ^= nums[i];
    if (((i + 1) & bit) != 0) groupA ^= (i + 1);
    else groupB ^= (i + 1);
  }
  int countA = 0;
  foreach (int num in nums) if (num == groupA) countA++;
  return countA > 1 ? new int[] { groupA, groupB } : new int[] { groupB, groupA };
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_repeating_and_missing(nums):
    n = len(nums)
    xor = 0
    for i in range(n):
        xor ^= nums[i] ^ (i + 1)
    bit = xor & -xor
    group_a = group_b = 0
    for i in range(n):
        if nums[i] & bit:
            group_a ^= nums[i]
        else:
            group_b ^= nums[i]
        if (i + 1) & bit:
            group_a ^= i + 1
        else:
            group_b ^= i + 1
    count_a = nums.count(group_a)
    return [group_a, group_b] if count_a > 1 else [group_b, group_a]`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'XOR cancels every pair; one differing bit splits the suspects.',
          tests: [
            { label: 'nums = [3,1,2,5,3]', run: 'return findRepeatingAndMissing([3,1,2,5,3])', expected: [3,4] },
            { label: 'nums = [1,2,2,4]', run: 'return findRepeatingAndMissing([1,2,2,4])', expected: [2,3] },
            { label: 'nums = [2,2]', run: 'return findRepeatingAndMissing([2,2])', expected: [2,1] },
          ],
        },
      ],
    },
  ],
}

export default bitManipulation