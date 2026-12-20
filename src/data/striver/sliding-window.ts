import type { StriverModule } from '../../types'

const slidingWindow: StriverModule = {
  id: 'sliding-window',
  name: 'Sliding Window & Two Pointers',
  emoji: '🪟',
  blurb: 'Grow and shrink a window to solve substring and subarray problems in linear time.',
  patterns: [
    {
      name: 'Sliding Window',
        description: "A sliding window maintains a contiguous subarray or substring that satisfies some condition. Grow the right edge until the condition breaks, then shrink the left edge to restore it. Each element enters and leaves at most once — O(n).",
        keyConcepts: ["Left and right window edges","Expand and shrink","Frequency map or running sum","O(n) time, O(k) space"],
      problems: [
        {
          id: 31,
          title: 'Longest Substring Without Repeating Characters',
          slug: 'longest-substring-without-repeating-characters',
          difficulty: 'Core',
          summary:
            'Given a string s, find the length of the longest substring that contains no repeated characters. A substring must be contiguous, so return its length rather than a count.',
          examples: [
            { input: 's = "abcabcbb"', output: '3' },
            { input: 's = "bbbbb"', output: '1' },
          ],
          approach:
            'Keep a window that never contains a duplicate, and use a Map to remember the last index where each character appeared. When the current character was already seen inside the window, jump the left edge just past that old copy; otherwise the window simply grows. Each index enters and leaves the window at most once, so the longest duplicate-free stretch is found in a single pass.',
          code: `function lengthOfLongestSubstring(s) {
  const lastIndex = new Map()
  let left = 0
  let best = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]

    if (lastIndex.has(ch) && lastIndex.get(ch) >= left) {
      left = lastIndex.get(ch) + 1
    }

    lastIndex.set(ch, right)
    best = Math.max(best, right - left + 1)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function lengthOfLongestSubstring(s: string): number {
  const lastIndex = new Map<string, number>()
  let left = 0
  let best = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]

    if (lastIndex.has(ch) && lastIndex.get(ch)! >= left) {
      left = lastIndex.get(ch)! + 1
    }

    lastIndex.set(ch, right)
    best = Math.max(best, right - left + 1)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LengthOfLongestSubstring(string s) {
  var lastIndex = new Dictionary<char, int>();
  int left = 0;
  int best = 0;

  for (int right = 0; right < s.Length; right++) {
    char ch = s[right];

    if (lastIndex.TryGetValue(ch, out var seen) && seen >= left) {
      left = seen + 1;
    }

    lastIndex[ch] = right;
    best = Math.Max(best, right - left + 1);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def length_of_longest_substring(s):
    last_index = {}
    left = 0
    best = 0

    for right in range(len(s)):
        ch = s[right]

        if ch in last_index and last_index[ch] >= left:
            left = last_index[ch] + 1

        last_index[ch] = right
        best = max(best, right - left + 1)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'A window is valid while every character has exactly one home inside it.',
          pitfall: 'Do NOT increment left by 1 when you find a duplicate — jump left directly to lastIndex[ch] + 1, otherwise the duplicate stays in the window.',
          explanation:
            'We want the longest contiguous stretch where every character appears at most once. A sliding window is ideal here because validity is monotonic: if a window is valid (no duplicates), shrinking it keeps it valid, and growing it might break validity by adding a duplicate.\n\nKeep two pointers, left and right, marking the current window. As right moves forward one character at a time, check whether that character has already been seen inside the current window. A hash map stores the most recent index of every character.\n\nIf s[right] was seen at an index i where i >= left, that duplicate is inside our window. To restore validity, jump left to i + 1 — just past the old copy. Everything between the old left and i is dropped, because keeping any of it would still contain the duplicate.\n\nIf the character was never seen, or was seen only before left, the window stays valid and simply grows.\n\nAfter adjusting left, record the new position of s[right] in the map, then update the best length with right - left + 1.\n\nEach character is added to the window once (right advances) and removed at most once (left advances), so the algorithm visits each character a constant number of times: O(n) time. The map holds at most the number of distinct characters (bounded by alphabet size), so O(1) space in practice.\n\nExample: s = "abcabcbb".\n- right=0 a: not seen. window [0,0], best 1.\n- right=1 b: not seen. window [0,1], best 2.\n- right=2 c: not seen. window [0,2], best 3.\n- right=3 a: seen at 0, which is >= left=0. Jump left to 1. window [1,3], best 3.\n- right=4 b: seen at 1, >= left=1. Jump left to 2. window [2,4], best 3.\n- right=5 c: seen at 2, >= left=2. Jump left to 3. window [3,5], best 3.\n- right=6 b: seen at 4, >= left=3. Jump left to 5. window [5,6], best 3.\n- right=7 b: seen at 6, >= left=5. Jump left to 7. window [7,7], best 3.\nAnswer: 3.',
          tests: [
            {
              label: 's = "abcabcbb"',
              run: 'return lengthOfLongestSubstring("abcabcbb")',
              expected: 3,
            },
            {
              label: 's = "bbbbb"',
              run: 'return lengthOfLongestSubstring("bbbbb")',
              expected: 1,
            },
            {
              label: 's = "pwwkew"',
              run: 'return lengthOfLongestSubstring("pwwkew")',
              expected: 3,
            },
            {
              label: 's = "" (empty string)',
              run: 'return lengthOfLongestSubstring("")',
              expected: 0,
            },
          ],
        },
        {
          id: 32,
          title: 'Maximum Points You Can Obtain from Cards',
          slug: 'maximum-points-you-can-obtain-from-cards-',
          difficulty: 'Core',
          summary:
            'You take exactly k cards from the two ends of a row, one card at a time from either end. Return the maximum score you can collect.',
          examples: [
            { input: 'cardPoints = [1,2,3,4,5,6,1], k = 3', output: '12' },
            { input: 'cardPoints = [2,2,2], k = 2', output: '4' },
          ],
          approach:
            'Taking k cards from the ends is the same as leaving behind one contiguous block of n - k cards in the middle. To maximise what you take, minimise the sum of that leftover block. Slide a fixed window of length n - k across the row and subtract its smallest sum from the total. When k equals n there is nothing to leave, so the answer is just the total.',
          code: `function maxScore(cardPoints, k) {
  const n = cardPoints.length
  const total = cardPoints.reduce((sum, value) => sum + value, 0)
  const leftSize = n - k

  if (leftSize === 0) return total

  let windowSum = 0
  for (let i = 0; i < leftSize; i++) {
    windowSum += cardPoints[i]
  }

  let minWindow = windowSum

  for (let i = leftSize; i < n; i++) {
    windowSum += cardPoints[i] - cardPoints[i - leftSize]
    minWindow = Math.min(minWindow, windowSum)
  }

  return total - minWindow
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maxScore(cardPoints: number[], k: number): number {
  const n = cardPoints.length
  const total = cardPoints.reduce((sum, value) => sum + value, 0)
  const leftSize = n - k

  if (leftSize === 0) return total

  let windowSum = 0
  for (let i = 0; i < leftSize; i++) {
    windowSum += cardPoints[i]
  }

  let minWindow = windowSum

  for (let i = leftSize; i < n; i++) {
    windowSum += cardPoints[i] - cardPoints[i - leftSize]
    minWindow = Math.min(minWindow, windowSum)
  }

  return total - minWindow
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MaxScore(int[] cardPoints, int k) {
  int n = cardPoints.Length;
  int total = cardPoints.Sum();
  int leftSize = n - k;

  if (leftSize == 0) return total;

  int windowSum = 0;
  for (int i = 0; i < leftSize; i++) {
    windowSum += cardPoints[i];
  }

  int minWindow = windowSum;

  for (int i = leftSize; i < n; i++) {
    windowSum += cardPoints[i] - cardPoints[i - leftSize];
    minWindow = Math.Min(minWindow, windowSum);
  }

  return total - minWindow;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def max_score(card_points, k):
    n = len(card_points)
    total = sum(card_points)
    left_size = n - k

    if left_size == 0:
        return total

    window_sum = sum(card_points[:left_size])
    min_window = window_sum

    for i in range(left_size, n):
        window_sum += card_points[i] - card_points[i - left_size]
        min_window = min(min_window, window_sum)

    return total - min_window`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Instead of choosing the cards to take, choose the contiguous block you leave behind.',
          explanation:
            'You must take exactly k cards, and each one comes from either the left end or the right end. If you take i cards from the left and k-i from the right, you are leaving behind a contiguous block of n - k cards in the middle.\n\nMaximizing the sum you take is equivalent to minimizing the sum you leave behind. So instead of trying all k+1 ways to split between left and right, just find the minimum-sum contiguous block of length n - k in the array.\n\nThat is a fixed-size sliding window problem:\n1. Compute the total sum of all cards.\n2. If n - k == 0, you take everything — return the total.\n3. Otherwise, compute the sum of the first window of length n - k.\n4. Slide the window one position at a time: add the new right element and subtract the element that fell off the left. Track the minimum window sum seen.\n5. Answer = total - min window sum.\n\nEach card enters and leaves the window exactly once, so O(n) time and O(1) extra space.\n\nExample: cardPoints = [1, 2, 3, 4, 5, 6, 1], k = 3, n = 7, so we leave behind 7 - 3 = 4 cards.\n- Total = 22.\n- Windows of length 4: [1,2,3,4] = 10, [2,3,4,5] = 14, [3,4,5,6] = 18, [4,5,6,1] = 16.\n- Min window = 10.\n- Answer = 22 - 10 = 12.',
          tests: [
            {
              label: 'cardPoints = [1,2,3,4,5,6,1], k = 3',
              run: 'return maxScore([1,2,3,4,5,6,1], 3)',
              expected: 12,
            },
            {
              label: 'cardPoints = [2,2,2], k = 2',
              run: 'return maxScore([2,2,2], 2)',
              expected: 4,
            },
            {
              label: 'k = 1, take the larger end',
              run: 'return maxScore([1,2,3,4,5], 1)',
              expected: 5,
            },
            {
              label: 'k = n, take every card',
              run: 'return maxScore([9,7,7,9,7,7,9], 7)',
              expected: 55,
            },
          ],
        },
        {
          id: 33,
          title: 'Max Consecutive Ones III',
          slug: 'max-consecutive-ones-iii',
          difficulty: 'Core',
          summary:
            'You may flip at most k zeros to ones in the binary array nums. Return the length of the longest run of consecutive ones you can create.',
          examples: [
            { input: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2', output: '6' },
            {
              input: 'nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3',
              output: '10',
            },
          ],
          approach:
            'Maintain a window that contains at most k zeros. When a new zero pushes the count past k, move the left edge forward until one zero drops out. The window then always represents a run we could turn entirely into ones with our flip budget. Its length is a candidate answer, and the largest such length wins.',
          code: `function longestOnes(nums, k) {
  let left = 0
  let zeros = 0
  let best = 0

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++

    while (zeros > k) {
      if (nums[left] === 0) zeros--
      left++
    }

    best = Math.max(best, right - left + 1)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function longestOnes(nums: number[], k: number): number {
  let left = 0
  let zeros = 0
  let best = 0

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++

    while (zeros > k) {
      if (nums[left] === 0) zeros--
      left++
    }

    best = Math.max(best, right - left + 1)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LongestOnes(int[] nums, int k) {
  int left = 0;
  int zeros = 0;
  int best = 0;

  for (int right = 0; right < nums.Length; right++) {
    if (nums[right] == 0) zeros++;

    while (zeros > k) {
      if (nums[left] == 0) zeros--;
      left++;
    }

    best = Math.Max(best, right - left + 1);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def longest_ones(nums, k):
    left = 0
    zeros = 0
    best = 0

    for right in range(len(nums)):
        if nums[right] == 0:
            zeros += 1

        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1

        best = max(best, right - left + 1)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'The window may hold at most k zeros — shrink only when the flip budget is spent.',
          explanation:
            'We want the longest subarray that can become all ones by flipping at most k zeros. A subarray can become all ones iff it contains at most k zeros — those are exactly the ones we flip.\n\nSo the problem becomes: find the longest subarray containing at most k zeros. This is a classic sliding window where validity (zeros <= k) is monotonic: shrinking a valid window keeps it valid.\n\nUse two pointers left and right. Move right forward, counting zeros. If the zero count exceeds k, move left forward until a zero leaves the window, bringing the count back to <= k. After each adjustment, the window [left, right] is valid, and its length right - left + 1 is a candidate for the answer.\n\nWhy does this find the optimum? For each right, we find the smallest left such that [left, right] is valid — that gives the longest valid window ending at right. Taking the maximum over all right gives the global optimum.\n\nEach index enters once (right advances) and leaves at most once (left advances), so O(n) time and O(1) space.\n\nExample: nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2.\n- Window expands with zeros counted. At right=5 (0-indexed), zeros=3 > k=2, so shrink: left moves past the first zero.\n- Continue. The best window found is length 6.',
          tests: [
            {
              label: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2',
              run: 'return longestOnes([1,1,1,0,0,0,1,1,1,1,0], 2)',
              expected: 6,
            },
            {
              label: 'nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], k = 3',
              run: 'return longestOnes([0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], 3)',
              expected: 10,
            },
            {
              label: 'k = 0, no flips allowed',
              run: 'return longestOnes([1,0,1,1,0], 0)',
              expected: 2,
            },
            {
              label: 'all zeros with k = 2',
              run: 'return longestOnes([0,0,0], 2)',
              expected: 2,
            },
          ],
        },
        {
          id: 34,
          title: 'Longest Repeating Character Replacement',
          slug: 'longest-repeating-character-replacement',
          difficulty: 'Pro',
          summary:
            'You can replace at most k characters in s with any uppercase letter. Return the length of the longest substring that can be made from a single repeated character.',
          examples: [
            { input: 's = "ABAB", k = 2', output: '4' },
            { input: 's = "AABABBA", k = 1', output: '4' },
          ],
          approach:
            'For any window, the cheapest fix is to repaint every character except the most frequent one. So a window is valid when its length minus the highest frequency inside it is at most k. Grow the right edge, and shrink the left only while that cost exceeds k. The best frequency can only rise, which keeps the check cheap and still yields the longest valid window.',
          code: `function characterReplacement(s, k) {
  const counts = new Map()
  let left = 0
  let maxFreq = 0
  let best = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    counts.set(ch, (counts.get(ch) || 0) + 1)
    maxFreq = Math.max(maxFreq, counts.get(ch))

    while (right - left + 1 - maxFreq > k) {
      const out = s[left]
      counts.set(out, counts.get(out) - 1)
      left++
    }

    best = Math.max(best, right - left + 1)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function characterReplacement(s: string, k: number): number {
  const counts = new Map<string, number>()
  let left = 0
  let maxFreq = 0
  let best = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    counts.set(ch, (counts.get(ch) ?? 0) + 1)
    maxFreq = Math.max(maxFreq, counts.get(ch)!)

    while (right - left + 1 - maxFreq > k) {
      const out = s[left]
      counts.set(out, (counts.get(out) ?? 0) - 1)
      left++
    }

    best = Math.max(best, right - left + 1)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int CharacterReplacement(string s, int k) {
  var counts = new Dictionary<char, int>();
  int left = 0;
  int maxFreq = 0;
  int best = 0;

  for (int right = 0; right < s.Length; right++) {
    char ch = s[right];
    counts[ch] = counts.GetValueOrDefault(ch, 0) + 1;
    maxFreq = Math.Max(maxFreq, counts[ch]);

    while (right - left + 1 - maxFreq > k) {
      char @out = s[left];
      counts[@out]--;
      left++;
    }

    best = Math.Max(best, right - left + 1);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def character_replacement(s, k):
    counts = {}
    left = 0
    max_freq = 0
    best = 0

    for right in range(len(s)):
        ch = s[right]
        counts[ch] = counts.get(ch, 0) + 1
        max_freq = max(max_freq, counts[ch])

        while right - left + 1 - max_freq > k:
            out = s[left]
            counts[out] -= 1
            left += 1

        best = max(best, right - left + 1)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'A window is k edits away from uniform when its length minus its top frequency is at most k.',
          explanation:
            'To make a window consist of a single repeated character using at most k replacements, keep the most frequent character in that window and replace everything else. The number of replacements needed is length - maxFrequency.\n\nSo a window is valid iff length - maxFreq <= k. As right grows, update the frequency of s[right] and track the maximum frequency seen so far (maxFreq).\n\nKey insight: maxFreq only needs to be the historical maximum, not the current window\'s maximum. If a character was very frequent earlier and left the window, maxFreq stays high, which makes the validity check length - maxFreq <= k slightly looser than strictly correct — but this only means we might keep a window that is technically invalid. That never causes us to miss a longer valid window, because we only care about the maximum length found. When the check fails, we shrink left until it passes again.\n\nEach character is added once and removed once: O(n) time. The map holds at most 26 uppercase letters: O(1) space.\n\nExample: s = "AABABBA", k = 1.\n- Window [0,0] A: maxFreq=1, length-maxFreq=0 <= 1. best=1.\n- Window [0,1] AA: maxFreq=2, 2-2=0 <= 1. best=2.\n- Window [0,2] AAB: maxFreq=2, 3-2=1 <= 1. best=3.\n- Window [0,3] AABA: maxFreq=3, 4-3=1 <= 1. best=4.\n- Window [0,4] AABAB: maxFreq=3, 5-3=2 > 1. Shrink left.\n- Eventually best = 4.',
          tests: [
            {
              label: 's = "ABAB", k = 2',
              run: 'return characterReplacement("ABAB", 2)',
              expected: 4,
            },
            {
              label: 's = "AABABBA", k = 1',
              run: 'return characterReplacement("AABABBA", 1)',
              expected: 4,
            },
            {
              label: 's = "A", k = 0',
              run: 'return characterReplacement("A", 0)',
              expected: 1,
            },
            {
              label: 's = "ABCDE", k = 1',
              run: 'return characterReplacement("ABCDE", 1)',
              expected: 2,
            },
          ],
        },
        {
          id: 35,
          title: 'Longest Substring With At Most K Distinct Characters',
          slug: 'longest-substring-with-at-most-k-distinct-characters',
          difficulty: 'Pro',
          summary:
            'Given a string s and an integer k, find the length of the longest substring that contains at most k distinct characters.',
          examples: [
            { input: 's = "eceba", k = 2', output: '3' },
            { input: 's = "aa", k = 1', output: '2' },
          ],
          approach:
            'Grow the window while it holds at most k distinct characters. A frequency Map tells you exactly when a new character makes the count k + 1; at that point move the left edge until one kind disappears and the map shrinks back to k. Each character is added and removed once, so the longest valid stretch is found in linear time.',
          code: `function lengthOfLongestSubstringKDistinct(s, k) {
  if (k === 0) return 0

  const counts = new Map()
  let left = 0
  let best = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    counts.set(ch, (counts.get(ch) || 0) + 1)

    while (counts.size > k) {
      const out = s[left]
      const next = counts.get(out) - 1

      if (next === 0) counts.delete(out)
      else counts.set(out, next)

      left++
    }

    best = Math.max(best, right - left + 1)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function lengthOfLongestSubstringKDistinct(s: string, k: number): number {
  if (k === 0) return 0

  const counts = new Map<string, number>()
  let left = 0
  let best = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    counts.set(ch, (counts.get(ch) ?? 0) + 1)

    while (counts.size > k) {
      const out = s[left]
      const next = (counts.get(out) ?? 0) - 1

      if (next === 0) counts.delete(out)
      else counts.set(out, next)

      left++
    }

    best = Math.max(best, right - left + 1)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LengthOfLongestSubstringKDistinct(string s, int k) {
  if (k == 0) return 0;

  var counts = new Dictionary<char, int>();
  int left = 0;
  int best = 0;

  for (int right = 0; right < s.Length; right++) {
    char ch = s[right];
    counts[ch] = counts.GetValueOrDefault(ch, 0) + 1;

    while (counts.Count > k) {
      char @out = s[left];
      int next = counts[@out] - 1;

      if (next == 0) counts.Remove(@out);
      else counts[@out] = next;

      left++;
    }

    best = Math.Max(best, right - left + 1);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def length_of_longest_substring_k_distinct(s, k):
    if k == 0:
        return 0

    counts = {}
    left = 0
    best = 0

    for right in range(len(s)):
        ch = s[right]
        counts[ch] = counts.get(ch, 0) + 1

        while len(counts) > k:
            out = s[left]
            counts[out] -= 1
            if counts[out] == 0:
                del counts[out]
            left += 1

        best = max(best, right - left + 1)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(k)',
          takeaway: 'A frequency map is the window’s memory — delete a key only when its count hits zero.',
          explanation:
            'We want the longest substring containing no more than k distinct characters. As right expands, add s[right] to a frequency map. When the map holds more than k keys, the window has too many distinct characters — shrink from the left until one character\u2019s count drops to zero and is removed from the map.\n\nAfter each shrink phase, the window [left, right] contains at most k distinct characters, so its length is a candidate answer. Track the maximum.\n\nEach character enters the map once (right advances) and is removed at most once (left advances and count hits zero), so O(n) time. The map holds at most k+1 entries during the brief moment before a shrink: O(k) space.\n\nExample: s = "eceba", k = 2.\n- right=0 e: counts={e:1}, size=1 <= 2. best=1.\n- right=1 c: counts={e:1,c:1}, size=2 <= 2. best=2.\n- right=2 e: counts={e:2,c:1}, size=2 <= 2. best=3.\n- right=3 b: counts={e:2,c:1,b:1}, size=3 > 2. Shrink: remove e at left=0 (count e:1), still size=3. left=1. Remove c at left=1 (count c:0, delete). size=2. left=2. Window [2,3] eb, best=3.\n- right=4 a: counts={e:1,b:1,a:1}, size=3 > 2. Shrink: remove e at left=2. left=3. Window [3,4] ba, best=3.\nAnswer: 3.',
          tests: [
            {
              label: 's = "eceba", k = 2',
              run: 'return lengthOfLongestSubstringKDistinct("eceba", 2)',
              expected: 3,
            },
            {
              label: 's = "aa", k = 1',
              run: 'return lengthOfLongestSubstringKDistinct("aa", 1)',
              expected: 2,
            },
            {
              label: 's = "abc", k = 0',
              run: 'return lengthOfLongestSubstringKDistinct("abc", 0)',
              expected: 0,
            },
            {
              label: 's = "abc", k = 3',
              run: 'return lengthOfLongestSubstringKDistinct("abc", 3)',
              expected: 3,
            },
          ],
        },
        {
          id: 36,
          title: 'Minimum Window Substring',
          slug: 'minimum-window-substring-',
          difficulty: 'Pro',
          summary:
            'Given strings s and t, return the smallest substring of s that contains every character of t, including duplicates. If no such window exists, return an empty string.',
          examples: [
            { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
            { input: 's = "a", t = "a"', output: '"a"' },
          ],
          approach:
            'Keep two maps: how much of each character t needs, and how much the current window holds. The window becomes valid when every needed character reaches its required count. Once valid, record its length and shrink from the left until it stops being valid, which is exactly how you find the smallest valid window ending at that point. The best recording across all right edges is the answer.',
          code: `function minWindow(s, t) {
  if (t.length === 0 || t.length > s.length) return ''

  const need = new Map()
  for (const ch of t) {
    need.set(ch, (need.get(ch) || 0) + 1)
  }

  const window = new Map()
  const required = need.size
  let have = 0
  let left = 0
  let bestStart = 0
  let bestLength = Infinity

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]

    if (need.has(ch)) {
      window.set(ch, (window.get(ch) || 0) + 1)
      if (window.get(ch) === need.get(ch)) have++
    }

    while (have === required) {
      if (right - left + 1 < bestLength) {
        bestLength = right - left + 1
        bestStart = left
      }

      const out = s[left]

      if (need.has(out)) {
        window.set(out, window.get(out) - 1)
        if (window.get(out) < need.get(out)) have--
      }

      left++
    }
  }

  return bestLength === Infinity ? '' : s.slice(bestStart, bestStart + bestLength)
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function minWindow(s: string, t: string): string {
  if (t.length === 0 || t.length > s.length) return ''

  const need = new Map<string, number>()
  for (const ch of t) {
    need.set(ch, (need.get(ch) ?? 0) + 1)
  }

  const window = new Map<string, number>()
  const required = need.size
  let have = 0
  let left = 0
  let bestStart = 0
  let bestLength = Infinity

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]

    if (need.has(ch)) {
      window.set(ch, (window.get(ch) ?? 0) + 1)
      if (window.get(ch) === need.get(ch)) have++
    }

    while (have === required) {
      if (right - left + 1 < bestLength) {
        bestLength = right - left + 1
        bestStart = left
      }

      const out = s[left]

      if (need.has(out)) {
        window.set(out, (window.get(out) ?? 0) - 1)
        if (window.get(out)! < need.get(out)!) have--
      }

      left++
    }
  }

  return bestLength === Infinity ? '' : s.slice(bestStart, bestStart + bestLength)
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public string MinWindow(string s, string t) {
  if (t.Length == 0 || t.Length > s.Length) return "";

  var need = new Dictionary<char, int>();
  foreach (char ch in t) {
    need[ch] = need.GetValueOrDefault(ch, 0) + 1;
  }

  var window = new Dictionary<char, int>();
  int required = need.Count;
  int have = 0;
  int left = 0;
  int bestStart = 0;
  int bestLength = int.MaxValue;

  for (int right = 0; right < s.Length; right++) {
    char ch = s[right];

    if (need.ContainsKey(ch)) {
      window[ch] = window.GetValueOrDefault(ch, 0) + 1;
      if (window[ch] == need[ch]) have++;
    }

    while (have == required) {
      if (right - left + 1 < bestLength) {
        bestLength = right - left + 1;
        bestStart = left;
      }

      char @out = s[left];

      if (need.ContainsKey(@out)) {
        window[@out]--;
        if (window[@out] < need[@out]) have--;
      }

      left++;
    }
  }

  return bestLength == int.MaxValue ? "" : s.Substring(bestStart, bestLength);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def min_window(s, t):
    if not t or len(t) > len(s):
        return ""

    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1

    window = {}
    required = len(need)
    have = 0
    left = 0
    best_start = 0
    best_length = float('inf')

    for right in range(len(s)):
        ch = s[right]

        if ch in need:
            window[ch] = window.get(ch, 0) + 1
            if window[ch] == need[ch]:
                have += 1

        while have == required:
            if right - left + 1 < best_length:
                best_length = right - left + 1
                best_start = left

            out = s[left]

            if out in need:
                window[out] -= 1
                if window[out] < need[out]:
                    have -= 1

            left += 1

    if best_length == float('inf'):
        return ""
    return s[best_start:best_start + best_length]`,
              runnable: false,
            },
          ],
          time: 'O(n + m)',
          space: 'O(m)',
          takeaway: 'Expand until the window is valid, then contract until it breaks — the last valid shrink is the tightest fit.',
          explanation:
            'We need the smallest window in s that contains all characters of t with at least their required frequencies. Use two hash maps: need (character → required count from t) and window (character → count inside current window).\n\nA counter have tracks how many distinct characters have reached their required count in the window. When have == required (all distinct characters satisfied), the window is valid.\n\nAs right expands, add s[right] to window if it is a needed character. When a character\u2019s window count exactly matches its need count, increment have.\n\nOnce valid, record the window length if it is better, then shrink from the left: remove s[left] from window. If removing it drops below the needed count, decrement have and the window is no longer valid — stop shrinking and continue expanding right.\n\nEach character enters and leaves the window at most once: O(n + m) time. Maps hold at most the distinct characters of t: O(m) space.\n\nExample: s = "ADOBECODEBANC", t = "ABC".\n- Expand until window has A, B, C: "ADOBEC" (length 6). Valid. Record.\n- Shrink: remove A — no longer valid (have drops).\n- Expand again... eventually find "BANC" (length 4).\nAnswer: "BANC".',
          tests: [
            {
              label: 's = "ADOBECODEBANC", t = "ABC"',
              run: 'return minWindow("ADOBECODEBANC", "ABC")',
              expected: 'BANC',
            },
            {
              label: 's = "a", t = "a"',
              run: 'return minWindow("a", "a")',
              expected: 'a',
            },
            {
              label: 't longer than s',
              run: 'return minWindow("a", "aa")',
              expected: '',
            },
            {
              label: 's = "ab", t = "b"',
              run: 'return minWindow("ab", "b")',
              expected: 'b',
            },
          ],
        },
      ],
    },
    {
      name: 'Counting Windows',
      problems: [
        {
          id: 37,

            patternId: 'counting-windows',
          title: 'Number of Substrings Containing All Three Characters',
          slug: 'number-of-substrings-containing-all-three-characters',
          difficulty: 'Core',
          summary:
            'Count how many substrings of s contain at least one a, one b and one c. A substring is any contiguous slice of s.',
          examples: [
            { input: 's = "abcabc"', output: '10' },
            { input: 's = "aaacb"', output: '3' },
          ],
          approach:
            'For each position, remember the last place a, b and c were seen. Any substring ending here is complete when it starts at or before the earliest of those three last positions. That gives earliest + 1 valid substrings ending at the current index. Summing this over every index counts each substring exactly once.',
          code: `function numberOfSubstrings(s) {
  let count = 0
  const last = { a: -1, b: -1, c: -1 }

  for (let i = 0; i < s.length; i++) {
    last[s[i]] = i
    const earliest = Math.min(last.a, last.b, last.c)
    if (earliest !== -1) count += earliest + 1
  }

  return count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function numberOfSubstrings(s: string): number {
  let count = 0
  const last: Record<string, number> = { a: -1, b: -1, c: -1 }

  for (let i = 0; i < s.length; i++) {
    last[s[i]] = i
    const earliest = Math.min(last.a, last.b, last.c)
    if (earliest !== -1) count += earliest + 1
  }

  return count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int NumberOfSubstrings(string s) {
  int count = 0;
  var last = new Dictionary<char, int> { { 'a', -1 }, { 'b', -1 }, { 'c', -1 } };

  for (int i = 0; i < s.Length; i++) {
    last[s[i]] = i;
    int earliest = Math.Min(last['a'], Math.Min(last['b'], last['c']));
    if (earliest != -1) count += earliest + 1;
  }

  return count;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def number_of_substrings(s):
    count = 0
    last = {'a': -1, 'b': -1, 'c': -1}

    for i in range(len(s)):
        last[s[i]] = i
        earliest = min(last['a'], last['b'], last['c'])
        if earliest != -1:
            count += earliest + 1

    return count`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'The rarest character sets the deadline — every start before its last position forms a valid substring.',
          explanation:
            'For a substring ending at index i to contain all three characters a, b, and c, its start must be at or before the last occurrence of each character. The most restrictive of these is the earliest (smallest) last position among a, b, and c.\n\nSo for each index i, track the last index where a, b, and c were seen. If all three have been seen at least once, then any substring starting at index 0, 1, ..., earliest and ending at i contains all three characters. That gives earliest + 1 valid substrings ending at i.\n\nSum over all i to get the total count. Each substring is counted exactly once (at its ending index).\n\nO(n) time, O(1) space (only 3 last positions stored).\n\nExample: s = "abcabc".\n- i=0 a: last={a:0,b:-1,c:-1}, earliest=-1, count=0.\n- i=1 b: last={a:0,b:1,c:-1}, earliest=-1, count=0.\n- i=2 c: last={a:0,b:1,c:2}, earliest=0, count += 0+1 = 1. Substring abc.\n- i=3 a: last={a:3,b:1,c:2}, earliest=1, count += 1+1 = 2. Substrings abca, bca.\n- i=4 b: last={a:3,b:4,c:2}, earliest=2, count += 2+1 = 3. Substrings abcab, bcab, cab.\n- i=5 c: last={a:3,b:4,c:5}, earliest=3, count += 3+1 = 4. Substrings ending at 5 starting at 0,1,2,3.\nTotal: 1+2+3+4 = 10.',
          tests: [
            {
              label: 's = "abcabc"',
              run: 'return numberOfSubstrings("abcabc")',
              expected: 10,
            },
            {
              label: 's = "aaacb"',
              run: 'return numberOfSubstrings("aaacb")',
              expected: 3,
            },
            {
              label: 's = "abc"',
              run: 'return numberOfSubstrings("abc")',
              expected: 1,
            },
            {
              label: 's = "ab" (missing c)',
              run: 'return numberOfSubstrings("ab")',
              expected: 0,
            },
          ],
        },
        {
          id: 38,

            patternId: 'counting-windows',
          title: 'Binary Subarrays With Sum',
          slug: 'binary-subarrays-with-sum',
          difficulty: 'Core',
          summary:
            'Count the subarrays of the binary array nums whose sum equals goal. Subarrays are contiguous and may overlap.',
          examples: [
            { input: 'nums = [1,0,1,0,1], goal = 2', output: '4' },
            { input: 'nums = [0,0,0,0,0], goal = 0', output: '15' },
          ],
          approach:
            'First count subarrays with sum at most x, which is easy with a sliding window because every value is 0 or 1. The number with sum exactly goal is atMost(goal) minus atMost(goal - 1). A negative target has no valid window, so atMost returns zero. Each call is linear, so the whole answer is linear.',
          code: `function numSubarraysWithSum(nums, goal) {
  function atMost(target) {
    if (target < 0) return 0

    let left = 0
    let sum = 0
    let count = 0

    for (let right = 0; right < nums.length; right++) {
      sum += nums[right]

      while (sum > target) {
        sum -= nums[left]
        left++
      }

      count += right - left + 1
    }

    return count
  }

  return atMost(goal) - atMost(goal - 1)
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function numSubarraysWithSum(nums: number[], goal: number): number {
  function atMost(target: number): number {
    if (target < 0) return 0

    let left = 0
    let sum = 0
    let count = 0

    for (let right = 0; right < nums.length; right++) {
      sum += nums[right]

      while (sum > target) {
        sum -= nums[left]
        left++
      }

      count += right - left + 1
    }

    return count
  }

  return atMost(goal) - atMost(goal - 1)
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int NumSubarraysWithSum(int[] nums, int goal) {
  int AtMost(int target) {
    if (target < 0) return 0;

    int left = 0;
    int sum = 0;
    int count = 0;

    for (int right = 0; right < nums.Length; right++) {
      sum += nums[right];

      while (sum > target) {
        sum -= nums[left];
        left++;
      }

      count += right - left + 1;
    }

    return count;
  }

  return AtMost(goal) - AtMost(goal - 1);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def num_subarrays_with_sum(nums, goal):
    def at_most(target):
        if target < 0:
            return 0

        left = 0
        sum = 0
        count = 0

        for right in range(len(nums)):
            sum += nums[right]

            while sum > target:
                sum -= nums[left]
                left += 1

            count += right - left + 1

        return count

    return at_most(goal) - at_most(goal - 1)`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Exact counts come from the difference of two at-most counts.',
          explanation:
            'Counting subarrays with sum exactly equal to goal directly is tricky. But counting subarrays with sum at most x is easy with a sliding window because all values are non-negative (0 or 1): as right expands, the sum only grows, so when it exceeds x, shrink from the left until it is <= x again. For each right, every subarray ending at right and starting anywhere in [left, right] has sum <= x, contributing right - left + 1 subarrays.\n\nThe key identity: count(exactly goal) = count(at most goal) - count(at most goal - 1). Everything with sum <= goal but not <= goal-1 must have sum exactly goal.\n\nRun the at-most window twice (once for goal, once for goal-1) and subtract. Each run is O(n), so total O(n) time and O(1) space.\n\nExample: nums = [1,0,1,0,1], goal = 2.\n- atMost(2): counts subarrays with sum 0, 1, or 2.\n- atMost(1): counts subarrays with sum 0 or 1.\n- Difference = subarrays with sum exactly 2 = 4.',
          tests: [
            {
              label: 'nums = [1,0,1,0,1], goal = 2',
              run: 'return numSubarraysWithSum([1,0,1,0,1], 2)',
              expected: 4,
            },
            {
              label: 'nums = [0,0,0,0,0], goal = 0',
              run: 'return numSubarraysWithSum([0,0,0,0,0], 0)',
              expected: 15,
            },
            {
              label: 'nums = [1,1,1], goal = 2',
              run: 'return numSubarraysWithSum([1,1,1], 2)',
              expected: 2,
            },
            {
              label: 'single zero, goal = 1',
              run: 'return numSubarraysWithSum([0], 1)',
              expected: 0,
            },
          ],
        },
        {
          id: 39,

            patternId: 'counting-windows',
          title: 'Count number of Nice subarrays',
          slug: 'count-number-of-nice-subarrays',
          difficulty: 'Pro',
          summary:
            'A subarray is nice when it contains exactly k odd numbers. Count how many nice subarrays nums has.',
          examples: [
            { input: 'nums = [1,1,2,1,1], k = 3', output: '2' },
            { input: 'nums = [2,4,6], k = 1', output: '0' },
          ],
          approach:
            'Replace every odd number with 1 and every even number with 0, so a subarray with exactly k odds becomes a subarray with sum k. Sweep left to right while holding a running prefix sum of odd counts. If the prefix k steps earlier exists, the slice between them is nice, so add how many times that earlier prefix has appeared.',
          code: `function numberOfSubarrays(nums, k) {
  const counts = new Map()
  counts.set(0, 1)

  let prefix = 0
  let result = 0

  for (const num of nums) {
    prefix += num % 2

    if (counts.has(prefix - k)) {
      result += counts.get(prefix - k)
    }

    counts.set(prefix, (counts.get(prefix) || 0) + 1)
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function numberOfSubarrays(nums: number[], k: number): number {
  const counts = new Map<number, number>()
  counts.set(0, 1)

  let prefix = 0
  let result = 0

  for (const num of nums) {
    prefix += num % 2

    if (counts.has(prefix - k)) {
      result += counts.get(prefix - k)!
    }

    counts.set(prefix, (counts.get(prefix) ?? 0) + 1)
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int NumberOfSubarrays(int[] nums, int k) {
  var counts = new Dictionary<int, int> { { 0, 1 } };
  int prefix = 0;
  int result = 0;

  foreach (int num in nums) {
    prefix += num % 2;

    int need = prefix - k;
    if (counts.TryGetValue(need, out var freq)) result += freq;

    counts[prefix] = counts.GetValueOrDefault(prefix, 0) + 1;
  }

  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def number_of_subarrays(nums, k):
    counts = {0: 1}
    prefix = 0
    result = 0

    for num in nums:
        prefix += num % 2

        need = prefix - k
        result += counts.get(need, 0)

        counts[prefix] = counts.get(prefix, 0) + 1

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Parity is all that matters — turn odds into ones and reuse the prefix-sum trick.',
          explanation:
            'A subarray is nice if it contains exactly k odd numbers. Replace each odd number with 1 and each even number with 0. Then a subarray is nice iff its transformed sum equals k.\n\nNow count subarrays with sum k using prefix sums. As we sweep left to right, maintain prefix = number of odds seen so far. For a subarray ending at the current position to have sum k, some earlier prefix must equal prefix - k. The number of such earlier prefixes is the count we need.\n\nSeed the frequency map with {0: 1} (the empty prefix before index 0). For each element, update prefix, look up prefix - k in the map, add its frequency to the result, then record the current prefix.\n\nO(n) time, O(n) space for the prefix frequency map.\n\nExample: nums = [1,1,2,1,1], k = 3.\nTransformed: [1,1,0,1,1].\n- prefix=1: need 1-3=-2, not seen. counts={0:1, 1:1}.\n- prefix=2: need 2-3=-1, not seen. counts={0:1,1:1,2:1}.\n- prefix=2 (num=2 is even): need -1, not seen. counts={0:1,1:1,2:2}.\n- prefix=3: need 0, seen once → result=1. counts={0:1,1:1,2:2,3:1}.\n- prefix=4: need 1, seen once → result=2. counts={0:1,1:1,2:2,3:1,4:1}.\nAnswer: 2.',
          tests: [
            {
              label: 'nums = [1,1,2,1,1], k = 3',
              run: 'return numberOfSubarrays([1,1,2,1,1], 3)',
              expected: 2,
            },
            {
              label: 'nums = [2,4,6], k = 1',
              run: 'return numberOfSubarrays([2,4,6], 1)',
              expected: 0,
            },
            {
              label: 'nums = [2,2,2,1,2,2,1,2,2,2], k = 2',
              run: 'return numberOfSubarrays([2,2,2,1,2,2,1,2,2,2], 2)',
              expected: 16,
            },
            {
              label: 'nums = [2,2], k = 0',
              run: 'return numberOfSubarrays([2,2], 0)',
              expected: 3,
            },
          ],
        },
      ],
    },
  ],
}

export default slidingWindow
