import type { StriverModule } from '../../types'

const recursionBacktracking: StriverModule = {
  id: 'recursion-backtracking',
  name: 'Recursion & Backtracking',
  emoji: '🪆',
  blurb: 'Build an answer one choice at a time, undo the choice, then try the next one.',
  patterns: [
    {
      name: 'Subsets & Combinations',
        description: "Backtracking builds an answer one choice at a time. At each step, either include or exclude the current element, recurse, then undo (backtrack) to try the next choice. Generates all 2ⁿ subsets.",
        keyConcepts: ["Recursion tree","Include/exclude choice","Undo / backtrack","Base case at end","O(2ⁿ) time"],
      problems: [
        {
          id: 40,
          title: 'Power Set',
          slug: 'power-set',
          difficulty: 'Core',
          summary:
            'Given an array of distinct numbers, return every possible subset of it, including the empty subset. The subsets may be returned in any order.',
          examples: [
            {
              input: 'nums = [1,2,3]',
              output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]] (in any order)',
            },
            { input: 'nums = [0]', output: '[[],[0]] (in any order)' },
          ],
          approach:
            'At each index you make one binary choice: leave the current number out, or take it in. That gives a recursion tree with two branches per element and 2^n leaves, one leaf per subset. The undo step is a pop after the take branch, so the shared current array is clean before the next choice. When the index reaches the end, the current array is complete, so copy it into the result.',
          code: `function powerSet(nums) {
  const result = []

  function dfs(index, current) {
    if (index === nums.length) {
      result.push([...current])
      return
    }

    dfs(index + 1, current)

    current.push(nums[index])
    dfs(index + 1, current)
    current.pop()
  }

  dfs(0, [])
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function powerSet(nums: number[]): number[][] {
  const result: number[][] = []

  function dfs(index: number, current: number[]): void {
    if (index === nums.length) {
      result.push([...current])
      return
    }

    dfs(index + 1, current)

    current.push(nums[index])
    dfs(index + 1, current)
    current.pop()
  }

  dfs(0, [])
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<int>> PowerSet(int[] nums) {
  var result = new List<IList<int>>();
  var current = new List<int>();

  void Dfs(int index) {
    if (index == nums.Length) {
      result.Add(new List<int>(current));
      return;
    }

    Dfs(index + 1);

    current.Add(nums[index]);
    Dfs(index + 1);
    current.RemoveAt(current.Count - 1);
  }

  Dfs(0);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def power_set(nums):
    result = []
    current = []

    def dfs(index):
        if index == len(nums):
            result.append(current[:])
            return

        dfs(index + 1)

        current.append(nums[index])
        dfs(index + 1)
        current.pop()

    dfs(0)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n * 2^n)',
          space: 'O(n)',
          takeaway: 'Every element is a yes-or-no choice, so n elements produce 2^n subsets.',
          explanation:
            'The power set of n elements contains exactly 2^n subsets, because each element independently decides whether to be in or out. A recursive depth-first search is the natural way to explore all those yes-or-no choices.\n\nAt each recursive step we look at one element, identified by its index. We have two options:\n1. Skip it: recurse to the next index without adding anything.\n2. Take it: add the element to our current subset, recurse to the next index, then remove it to undo the choice before returning to the sibling branch.\n\nThe remove step is essential. Because we share one current array across all recursive calls, failing to undo would leak elements into branches where they should not appear. When the index reaches the end of the array, we have made a decision for every element, so the current subset is complete. We copy it into the result.\n\nThe recursion tree has 2^n leaves, one per subset, and copying each leaf subset costs O(n), giving O(n * 2^n) time. The recursion depth is at most n, so O(n) space for the call stack plus the current array.\n\nExample: nums = [1, 2, 3].\n- Skip 1, skip 2, skip 3: [].\n- Skip 1, skip 2, take 3: [3].\n- Skip 1, take 2, skip 3: [2].\n- Skip 1, take 2, take 3: [2, 3].\n- Take 1, skip 2, skip 3: [1].\n- Take 1, skip 2, take 3: [1, 3].\n- Take 1, take 2, skip 3: [1, 2].\n- Take 1, take 2, take 3: [1, 2, 3].',
          tests: [
            {
              label: 'nums = [1,2,3]',
              run: 'return powerSet([1,2,3]).map(s => s.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]],
            },
            {
              label: 'nums = [0]',
              run: 'return powerSet([0]).map(s => s.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[],[0]],
            },
            {
              label: 'nums = []',
              run: 'return powerSet([]).map(s => s.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[]],
            },
          ],
        },
        {
          id: 41,
          title: 'Generate Parentheses',
          slug: 'generate-parentheses',
          difficulty: 'Core',
          summary:
            'Given n pairs of parentheses, return every well-formed combination of them. A combination is valid when every closing bracket has an earlier opening partner.',
          examples: [
            {
              input: 'n = 3',
              output: '[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]',
            },
            { input: 'n = 1', output: '[\"()\"]' },
          ],
          approach:
            'Build the string left to right while counting how many opening and closing brackets are already used. You may always open while open < n, but you may close only while close < open, which is exactly what keeps the string valid at every prefix. Recording the full string when its length reaches 2 * n gives each valid combination once, with no undo needed because strings are immutable.',
          code: `function generateParenthesis(n) {
  const result = []

  function dfs(current, open, close) {
    if (current.length === 2 * n) {
      result.push(current)
      return
    }

    if (open < n) dfs(current + '(', open + 1, close)
    if (close < open) dfs(current + ')', open, close + 1)
  }

  dfs('', 0, 0)
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function generateParenthesis(n: number): string[] {
  const result: string[] = []

  function dfs(current: string, open: number, close: number): void {
    if (current.length === 2 * n) {
      result.push(current)
      return
    }

    if (open < n) dfs(current + '(', open + 1, close)
    if (close < open) dfs(current + ')', open, close + 1)
  }

  dfs('', 0, 0)
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<string> GenerateParenthesis(int n) {
  var result = new List<string>();

  void Dfs(string current, int open, int close) {
    if (current.Length == 2 * n) {
      result.Add(current);
      return;
    }

    if (open < n) Dfs(current + '(', open + 1, close);
    if (close < open) Dfs(current + ')', open, close + 1);
  }

  Dfs('', 0, 0);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def generate_parenthesis(n):
    result = []

    def dfs(current, open, close):
        if len(current) == 2 * n:
            result.append(current)
            return

        if open < n:
            dfs(current + '(', open + 1, close)
        if close < open:
            dfs(current + ')', open, close + 1)

    dfs('', 0, 0)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(4^n / sqrt(n))',
          space: 'O(n)',
          takeaway: 'A closing bracket is legal only when an unused opening bracket is waiting.',
          explanation:
            'A string of parentheses is valid if every prefix has at least as many opening as closing brackets, and the total count of each equals n. This constraint suggests a direct recursive construction: decide one character at a time.\n\nAt any point we track how many opening brackets we have used (open) and how many closing brackets (close). We can add an opening bracket whenever open < n. We can add a closing bracket only when close < open, because every closing bracket must match an earlier unmatched opening bracket.\n\nSince strings are immutable, each recursive call passes current plus a bracket as a brand-new string. There is no shared mutable state to undo, so no explicit backtracking step is needed. When the string reaches length 2 * n, every opening has been matched by a closing, so we record it.\n\nThe number of valid strings is the nth Catalan number, approximately 4^n / (n^(3/2) * sqrt(pi)), which explains the O(4^n / sqrt(n)) time. The recursion depth is 2n, so O(n) space.\n\nExample: n = 2.\n- Start: current empty, open=0, close=0.\n- Add (: current=(, open=1.\n- Add (: current=((, open=2.\n- Cannot add ( because open == n, so add ): current=(() , close=1.\n- Add ): current=(()) , close=2. Length = 4 = 2*n. Record (()).\n- Backtrack and try other branches to get ()().',
          tests: [
            {
              label: 'n = 3',
              run: 'return generateParenthesis(3).slice().sort()',
              expected: ['((()))','(()())','(())()','()(())','()()()'],
            },
            {
              label: 'n = 1',
              run: 'return generateParenthesis(1).slice().sort()',
              expected: ['()'],
            },
            {
              label: 'n = 2',
              run: 'return generateParenthesis(2).slice().sort()',
              expected: ['(())','()()'],
            },
          ],
        },
        {
          id: 42,
          title: 'Letter Combinations of a Phone Number',
          slug: 'letter-combinations-of-a-phone-number',
          difficulty: 'Pro',
          summary:
            'Given a string of digits from 2 to 9, return every letter combination the digits could spell using the old phone keypad. Return an empty array when the input is empty.',
          examples: [
            {
              input: 'digits = 23',
              output: '[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]',
            },
            { input: 'digits = empty', output: '[]' },
          ],
          approach:
            'Think of the answer as one letter chosen per digit. At depth i, loop over the three or four letters mapped to digits[i] and append each one before recursing to the next digit. When the index passes the last digit, the built word is a complete combination, so push it. No explicit undo is needed because each branch passes a new string, and the loop simply tries the next letter.',
          code: `function letterCombinations(digits) {
  if (digits.length === 0) return []

  const letters = {
    2: 'abc',
    3: 'def',
    4: 'ghi',
    5: 'jkl',
    6: 'mno',
    7: 'pqrs',
    8: 'tuv',
    9: 'wxyz',
  }

  const result = []

  function dfs(index, current) {
    if (index === digits.length) {
      result.push(current)
      return
    }

    for (const letter of letters[digits[index]]) {
      dfs(index + 1, current + letter)
    }
  }

  dfs(0, '')
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function letterCombinations(digits: string): string[] {
  if (digits.length === 0) return []

  const letters: Record<string, string> = {
    2: 'abc',
    3: 'def',
    4: 'ghi',
    5: 'jkl',
    6: 'mno',
    7: 'pqrs',
    8: 'tuv',
    9: 'wxyz',
  }

  const result: string[] = []

  function dfs(index: number, current: string): void {
    if (index === digits.length) {
      result.push(current)
      return
    }

    for (const letter of letters[digits[index]]) {
      dfs(index + 1, current + letter)
    }
  }

  dfs(0, '')
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<string> LetterCombinations(string digits) {
  if (digits.Length == 0) return new List<string>();

  var letters = new Dictionary<char, string> {
    { '2', "abc" },
    { '3', "def" },
    { '4', "ghi" },
    { '5', "jkl" },
    { '6', "mno" },
    { '7', "pqrs" },
    { '8', "tuv" },
    { '9', "wxyz" },
  };

  var result = new List<string>();

  void Dfs(int index, string current) {
    if (index == digits.Length) {
      result.Add(current);
      return;
    }

    foreach (char letter in letters[digits[index]]) {
      Dfs(index + 1, current + letter);
    }
  }

  Dfs(0, "");
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def letter_combinations(digits):
    if not digits:
        return []

    letters = {
        '2': 'abc',
        '3': 'def',
        '4': 'ghi',
        '5': 'jkl',
        '6': 'mno',
        '7': 'pqrs',
        '8': 'tuv',
        '9': 'wxyz',
    }

    result = []

    def dfs(index, current):
        if index == len(digits):
            result.append(current)
            return

        for letter in letters[digits[index]]:
            dfs(index + 1, current + letter)

    dfs(0, '')
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n * 4^n)',
          space: 'O(n)',
          takeaway: 'Each digit is a layer of the recursion tree — pick one letter per layer.',
          explanation:
            'Each digit maps to 3 or 4 letters. A combination is formed by choosing exactly one letter for each digit, in order. This is a perfect fit for recursion: at each digit position, we branch into as many recursive calls as there are mapped letters, and each call appends its chosen letter to the running string.\n\nWe use an index parameter to track which digit we are on. The base case is when index equals the length of digits. Every digit has been assigned a letter, so the accumulated string is complete and gets added to the result.\n\nBecause strings are immutable, passing current plus a letter creates a new string for each branch. The loop then naturally tries the next letter without any explicit undo step. There is no shared mutable state to corrupt.\n\nIf the input is empty, there are no digits to map, so we return an empty array immediately.\n\nThe recursion tree has depth n and branching factor 3 or 4, giving roughly 4^n leaves. Building each string of length n costs O(n), so O(n * 4^n) time. The call stack is O(n) deep.\n\nExample: digits = 23.\n- Digit 2 maps to abc. Three branches.\n- For branch a, digit 3 maps to def: ad, ae, af.\n- For branch b: bd, be, bf.\n- For branch c: cd, ce, cf.\nResult: [ad, ae, af, bd, be, bf, cd, ce, cf].',
          tests: [
            {
              label: 'digits = 23',
              run: 'return letterCombinations("23").slice().sort()',
              expected: ['ad','ae','af','bd','be','bf','cd','ce','cf'],
            },
            {
              label: 'digits = empty',
              run: 'return letterCombinations("")',
              expected: [],
            },
            {
              label: 'digits = 2',
              run: 'return letterCombinations("2").slice().sort()',
              expected: ['a','b','c'],
            },
          ],
        },
        {
          id: 43,
          title: 'Combination Sum',
          slug: 'combination-sum',
          difficulty: 'Core',
          summary:
            'Given distinct candidates and a target, return every unique combination that sums to the target. You may reuse the same candidate as many times as you like.',
          examples: [
            {
              input: 'candidates = [2,3,6,7], target = 7',
              output: '[[2,2,3],[7]] (in any order)',
            },
            {
              input: 'candidates = [2,3,5], target = 8',
              output: '[[2,2,2,2],[2,3,3],[3,5]] (in any order)',
            },
          ],
          approach:
            'At index i you choose a candidate and then stay at i, because reuse is allowed. That makes the branch take it again instead of moving forward. Subtract the value from the remaining target and stop when the remaining target is zero. If a candidate is larger than the remaining target you skip it, which prunes whole dead branches. After the recursive call you pop the value so the next candidate starts from a clean path.',
          code: `function combinationSum(candidates, target) {
  const result = []

  function dfs(start, remaining, current) {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) continue

      current.push(candidates[i])
      dfs(i, remaining - candidates[i], current)
      current.pop()
    }
  }

  dfs(0, target, [])
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function combinationSum(candidates: number[], target: number): number[][] {
  const result: number[][] = []

  function dfs(start: number, remaining: number, current: number[]): void {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) continue

      current.push(candidates[i])
      dfs(i, remaining - candidates[i], current)
      current.pop()
    }
  }

  dfs(0, target, [])
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<int>> CombinationSum(int[] candidates, int target) {
  var result = new List<IList<int>>();
  var current = new List<int>();

  void Dfs(int start, int remaining) {
    if (remaining == 0) {
      result.Add(new List<int>(current));
      return;
    }

    for (int i = start; i < candidates.Length; i++) {
      if (candidates[i] > remaining) continue;

      current.Add(candidates[i]);
      Dfs(i, remaining - candidates[i]);
      current.RemoveAt(current.Count - 1);
    }
  }

  Dfs(0, target);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def combination_sum(candidates, target):
    result = []
    current = []

    def dfs(start, remaining):
        if remaining == 0:
            result.append(current[:])
            return

        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                continue

            current.append(candidates[i])
            dfs(i, remaining - candidates[i])
            current.pop()

    dfs(0, target)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(2^n)',
          space: 'O(target)',
          takeaway: 'Reusing a number means recursing on the same index, not the next one.',
          explanation:
            'We need combinations that sum to target, and each candidate can be reused. To avoid generating permutations of the same combination, we enforce an ordering: we only consider candidates from the current index onward. Once we move past index i, we never go back to it.\n\nThe recursive function takes start (the index we are allowed to pick from), remaining (how much of the target is still unfilled), and current (the combination built so far).\n\nFor each candidate from start to the end:\n- If the candidate exceeds remaining, skip it.\n- Add the candidate to current, recurse with the same index i (reuse allowed) and remaining minus candidate.\n- After the recursive call returns, pop the candidate to undo the choice.\n\nWhen remaining reaches exactly 0, we have found a valid combination. Copy current into the result.\n\nIf remaining becomes negative, that branch is a dead end and naturally stops because no further recursive calls are made.\n\nWorst case O(2^n) time because each candidate can be included or excluded at each step, and O(target) space for the recursion depth.\n\nExample: candidates = [2, 3, 6, 7], target = 7.\n- Take 2, remaining = 5, stay at index 0.\n- Take 2, remaining = 3, stay at index 0.\n- Take 2, remaining = 1. Next candidates all exceed 1, dead end. Pop.\n- Try 3, remaining = 0. Found [2, 2, 3]. Record.\n- Pop, backtrack. Eventually find [7].',
          tests: [
            {
              label: 'candidates = [2,3,6,7], target = 7',
              run: 'return combinationSum([2,3,6,7],7).map(c => c.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[7],[2,2,3]],
            },
            {
              label: 'candidates = [2,3,5], target = 8',
              run: 'return combinationSum([2,3,5],8).map(c => c.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[3,5],[2,3,3],[2,2,2,2]],
            },
            {
              label: 'candidates = [2], target = 1',
              run: 'return combinationSum([2],1)',
              expected: [],
            },
          ],
        },
        {
          id: 44,
          title: 'Combination Sum II',
          slug: 'combination-sum-ii',
          difficulty: 'Core',
          summary:
            'Given candidates that may contain duplicates and a target, return every unique combination that sums to the target. Each array element may be used at most once.',
          examples: [
            {
              input: 'candidates = [10,1,2,7,6,1,5], target = 8',
              output: '[[1,1,6],[1,2,5],[1,7],[2,6]] (in any order)',
            },
            {
              input: 'candidates = [2,5,2,1,2], target = 5',
              output: '[[1,2,2],[5]] (in any order)',
            },
          ],
          approach:
            'Sort first so equal values sit side by side. At a given depth, skip a candidate when it equals the previous one, because that branch would rebuild an identical combination. Move to i + 1 after taking a value, since each element is usable only once. A candidate larger than the remaining target ends the loop early thanks to sorting, and the pop after recursion restores the path for the next sibling.',
          code: `function combinationSum2(candidates, target) {
  candidates.sort((a, b) => a - b)
  const result = []

  function dfs(start, remaining, current) {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    for (let i = start; i < candidates.length; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue
      if (candidates[i] > remaining) break

      current.push(candidates[i])
      dfs(i + 1, remaining - candidates[i], current)
      current.pop()
    }
  }

  dfs(0, target, [])
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function combinationSum2(candidates: number[], target: number): number[][] {
  candidates.sort((a, b) => a - b)
  const result: number[][] = []

  function dfs(start: number, remaining: number, current: number[]): void {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    for (let i = start; i < candidates.length; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue
      if (candidates[i] > remaining) break

      current.push(candidates[i])
      dfs(i + 1, remaining - candidates[i], current)
      current.pop()
    }
  }

  dfs(0, target, [])
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<int>> CombinationSum2(int[] candidates, int target) {
  Array.Sort(candidates);
  var result = new List<IList<int>>();
  var current = new List<int>();

  void Dfs(int start, int remaining) {
    if (remaining == 0) {
      result.Add(new List<int>(current));
      return;
    }

    for (int i = start; i < candidates.Length; i++) {
      if (i > start && candidates[i] == candidates[i - 1]) continue;
      if (candidates[i] > remaining) break;

      current.Add(candidates[i]);
      Dfs(i + 1, remaining - candidates[i]);
      current.RemoveAt(current.Count - 1);
    }
  }

  Dfs(0, target);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def combination_sum2(candidates, target):
    candidates.sort()
    result = []
    current = []

    def dfs(start, remaining):
        if remaining == 0:
            result.append(current[:])
            return

        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            if candidates[i] > remaining:
                break

            current.append(candidates[i])
            dfs(i + 1, remaining - candidates[i])
            current.pop()

    dfs(0, target)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(2^n)',
          space: 'O(n)',
          takeaway: 'Sort, then skip equal siblings at the same depth — duplicates are born there.',
          explanation:
            'When candidates contain duplicates, naive recursion would produce duplicate combinations. For example, with [1, 1, 2] and target 3, we could pick the first 1 then 2, or the second 1 then 2. Both give [1, 2]. We must suppress one of them.\n\nSorting puts equal values adjacent. Then, at any given recursion depth, if we see a candidate equal to the previous one at that depth, we skip it. The condition i > start && candidates[i] === candidates[i - 1] means this is not the first candidate we are considering at this depth, and it has the same value as the previous one. Using the previous one at this depth already covers all combinations that start with this value, so skipping avoids duplicates.\n\nThe key difference from Combination Sum I is that we pass i + 1, not i, to the recursive call, because each element can be used at most once. Since the array is sorted, if candidates[i] > remaining, all later candidates are also too large, so we break out of the loop entirely.\n\nThe pop after recursion restores current to its previous state, so the next sibling candidate starts from a clean path.\n\nExample: candidates = [10, 1, 2, 7, 6, 1, 5], target = 8. Sorted: [1, 1, 2, 5, 6, 7, 10].\n- Take first 1, remaining = 7, recurse from index 1.\n- At index 1, candidates[1] = 1 equals candidates[0], and i > start, so skip. This prevents duplicate [1, ...] combinations.\n- Take 2, remaining = 5. Continue.',
          tests: [
            {
              label: 'candidates = [10,1,2,7,6,1,5], target = 8',
              run: 'return combinationSum2([10,1,2,7,6,1,5],8).map(c => c.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[1,7],[2,6],[1,1,6],[1,2,5]],
            },
            {
              label: 'candidates = [2,5,2,1,2], target = 5',
              run: 'return combinationSum2([2,5,2,1,2],5).map(c => c.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[5],[1,2,2]],
            },
            {
              label: 'candidates = [1,1,1], target = 2',
              run: 'return combinationSum2([1,1,1],2).map(c => c.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[1,1]],
            },
          ],
        },
        {
          id: 45,
          title: 'Subsets II',
          slug: 'subsets-ii',
          difficulty: 'Core',
          summary:
            'Given an array that may contain duplicates, return all unique subsets. The answer must not contain the same subset twice.',
          examples: [
            {
              input: 'nums = [1,2,2]',
              output: '[[],[1],[1,2],[1,2,2],[2],[2,2]] (in any order)',
            },
            { input: 'nums = [0]', output: '[[],[0]] (in any order)' },
          ],
          approach:
            'Sort the array so duplicates are adjacent. This is a pick starting points recursion: at every call the current path is already a valid subset, so push a copy of it immediately. Then loop forward and start a deeper branch from each index. Skipping nums[i] when it equals nums[i - 1] at the same depth removes duplicate subsets without blocking the case where both copies are used deeper.',
          code: `function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b)
  const result = []

  function dfs(start, current) {
    result.push([...current])

    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue

      current.push(nums[i])
      dfs(i + 1, current)
      current.pop()
    }
  }

  dfs(0, [])
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function subsetsWithDup(nums: number[]): number[][] {
  nums.sort((a, b) => a - b)
  const result: number[][] = []

  function dfs(start: number, current: number[]): void {
    result.push([...current])

    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue

      current.push(nums[i])
      dfs(i + 1, current)
      current.pop()
    }
  }

  dfs(0, [])
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<int>> SubsetsWithDup(int[] nums) {
  Array.Sort(nums);
  var result = new List<IList<int>>();
  var current = new List<int>();

  void Dfs(int start) {
    result.Add(new List<int>(current));

    for (int i = start; i < nums.Length; i++) {
      if (i > start && nums[i] == nums[i - 1]) continue;

      current.Add(nums[i]);
      Dfs(i + 1);
      current.RemoveAt(current.Count - 1);
    }
  }

  Dfs(0);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def subsets_with_dup(nums):
    nums.sort()
    result = []
    current = []

    def dfs(start):
        result.append(current[:])

        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue

            current.append(nums[i])
            dfs(i + 1)
            current.pop()

    dfs(0)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n * 2^n)',
          space: 'O(n)',
          takeaway: 'Push at every node, not just at leaves, and skip duplicate siblings.',
          explanation:
            'Subsets II is like Power Set, but the input may contain duplicates and we must not emit duplicate subsets. Sorting puts equal values together, which lets us detect and skip duplicate choices at each recursion depth.\n\nThe key insight is that every node in the recursion tree represents a valid subset, not just the leaves. So we push a copy of current into the result at the start of every call, before trying to extend it.\n\nThen we loop from start to the end, trying each element as the next addition. For each element:\n- Skip it if it is a duplicate of the previous element at this same depth. The first occurrence at this depth covers all subsets starting with this value. Subsequent ones would duplicate.\n- Otherwise, add it to current, recurse from i + 1, and pop to undo.\n\nThe condition i > start is crucial. It means we are not skipping the first occurrence of a value at this depth. If start equals i, this is the first time we are seeing this value at this depth, so we must take it. But if i > start and nums[i] equals nums[i - 1], we already explored the branch starting with this value, so we skip.',
          tests: [
            {
              label: 'nums = [1,2,2]',
              run: 'return subsetsWithDup([1,2,2]).map(s => s.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[],[1],[2],[1,2],[2,2],[1,2,2]],
            },
            {
              label: 'nums = [0]',
              run: 'return subsetsWithDup([0]).map(s => s.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[],[0]],
            },
            {
              label: 'nums = [1,1]',
              run: 'return subsetsWithDup([1,1]).map(s => s.slice().sort((a,b)=>a-b)).sort((a,b)=>a.length-b.length || (JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [[],[1],[1,1]],
            },
          ],
        },
        {
          id: 46,
          title: 'Palindrome partitioning',
          slug: 'palindrome-partitioning',
          difficulty: 'Pro',
          summary:
            'Given a string, split it into pieces so that every piece is a palindrome. Return all such partitions.',
          examples: [
            {
              input: 's = aab',
              output: '[[a,a,b],[aa,b]] (in any order)',
            },
            { input: 's = a', output: '[[a]]' },
          ],
          approach:
            'A cut decides where the next piece ends, so at each start index try every possible end. Keep the piece only when s[start..end] reads the same forwards and backwards, then recurse from end + 1. When start reaches the end of the string, the current list is a full partition, so copy it into the result. Backtracking pops the last piece so the next cut length can be tried.',
          code: `function partition(s) {
  const result = []

  function isPalindrome(left, right) {
    while (left < right) {
      if (s[left] !== s[right]) return false
      left++
      right--
    }
    return true
  }

  function dfs(start, current) {
    if (start === s.length) {
      result.push([...current])
      return
    }

    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue

      current.push(s.slice(start, end + 1))
      dfs(end + 1, current)
      current.pop()
    }
  }

  dfs(0, [])
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function partition(s: string): string[][] {
  const result: string[][] = []

  function isPalindrome(left: number, right: number): boolean {
    while (left < right) {
      if (s[left] !== s[right]) return false
      left++
      right--
    }
    return true
  }

  function dfs(start: number, current: string[]): void {
    if (start === s.length) {
      result.push([...current])
      return
    }

    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue

      current.push(s.slice(start, end + 1))
      dfs(end + 1, current)
      current.pop()
    }
  }

  dfs(0, [])
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public IList<IList<string>> Partition(string s) {
  var result = new List<IList<string>>();
  var current = new List<string>();

  bool IsPalindrome(int left, int right) {
    while (left < right) {
      if (s[left] != s[right]) return false;
      left++;
      right--;
    }
    return true;
  }

  void Dfs(int start) {
    if (start == s.Length) {
      result.Add(new List<string>(current));
      return;
    }

    for (int end = start; end < s.Length; end++) {
      if (!IsPalindrome(start, end)) continue;

      current.Add(s.Substring(start, end - start + 1));
      Dfs(end + 1);
      current.RemoveAt(current.Count - 1);
    }
  }

  Dfs(0);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def partition(s):
    result = []
    current = []

    def is_palindrome(left, right):
        while left < right:
            if s[left] != s[right]:
                return False
            left += 1
            right -= 1
        return True

    def dfs(start):
        if start == len(s):
            result.append(current[:])
            return

        for end in range(start, len(s)):
            if not is_palindrome(start, end):
                continue

            current.append(s[start:end + 1])
            dfs(end + 1)
            current.pop()

    dfs(0)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n * 2^n)',
          space: 'O(n)',
          takeaway: 'A partition is a series of cut positions. Recurse on the next uncut index.',
          explanation:
            'We need to split the string into contiguous pieces where every piece is a palindrome. Think of it as choosing cut positions between characters.\n\nAt each position start, the beginning of the next piece, we try every possible ending position end from start to the end of the string. If the substring s[start..end] reads the same forwards and backwards, it is a valid piece. We add it to our current partition and recurse from end + 1 to partition the rest. If not a palindrome, we skip that ending and try a longer piece.\n\nWhen start reaches the end of the string, we have successfully partitioned the entire string. We copy the current list of pieces into the result.\n\nThe pop after the recursive call is the backtracking step. It removes the last piece so we can try a different ending position for the same starting position.\n\nChecking whether a substring is a palindrome takes O(length) time with a two-pointer comparison. In the worst case, every position can be a cut or not, giving 2^(n-1) possible partitions, each requiring O(n) work to build and validate. Hence O(n * 2^n) time. The recursion depth is at most n.\n\nExample: s = aab.\n- start=0: try end=0 (a, palindrome). Push a, dfs(1, [a]).\n- start=1: try end=1 (a, palindrome). Push a, dfs(2, [a,a]).\n- start=2: try end=2 (b, palindrome). Push b, dfs(3, [a,a,b]). Record [a,a,b]. Pop b.\n- Back at start=2: loop ends. Pop a.\n- Back at start=1: try end=2 (ab, not palindrome). Skip. Loop ends. Pop a.\n- Back at start=0: try end=1 (aa, palindrome). Push aa, dfs(2, [aa]).\n- start=2: try end=2 (b, palindrome). Push b, dfs(3, [aa,b]). Record [aa,b]. Pop b.\n- Back at start=2: loop ends. Pop aa.\n- Back at start=0: try end=2 (aab, not palindrome). Skip.\nResult: [[a,a,b],[aa,b]].',
          tests: [
            {
              label: 's = aab',
              run: 'return partition("aab").slice().sort((a,b)=>(JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [['a','a','b'],['aa','b']],
            },
            {
              label: 's = a',
              run: 'return partition("a").slice().sort((a,b)=>(JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [['a']],
            },
            {
              label: 's = aa',
              run: 'return partition("aa").slice().sort((a,b)=>(JSON.stringify(a)<JSON.stringify(b)?-1:1))',
              expected: [['a','a'],['aa']],
            },
          ],
        },
        {
          id: 47,
          title: 'Word Search',
          slug: 'word-search',
          difficulty: 'Pro',
          summary:
            'Given a grid of letters and a word, decide whether the word can be traced through adjacent cells. Cells may move up, down, left or right, and no cell may be used twice in one path.',
          examples: [
            {
              input:
                'board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = ABCCED',
              output: 'true',
            },
            {
              input:
                'board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = ABCB',
              output: 'false',
            },
          ],
          approach:
            'Start a DFS from every cell because the word may begin anywhere. At each step check that the cell is inside the grid and matches the current letter, then mark it with hash so the same cell cannot be reused on this path. Recurse in the four directions for the next letter. If none succeeds, restore the original letter so other paths can use the cell. Matching the last index means the word was found.',
          code: `function exist(board, word) {
  const rows = board.length
  const cols = board[0].length

  function dfs(row, col, index) {
    if (index === word.length) return true
    if (row < 0 || row >= rows || col < 0 || col >= cols) return false
    if (board[row][col] !== word[index]) return false

    const letter = board[row][col]
    board[row][col] = '#'

    const found =
      dfs(row + 1, col, index + 1) ||
      dfs(row - 1, col, index + 1) ||
      dfs(row, col + 1, index + 1) ||
      dfs(row, col - 1, index + 1)

    board[row][col] = letter
    return found
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (dfs(row, col, 0)) return true
    }
  }

  return false
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function exist(board: string[][], word: string): boolean {
  const rows = board.length
  const cols = board[0].length

  function dfs(row: number, col: number, index: number): boolean {
    if (index === word.length) return true
    if (row < 0 || row >= rows || col < 0 || col >= cols) return false
    if (board[row][col] !== word[index]) return false

    const letter = board[row][col]
    board[row][col] = '#'

    const found =
      dfs(row + 1, col, index + 1) ||
      dfs(row - 1, col, index + 1) ||
      dfs(row, col + 1, index + 1) ||
      dfs(row, col - 1, index + 1)

    board[row][col] = letter
    return found
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (dfs(row, col, 0)) return true
    }
  }

  return false
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public bool Exist(char[][] board, string word) {
  int rows = board.Length;
  int cols = board[0].Length;

  bool Dfs(int row, int col, int index) {
    if (index == word.Length) return true;
    if (row < 0 || row >= rows || col < 0 || col >= cols) return false;
    if (board[row][col] != word[index]) return false;

    char letter = board[row][col];
    board[row][col] = '#';

    bool found =
      Dfs(row + 1, col, index + 1) ||
      Dfs(row - 1, col, index + 1) ||
      Dfs(row, col + 1, index + 1) ||
      Dfs(row, col - 1, index + 1);

    board[row][col] = letter;
    return found;
  }

  for (int row = 0; row < rows; row++) {
    for (int col = 0; col < cols; col++) {
      if (Dfs(row, col, 0)) return true;
    }
  }

  return false;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def exist(board, word):
    rows = len(board)
    cols = len(board[0])

    def dfs(row, col, index):
        if index == len(word):
            return True
        if row < 0 or row >= rows or col < 0 or col >= cols:
            return False
        if board[row][col] != word[index]:
            return False

        letter = board[row][col]
        board[row][col] = '#'

        found = (
            dfs(row + 1, col, index + 1)
            or dfs(row - 1, col, index + 1)
            or dfs(row, col + 1, index + 1)
            or dfs(row, col - 1, index + 1)
        )

        board[row][col] = letter
        return found

    for row in range(rows):
        for col in range(cols):
            if dfs(row, col, 0):
                return True

    return False`,
              runnable: false,
            },
          ],
          time: 'O(m * n * 4^L)',
          space: 'O(L)',
          takeaway: 'Mark a cell before recursing and restore it after. That is backtracking in one line each way.',
          explanation:
            'The word can start at any cell, so we launch a depth-first search from every position in the grid. The DFS tracks the current cell and the index of the letter we are trying to match in the word.\n\nAt each step:\n1. If index equals the word length, we have matched every letter. Return true.\n2. If the cell is out of bounds or does not match word[index], return false.\n3. Otherwise, mark the cell as visited by temporarily replacing its letter with hash. This prevents the path from revisiting the same cell.\n4. Recurse in all four directions for the next letter index + 1.\n5. Restore the original letter so other paths starting from different cells can use this cell.\n\nThe short-circuit or operator means we stop exploring as soon as one direction finds the word.\n\nEvery cell can be a starting point. From each cell we explore up to 4 directions for each of L letters, giving O(m * n * 4^L) time. The recursion depth is at most L, so O(L) space for the call stack.\n\nExample: board = [[A,B,C,E],[S,F,C,S],[A,D,E,E]], word = ABCCED.\n- Start at (0,0) = A. Match index 0. Mark (0,0) as #.\n- Right to (0,1) = B. Match index 1. Mark (0,1).\n- Right to (0,2) = C. Match index 2. Mark (0,2).\n- Down to (1,2) = C. Match index 3. Mark (1,2).\n- Down to (2,2) = E. Match index 4. Mark (2,2).\n- Left to (2,1) = D. Match index 5. Index equals word length. Return true.',
          tests: [
            {
              label: 'word = ABCCED',
              run: 'return exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED")',
              expected: true,
            },
            {
              label: 'word = ABCB',
              run: 'return exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCB")',
              expected: false,
            },
            {
              label: 'word = SEE',
              run: 'return exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "SEE")',
              expected: true,
            },
            {
              label: 'board = [A], word = A',
              run: 'return exist([["A"]], "A")',
              expected: true,
            },
          ],
        },
        {
          id: 48,
          title: 'N Queen',
          slug: 'n-queen',
          difficulty: 'Pro',
          summary:
            'Place n queens on an n x n board so that no two share a row, column or diagonal. Return how many distinct placements exist.',
          examples: [
            { input: 'n = 4', output: '2' },
            { input: 'n = 1', output: '1' },
          ],
          approach:
            'Place exactly one queen per row, so the recursion simply moves to row + 1 after a choice. For each column, check three sets: used columns, used row minus col diagonals and used row plus col anti-diagonals. If all three are free, add the queen, recurse, then remove it from the sets to undo the choice. Reaching row n means a complete valid board, so increment the count. This version returns the number of boards rather than the boards themselves.',
          code: `function totalNQueens(n) {
  let count = 0
  const columns = new Set()
  const diagonals = new Set()
  const antiDiagonals = new Set()

  function dfs(row) {
    if (row === n) {
      count++
      return
    }

    for (let col = 0; col < n; col++) {
      const diagonal = row - col
      const antiDiagonal = row + col

      if (
        columns.has(col) ||
        diagonals.has(diagonal) ||
        antiDiagonals.has(antiDiagonal)
      ) {
        continue
      }

      columns.add(col)
      diagonals.add(diagonal)
      antiDiagonals.add(antiDiagonal)

      dfs(row + 1)

      columns.delete(col)
      diagonals.delete(diagonal)
      antiDiagonals.delete(antiDiagonal)
    }
  }

  dfs(0)
  return count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function totalNQueens(n: number): number {
  let count = 0
  const columns = new Set<number>()
  const diagonals = new Set<number>()
  const antiDiagonals = new Set<number>()

  function dfs(row: number): void {
    if (row === n) {
      count++
      return
    }

    for (let col = 0; col < n; col++) {
      const diagonal = row - col
      const antiDiagonal = row + col

      if (
        columns.has(col) ||
        diagonals.has(diagonal) ||
        antiDiagonals.has(antiDiagonal)
      ) {
        continue
      }

      columns.add(col)
      diagonals.add(diagonal)
      antiDiagonals.add(antiDiagonal)

      dfs(row + 1)

      columns.delete(col)
      diagonals.delete(diagonal)
      antiDiagonals.delete(antiDiagonal)
    }
  }

  dfs(0)
  return count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int TotalNQueens(int n) {
  int count = 0;
  var columns = new HashSet<int>();
  var diagonals = new HashSet<int>();
  var antiDiagonals = new HashSet<int>();

  void Dfs(int row) {
    if (row == n) {
      count++;
      return;
    }

    for (int col = 0; col < n; col++) {
      int diagonal = row - col;
      int antiDiagonal = row + col;

      if (columns.Contains(col) || diagonals.Contains(diagonal) || antiDiagonals.Contains(antiDiagonal)) {
        continue;
      }

      columns.Add(col);
      diagonals.Add(diagonal);
      antiDiagonals.Add(antiDiagonal);

      Dfs(row + 1);

      columns.Remove(col);
      diagonals.Remove(diagonal);
      antiDiagonals.Remove(antiDiagonal);
    }
  }

  Dfs(0);
  return count;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def total_n_queens(n):
    count = 0
    columns = set()
    diagonals = set()
    anti_diagonals = set()

    def dfs(row):
        nonlocal count
        if row == n:
            count += 1
            return

        for col in range(n):
            diagonal = row - col
            anti_diagonal = row + col

            if col in columns or diagonal in diagonals or anti_diagonal in anti_diagonals:
                continue

            columns.add(col)
            diagonals.add(diagonal)
            anti_diagonals.add(anti_diagonal)

            dfs(row + 1)

            columns.remove(col)
            diagonals.remove(diagonal)
            anti_diagonals.remove(anti_diagonal)

    dfs(0)
    return count`,
              runnable: false,
            },
          ],
          time: 'O(n!)',
          space: 'O(n)',
          takeaway: 'One queen per row turns the board into n choices per level, pruned by three sets.',
          explanation:
            'Since two queens cannot share a row, we place exactly one queen in each row. The recursion goes row by row. At row r, we try every column c from 0 to n minus 1. If placing a queen at r, c does not conflict with previously placed queens, we place it and recurse to row r + 1.\n\nA placement conflicts if another queen is in the same column c, on the same diagonal top-left to bottom-right, or on the same anti-diagonal top-right to bottom-left. Cells on a diagonal have the same value of row minus col. Cells on an anti-diagonal have the same value of row plus col.\n\nWe maintain three sets of used values. When we place a queen, we add its column, diagonal, and anti-diagonal to the sets. After the recursive call returns, we remove them to undo the choice and try the next column.\n\nWhen row reaches n, every row has a queen and no conflicts exist. We found a valid arrangement, so increment the count.\n\nThe worst case is O(n factorial). The first row has n choices, the second has at most n minus 1 valid choices, and so on. The three sets hold at most n entries each, so O(n) space.\n\nExample: n = 4. The two valid solutions have queens at columns [1, 3, 0, 2] and [2, 0, 3, 1].',
          tests: [
            {
              label: 'n = 4',
              run: 'return totalNQueens(4)',
              expected: 2,
            },
            {
              label: 'n = 1',
              run: 'return totalNQueens(1)',
              expected: 1,
            },
            {
              label: 'n = 2',
              run: 'return totalNQueens(2)',
              expected: 0,
            },
            {
              label: 'n = 8',
              run: 'return totalNQueens(8)',
              expected: 92,
            },
          ],
        },
        {
          id: 49,
          title: 'Sudoku Solver',
          slug: 'sudoko-solver',
          difficulty: 'Pro',
          summary:
            'Given a partially filled 9 x 9 Sudoku board with dot for blanks, fill every blank so each row, column and 3 x 3 box contains the digits 1 to 9 exactly once.',
          examples: [
            {
              input:
                'board = [[5,3,.,.,7,.,.,.,.],[6,.,.,1,9,5,.,.,.],[.,9,8,.,.,.,.,6,.],[8,.,.,.,6,.,.,.,3],[4,.,.,8,.,3,.,.,1],[7,.,.,.,2,.,.,.,6],[.,6,.,.,.,.,2,8,.],[.,.,.,4,1,9,.,.,5],[.,.,.,.,8,.,.,7,9]]',
              output:
                '[[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]]',
            },
          ],
          approach:
            'Scan for the first empty cell and try the digits 1 through 9 there. A digit is legal only if it is absent from that row, that column and its 3 x 3 box. Place a legal digit and recurse. If the deeper call fails, reset the cell to dot and try the next digit. When no empty cell remains the board is solved, and returning true up the stack stops further exploration.',
          code: `function solveSudoku(board) {
  function isValid(row, col, value) {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === value) return false
      if (board[i][col] === value) return false
    }

    const boxRow = Math.floor(row / 3) * 3
    const boxCol = Math.floor(col / 3) * 3

    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        if (board[r][c] === value) return false
      }
    }

    return true
  }

  function dfs() {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] !== '.') continue

        for (let value = 1; value <= 9; value++) {
          if (!isValid(row, col, value)) continue

          board[row][col] = value
          if (dfs()) return true
          board[row][col] = '.'
        }

        return false
      }
    }

    return true
  }

  dfs()
  return board
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function solveSudoku(board: string[][]): string[][] {
  function isValid(row: number, col: number, value: string): boolean {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === value) return false
      if (board[i][col] === value) return false
    }

    const boxRow = Math.floor(row / 3) * 3
    const boxCol = Math.floor(col / 3) * 3

    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        if (board[r][c] === value) return false
      }
    }

    return true
  }

  function dfs(): boolean {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] !== '.') continue

        for (let value = 1; value <= 9; value++) {
          const digit = String(value)
          if (!isValid(row, col, digit)) continue

          board[row][col] = digit
          if (dfs()) return true
          board[row][col] = '.'
        }

        return false
      }
    }

    return true
  }

  dfs()
  return board
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public void SolveSudoku(char[][] board) {
  bool IsValid(int row, int col, char value) {
    for (int i = 0; i < 9; i++) {
      if (board[row][i] == value) return false;
      if (board[i][col] == value) return false;
    }

    int boxRow = row / 3 * 3;
    int boxCol = col / 3 * 3;

    for (int r = boxRow; r < boxRow + 3; r++) {
      for (int c = boxCol; c < boxCol + 3; c++) {
        if (board[r][c] == value) return false;
      }
    }

    return true;
  }

  bool Dfs() {
    for (int row = 0; row < 9; row++) {
      for (int col = 0; col < 9; col++) {
        if (board[row][col] != '.') continue;

        for (char value = '1'; value <= '9'; value++) {
          if (!IsValid(row, col, value)) continue;

          board[row][col] = value;
          if (Dfs()) return true;
          board[row][col] = '.';
        }

        return false;
      }
    }

    return true;
  }

  Dfs();
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def solve_sudoku(board):
    def is_valid(row, col, value):
        for i in range(9):
            if board[row][i] == value:
                return False
            if board[i][col] == value:
                return False

        box_row = row // 3 * 3
        box_col = col // 3 * 3

        for r in range(box_row, box_row + 3):
            for c in range(box_col, box_col + 3):
                if board[r][c] == value:
                    return False

        return True

    def dfs():
        for row in range(9):
            for col in range(9):
                if board[row][col] != '.':
                    continue

                for value in range(1, 10):
                    digit = str(value)
                    if not is_valid(row, col, digit):
                        continue

                    board[row][col] = digit
                    if dfs():
                        return True
                    board[row][col] = '.'

                return False

        return True

    dfs()
    return board`,
              runnable: false,
            },
          ],
          time: 'O(9^81)',
          space: 'O(1)',
          takeaway: 'Fill one blank, recurse, and erase it if the guess leads to a dead end.',
          explanation:
            'Sudoku is a constraint satisfaction problem. Each blank cell must be filled with a digit 1 to 9 such that no digit repeats in its row, column, or 3 by 3 box. Backtracking is ideal: try a digit, check if it is legal, recurse to fill the next blank, and if that leads to a dead end, undo and try another digit.\n\nThe algorithm:\n1. Scan the board row by row, column by column, to find the first empty cell marked with dot.\n2. For that cell, try digits 1 through 9.\n3. For each digit, check legality. It must not already appear in the same row, same column, or same 3 by 3 box.\n4. If legal, place the digit and recurse. If the recursive call returns true, the board is solved. Propagate true upward.\n5. If the recursive call returns false, this digit was wrong. Reset the cell to dot and try the next digit.\n6. If all 9 digits fail, return false. This triggers backtracking at the previous level.\n7. If no empty cell remains, return true. The board is complete.\n\nThe 3 by 3 box containing cell row, col starts at row divided by 3 times 3 and col divided by 3 times 3. We check all 9 cells in that box.\n\nThe worst case is O(9^81). Every blank could try 9 digits, but constraint propagation prunes most branches dramatically in practice. Space is O(1) beyond the board itself because the recursion depth is at most 81, the number of cells.\n\nThe function modifies the board in place and also returns it for convenience.',
          tests: [
            {
              label: 'solve the example board',
              run: 'const board = [[5,3,\'.\',\'.\',7,\'.\',\'.\',\'.\',\'.\'],[6,\'.\',\'.\',1,9,5,\'.\',\'.\',\'.\'],[\'.\',9,8,\'.\',\'.\',\'.\',\'.\',6,\'.\'],[8,\'.\',\'.\',\'.\',6,\'.\',\'.\',\'.\',3],[4,\'.\',\'.\',8,\'.\',3,\'.\',\'.\',1],[7,\'.\',\'.\',\'.\',2,\'.\',\'.\',\'.\',6],[\'.\',6,\'.\',\'.\',\'.\',\'.\',2,8,\'.\'],[\'.\',\'.\',\'.\',4,1,9,\'.\',\'.\',5],[\'.\',\'.\',\'.\',\'.\',8,\'.\',\'.\',7,9]]; return solveSudoku(board)',
              expected: [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]],
            },
            {
              label: 'one blank cell is restored',
              run: 'const board = [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]].map(r => r.slice()); board[0][0] = \'.\'; return solveSudoku(board)',
              expected: [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]],
            },
            {
              label: 'three separate blanks are filled',
              run: 'const board = [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]].map(r => r.slice()); board[4][4] = \'.\'; board[8][0] = \'.\'; board[0][8] = \'.\'; return solveSudoku(board)',
              expected: [[5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],[8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],[9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]],
            },
          ],
        },
      ],
    },
  ],
}

export default recursionBacktracking
