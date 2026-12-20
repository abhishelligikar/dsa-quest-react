import type { StriverModule } from '../../types'

const strings: StriverModule = {
  id: 'strings',
  name: 'Strings',
  emoji: '🔤',
  blurb: 'Pattern matching with rolling hashes, Z-arrays and KMP.',
  patterns: [
    {
      name: 'String Matching',
        description: "String matching finds occurrences of a pattern in a text. Rabin-Karp uses rolling hashes for O(1) window slides. Z-array and KMP precompute information about the pattern to skip redundant comparisons, achieving O(n + m) time.",
        keyConcepts: ["Rolling hash","Z-array","KMP failure function / LPS","O(n + m) time","Collision verification"],
      problems: [
        {
          id: 171,
          title: 'Rabin Karp Algorithm',
          slug: 'rabin-karp-algorithm',
          difficulty: 'Pro',
          summary:
            'Given a text and a pattern, find every starting index where the pattern occurs in the text. Return an empty array when there is no match.',
          examples: [
            { input: 'text = "abracadabra", pattern = "abra"', output: '[0, 7]' },
            { input: 'text = "hello", pattern = "ll"', output: '[2]' },
          ],
          approach:
            'Hash the pattern and the first window of the text using a polynomial rolling hash. Slide the window one character at a time by removing the outgoing contribution and adding the incoming one in O(1). When the hashes match, compare the actual characters to rule out a collision, then record the starting index.',
          code: `function rabinKarp(text, pattern) {
  if (pattern.length === 0 || pattern.length > text.length) return []

  const base = 256
  const mod = 101
  const m = pattern.length
  const n = text.length
  const h = Math.pow(base, m - 1) % mod

  let patternHash = 0
  let windowHash = 0

  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % mod
    windowHash = (windowHash * base + text.charCodeAt(i)) % mod
  }

  const result = []

  for (let i = 0; i <= n - m; i++) {
    if (patternHash === windowHash && text.slice(i, i + m) === pattern) {
      result.push(i)
    }

    if (i < n - m) {
      windowHash =
        ((windowHash - text.charCodeAt(i) * h) * base + text.charCodeAt(i + m)) %
        mod
      if (windowHash < 0) windowHash += mod
    }
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function rabinKarp(text: string, pattern: string): number[] {
  if (pattern.length === 0 || pattern.length > text.length) return []

  const base = 256
  const mod = 101
  const m = pattern.length
  const n = text.length
  const h = Math.pow(base, m - 1) % mod

  let patternHash = 0
  let windowHash = 0

  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % mod
    windowHash = (windowHash * base + text.charCodeAt(i)) % mod
  }

  const result: number[] = []

  for (let i = 0; i <= n - m; i++) {
    if (patternHash === windowHash && text.slice(i, i + m) === pattern) {
      result.push(i)
    }

    if (i < n - m) {
      windowHash =
        ((windowHash - text.charCodeAt(i) * h) * base + text.charCodeAt(i + m)) %
        mod
      if (windowHash < 0) windowHash += mod
    }
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `using System;
using System.Collections.Generic;

public class Solution {
  public IList<int> RabinKarp(string text, string pattern) {
    if (pattern.Length == 0 || pattern.Length > text.Length)
      return new List<int>();

    const int base_ = 256;
    const int mod = 101;
    int m = pattern.Length;
    int n = text.Length;
    int h = (int)Math.Pow(base_, m - 1) % mod;

    int patternHash = 0;
    int windowHash = 0;

    for (int i = 0; i < m; i++) {
      patternHash = (patternHash * base_ + text[i]) % mod;
      windowHash = (windowHash * base_ + text[i]) % mod;
    }

    var result = new List<int>();

    for (int i = 0; i <= n - m; i++) {
      if (patternHash == windowHash && text.Substring(i, m) == pattern) {
        result.Add(i);
      }

      if (i < n - m) {
        windowHash =
          ((windowHash - text[i] * h) * base_ + text[i + m]) % mod;
        if (windowHash < 0) windowHash += mod;
      }
    }

    return result;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def rabin_karp(text: str, pattern: str) -> list[int]:
    if not pattern or len(pattern) > len(text):
        return []

    base = 256
    mod = 101
    m = len(pattern)
    n = len(text)
    h = pow(base, m - 1, mod)

    pattern_hash = 0
    window_hash = 0

    for i in range(m):
        pattern_hash = (pattern_hash * base + ord(pattern[i])) % mod
        window_hash = (window_hash * base + ord(text[i])) % mod

    result = []

    for i in range(n - m + 1):
        if pattern_hash == window_hash and text[i:i + m] == pattern:
            result.append(i)

        if i < n - m:
            window_hash = (
                (window_hash - ord(text[i]) * h) * base + ord(text[i + m])
            ) % mod

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n + m) average, O(n·m) worst-case due to collisions',
          space: 'O(1)',
          takeaway: 'A rolling hash makes each slide O(1); exact comparison guards against hash collisions.',
          tests: [
            {
              label: 'find all occurrences of abra in abracadabra',
              run: 'return rabinKarp("abracadabra", "abra")',
              expected: [0, 7],
            },
            {
              label: 'find ll in hello',
              run: 'return rabinKarp("hello", "ll")',
              expected: [2],
            },
            {
              label: 'no match returns empty array',
              run: 'return rabinKarp("hello", "xyz")',
              expected: [],
            },
          ],
        },
        {
          id: 172,
          title: 'Z Algorithm',
          slug: 'z-algorithm',
          difficulty: 'Pro',
          summary:
            'For a string s, return the Z-array where Z[i] is the length of the longest substring starting at i that is also a prefix of s. Z[0] is conventionally set to 0.',
          examples: [
            { input: 's = "aabcaabxaaz"', output: '[0,1,0,0,3,1,0,0,2,1,0]' },
            { input: 's = "aaaa"', output: '[0,3,2,1]' },
          ],
          approach:
            'Maintain a window [L, R] that is the rightmost segment matching a prefix. For each index i inside the window, copy from the Z-array at the mirrored position i-L as far as the window allows. Beyond the window, compare characters one by one and extend the window whenever a longer match is found. This makes the whole algorithm O(n) instead of O(n²).',
          code: `function zAlgorithm(s) {
  const n = s.length
  const z = new Array(n).fill(0)

  let left = 0
  let right = 0

  for (let i = 1; i < n; i++) {
    if (i <= right) {
      z[i] = Math.min(right - i + 1, z[i - left])
    }

    while (i + z[i] < n && s.charAt(z[i]) === s.charAt(i + z[i])) {
      z[i]++
    }

    if (i + z[i] - 1 > right) {
      left = i
      right = i + z[i] - 1
    }
  }

  return z
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function zAlgorithm(s: string): number[] {
  const n = s.length
  const z: number[] = new Array(n).fill(0)

  let left = 0
  let right = 0

  for (let i = 1; i < n; i++) {
    if (i <= right) {
      z[i] = Math.min(right - i + 1, z[i - left])
    }

    while (i + z[i] < n && s.charAt(z[i]) === s.charAt(i + z[i])) {
      z[i]++
    }

    if (i + z[i] - 1 > right) {
      left = i
      right = i + z[i] - 1
    }
  }

  return z
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `using System;
using System.Collections.Generic;

public class Solution {
  public IList<int> ZAlgorithm(string s) {
    int n = s.Length;
    var z = new int[n];

    int left = 0;
    int right = 0;

    for (int i = 1; i < n; i++) {
      if (i <= right) {
        z[i] = Math.Min(right - i + 1, z[i - left]);
      }

      while (i + z[i] < n && s[z[i]] == s[i + z[i]]) {
        z[i]++;
      }

      if (i + z[i] - 1 > right) {
        left = i;
        right = i + z[i] - 1;
      }
    }

    return z;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def z_algorithm(s: str) -> list[int]:
    n = len(s)
    z = [0] * n

    left = 0
    right = 0

    for i in range(1, n):
        if i <= right:
            z[i] = min(right - i + 1, z[i - left])

        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1

        if i + z[i] - 1 > right:
            left = i
            right = i + z[i] - 1

    return z`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Reusing previously computed Z-values inside the [L, R] window keeps the whole scan linear.',
          tests: [
            {
              label: 'z array for aabcaabxaaz',
              run: 'return zAlgorithm("aabcaabxaaz")',
              expected: [0, 1, 0, 0, 3, 1, 0, 0, 2, 1, 0],
            },
            {
              label: 'z array for aaaa',
              run: 'return zAlgorithm("aaaa")',
              expected: [0, 3, 2, 1],
            },
            {
              label: 'z array for a single character',
              run: 'return zAlgorithm("a")',
              expected: [0],
            },
          ],
        },
        {
          id: 173,
          title: 'KMP Pattern Matching',
          slug: 'kmp-pattern-matching',
          difficulty: 'Pro',
          summary:
            'Given a text and a pattern, return all starting indices where the pattern occurs in the text using the Knuth-Morris-Pratt algorithm, which avoids rechecking characters after a mismatch.',
          examples: [
            { input: 'text = "ababcabcabababd", pattern = "ababd"', output: '[10]' },
            { input: 'text = "aaaaa", pattern = "aa"', output: '[0, 1, 2, 3]' },
          ],
          approach:
            'Build the longest-prefix-suffix (LPS) array for the pattern. While scanning the text, when a mismatch occurs at pattern index j, jump j back to LPS[j-1] instead of restarting from zero. This skips comparisons that are guaranteed to match and keeps the search linear.',
          code: `function computeLPS(pattern) {
  const m = pattern.length
  const lps = new Array(m).fill(0)

  let len = 0
  let i = 1

  while (i < m) {
    if (pattern.charAt(i) === pattern.charAt(len)) {
      len++
      lps[i] = len
      i++
    } else if (len !== 0) {
      len = lps[len - 1]
    } else {
      lps[i] = 0
      i++
    }
  }

  return lps
}

function kmp(text, pattern) {
  if (pattern.length === 0) return []
  if (pattern.length > text.length) return []

  const lps = computeLPS(pattern)
  const result = []

  let i = 0
  let j = 0

  while (i < text.length) {
    if (pattern.charAt(j) === text.charAt(i)) {
      i++
      j++
    }

    if (j === pattern.length) {
      result.push(i - j)
      j = lps[j - 1]
    } else if (i < text.length && pattern.charAt(j) !== text.charAt(i)) {
      if (j !== 0) {
        j = lps[j - 1]
      } else {
        i++
      }
    }
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function computeLPS(pattern: string): number[] {
  const m = pattern.length
  const lps: number[] = new Array(m).fill(0)

  let len = 0
  let i = 1

  while (i < m) {
    if (pattern.charAt(i) === pattern.charAt(len)) {
      len++
      lps[i] = len
      i++
    } else if (len !== 0) {
      len = lps[len - 1]
    } else {
      lps[i] = 0
      i++
    }
  }

  return lps
}

function kmp(text: string, pattern: string): number[] {
  if (pattern.length === 0) return []
  if (pattern.length > text.length) return []

  const lps: number[] = computeLPS(pattern)
  const result: number[] = []

  let i = 0
  let j = 0

  while (i < text.length) {
    if (pattern.charAt(j) === text.charAt(i)) {
      i++
      j++
    }

    if (j === pattern.length) {
      result.push(i - j)
      j = lps[j - 1]
    } else if (i < text.length && pattern.charAt(j) !== text.charAt(i)) {
      if (j !== 0) {
        j = lps[j - 1]
      } else {
        i++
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
              code: `using System;
using System.Collections.Generic;

public class Solution {
  private int[] ComputeLPS(string pattern) {
    int m = pattern.Length;
    var lps = new int[m];

    int len = 0;
    int i = 1;

    while (i < m) {
      if (pattern[i] == pattern[len]) {
        len++;
        lps[i] = len;
        i++;
      } else if (len != 0) {
        len = lps[len - 1];
      } else {
        lps[i] = 0;
        i++;
      }
    }

    return lps;
  }

  public IList<int> Kmp(string text, string pattern) {
    if (pattern.Length == 0) return new List<int>();
    if (pattern.Length > text.Length) return new List<int>();

    int[] lps = ComputeLPS(pattern);
    var result = new List<int>();

    int i = 0;
    int j = 0;

    while (i < text.Length) {
      if (pattern[j] == text[i]) {
        i++;
        j++;
      }

      if (j == pattern.Length) {
        result.Add(i - j);
        j = lps[j - 1];
      } else if (i < text.Length && pattern[j] != text[i]) {
        if (j != 0) {
          j = lps[j - 1];
        } else {
          i++;
        }
      }
    }

    return result;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def compute_lps(pattern: str) -> list[int]:
    m = len(pattern)
    lps = [0] * m

    length = 0
    i = 1

    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length != 0:
            length = lps[length - 1]
        else:
            lps[i] = 0
            i += 1

    return lps


def kmp(text: str, pattern: str) -> list[int]:
    if not pattern:
        return []
    if len(pattern) > len(text):
        return []

    lps = compute_lps(pattern)
    result = []

    i = 0
    j = 0

    while i < len(text):
        if pattern[j] == text[i]:
            i += 1
            j += 1

        if j == len(pattern):
            result.append(i - j)
            j = lps[j - 1]
        elif i < len(text) and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n + m)',
          space: 'O(m)',
          takeaway: 'The LPS array lets KMP skip ahead on a mismatch instead of restarting the pattern scan.',
          tests: [
            {
              label: 'find ababd in ababcabcabababd',
              run: 'return kmp("ababcabcabababd", "ababd")',
              expected: [10],
            },
            {
              label: 'find overlapping aa in aaaaa',
              run: 'return kmp("aaaaa", "aa")',
              expected: [0, 1, 2, 3],
            },
            {
              label: 'pattern longer than text returns empty',
              run: 'return kmp("abc", "abcd")',
              expected: [],
            },
          ],
        },
        {
          id: 174,
          title: 'Minimum Window Substring',
          slug: 'minimum-window-substring',
          difficulty: 'Pro',
          summary:
            'Given two strings s and t, return the minimum window substring of s that contains every character of t (including duplicates). Return an empty string if no such window exists.',
          examples: [
            { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
            { input: 's = "a", t = "aa"', output: '""' },
          ],
          approach:
            'Use a sliding window with two pointers. Expand the right pointer until the window contains all required characters with sufficient counts, then shrink the left pointer while the window still qualifies, recording the smallest valid window. A frequency map tracks how many of each required character are still needed.',
          code: `function minWindow(s, t) {
  if (t.length === 0 || s.length === 0 || t.length > s.length) return ''

  const need = {}
  for (const char of t) {
    need[char] = (need[char] || 0) + 1
  }

  let required = Object.keys(need).length
  let formed = 0
  const windowCounts = {}

  let left = 0
  let right = 0
  let minLength = Infinity
  let minLeft = 0
  let minRight = 0

  while (right < s.length) {
    const char = s[right]
    windowCounts[char] = (windowCounts[char] || 0) + 1

    if (need[char] && windowCounts[char] === need[char]) {
      formed++
    }

    while (left <= right && formed === required) {
      if (right - left + 1 < minLength) {
        minLength = right - left + 1
        minLeft = left
        minRight = right
      }

      const leftChar = s[left]
      windowCounts[leftChar]--

      if (need[leftChar] && windowCounts[leftChar] < need[leftChar]) {
        formed--
      }

      left++
    }

    right++
  }

  return minLength === Infinity ? '' : s.slice(minLeft, minRight + 1)
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function minWindow(s: string, t: string): string {
  if (t.length === 0 || s.length === 0 || t.length > s.length) return ''

  const need: Record<string, number> = {}
  for (const char of t) {
    need[char] = (need[char] || 0) + 1
  }

  let required = Object.keys(need).length
  let formed = 0
  const windowCounts: Record<string, number> = {}

  let left = 0
  let right = 0
  let minLength = Infinity
  let minLeft = 0
  let minRight = 0

  while (right < s.length) {
    const char = s[right]
    windowCounts[char] = (windowCounts[char] || 0) + 1

    if (need[char] && windowCounts[char] === need[char]) {
      formed++
    }

    while (left <= right && formed === required) {
      if (right - left + 1 < minLength) {
        minLength = right - left + 1
        minLeft = left
        minRight = right
      }

      const leftChar = s[left]
      windowCounts[leftChar]--

      if (need[leftChar] && windowCounts[leftChar] < need[leftChar]) {
        formed--
      }

      left++
    }

    right++
  }

  return minLength === Infinity ? '' : s.slice(minLeft, minRight + 1)
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `using System;
using System.Collections.Generic;

public class Solution {
  public string MinWindow(string s, string t) {
    if (t.Length == 0 || s.Length == 0 || t.Length > s.Length)
      return "";

    var need = new Dictionary<char, int>();
    foreach (char c in t) {
      if (need.ContainsKey(c)) need[c]++;
      else need[c] = 1;
    }

    int required = need.Count;
    int formed = 0;
    var windowCounts = new Dictionary<char, int>();

    int left = 0;
    int right = 0;
    int minLength = int.MaxValue;
    int minLeft = 0;
    int minRight = 0;

    while (right < s.Length) {
      char c = s[right];
      if (windowCounts.ContainsKey(c)) windowCounts[c]++;
      else windowCounts[c] = 1;

      if (need.ContainsKey(c) && windowCounts[c] == need[c]) {
        formed++;
      }

      while (left <= right && formed == required) {
        if (right - left + 1 < minLength) {
          minLength = right - left + 1;
          minLeft = left;
          minRight = right;
        }

        char leftChar = s[left];
        windowCounts[leftChar]--;

        if (need.ContainsKey(leftChar) && windowCounts[leftChar] < need[leftChar]) {
          formed--;
        }

        left++;
      }

      right++;
    }

    return minLength == int.MaxValue ? "" : s.Substring(minLeft, minRight - minLeft + 1);
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `from collections import Counter


def min_window(s: str, t: str) -> str:
    if not t or not s or len(t) > len(s):
        return ""

    need = Counter(t)
    required = len(need)
    formed = 0
    window_counts = {}

    left = 0
    right = 0
    min_length = float("inf")
    min_left = 0
    min_right = 0

    while right < len(s):
        char = s[right]
        window_counts[char] = window_counts.get(char, 0) + 1

        if char in need and window_counts[char] == need[char]:
            formed += 1

        while left <= right and formed == required:
            if right - left + 1 < min_length:
                min_length = right - left + 1
                min_left = left
                min_right = right

            left_char = s[left]
            window_counts[left_char] -= 1

            if left_char in need and window_counts[left_char] < need[left_char]:
                formed -= 1

            left += 1

        right += 1

    if min_length == float("inf"):
        return ""

    return s[min_left : min_right + 1]`,
              runnable: false,
            },
          ],
          time: 'O(|s| + |t|)',
          space: 'O(|t|)',
          takeaway: 'Expand until the window qualifies, then shrink while it still qualifies — record the smallest valid window.',
          tests: [
            {
              label: 'minimum window for ABC in ADOBECODEBANC',
              run: 'return minWindow("ADOBECODEBANC", "ABC")',
              expected: 'BANC',
            },
            {
              label: 'pattern longer than text returns empty',
              run: 'return minWindow("a", "aa")',
              expected: '',
            },
            {
              label: 'exact match returns the whole string',
              run: 'return minWindow("abc", "abc")',
              expected: 'abc',
            },
          ],
        },
      ],
    },
  ],
}

export default strings
