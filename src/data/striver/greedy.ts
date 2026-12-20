import type { StriverModule } from '../../types'

const greedy: StriverModule = {
  id: 'greedy',
  name: 'Greedy Algorithms',
  emoji: '🍬',
  blurb: 'Take the locally best choice and prove it leads to the global best.',
  patterns: [
    {
      name: 'Greedy',
        description: "A greedy algorithm makes the locally optimal choice at each step, hoping it leads to a global optimum. Works when the problem has the greedy-choice property — a locally best move never prevents a globally best solution.",
        keyConcepts: ["Locally optimal choice","Greedy-choice property","Proof by exchange argument","O(n log n) often due to sorting"],
      problems: [
        {
          id: 80,
          title: 'Jump Game - I',
          slug: 'jump-game---i',
          difficulty: 'Core',
          summary:
            'Starting at index 0, each value tells the maximum jump length from that position. Return true if you can reach the last index, otherwise false.',
          examples: [
            { input: 'nums = [2,3,1,1,4]', output: 'true' },
            { input: 'nums = [3,2,1,0,4]', output: 'false' },
          ],
          approach:
            'Track the farthest index reachable using the positions seen so far. If the current index is beyond that limit, a gap exists and the end is unreachable. Otherwise extend the limit with i + nums[i] and continue. Reaching any index in order is safe because every earlier jump has already been accounted for.',
          code: `function canJump(nums) {
  let farthest = 0

  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false
    farthest = Math.max(farthest, i + nums[i])
  }

  return true
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function canJump(nums: number[]): boolean {
  let farthest = 0

  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false
    farthest = Math.max(farthest, i + nums[i])
  }

  return true
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public bool CanJump(int[] nums) {
  int farthest = 0;

  for (int i = 0; i < nums.Length; i++) {
    if (i > farthest) return false;
    farthest = Math.Max(farthest, i + nums[i]);
  }

  return true;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def can_jump(nums):
    farthest = 0

    for i in range(len(nums)):
        if i > farthest:
            return False
        farthest = max(farthest, i + nums[i])

    return True`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Do not simulate every path — just maintain the single farthest reachable index.',
          explanation:
            'We want to know if we can reach the last index starting from index 0, where each position tells us the maximum jump length from there.\n\nThe key insight is that we don\u2019t need to explore every possible path. Instead, we track the farthest index we can reach using any position we\u2019ve seen so far. As we walk through the array from left to right:\n- If the current index i is beyond farthest, we can\u2019t even reach position i, so the end is unreachable.\n- Otherwise, we can reach i, so we update farthest to max(farthest, i + nums[i]).\n\nIf we finish the loop without finding an unreachable index, we can reach the end.\n\nThis works because we process indices in order, so when we\u2019re at position i, we\u2019ve already considered all positions before i and know the farthest we can reach from them.\n\nO(n) time, O(1) space.\n\nExample: nums = [2, 3, 1, 1, 4].\n- i=0: farthest=0, i<=farthest. farthest = max(0, 0+2) = 2.\n- i=1: 1<=2. farthest = max(2, 1+3) = 4.\n- i=2: 2<=4. farthest = max(4, 2+1) = 4.\n- i=3: 3<=4. farthest = max(4, 3+1) = 4.\n- i=4: 4<=4. farthest = max(4, 4+4) = 8.\n- Return true. ✓',
          tests: [
            {
              label: 'nums = [2,3,1,1,4]',
              run: 'return canJump([2,3,1,1,4])',
              expected: true,
            },
            {
              label: 'nums = [3,2,1,0,4] with a gap at index 3',
              run: 'return canJump([3,2,1,0,4])',
              expected: false,
            },
            {
              label: 'single element [0] is already at the last index',
              run: 'return canJump([0])',
              expected: true,
            },
          ],
        },
        {
          id: 81,
          title: 'Valid Parenthesis Checker',
          slug: 'valid-paranthesis-checker',
          difficulty: 'Pro',
          summary:
            'Given a string containing only "(" and ")", return the minimum number of parentheses that must be removed so the remaining string is valid.',
          examples: [
            { input: 's = "(()"', output: '1' },
            { input: 's = "()())"', output: '1' },
          ],
          approach:
            'Scan left to right and count how many opening brackets are waiting for a match. A closing bracket with an opening available pairs up; otherwise it is unmatched and must be removed. At the end, any opening brackets still waiting are also unmatched. Their sum is exactly the minimum removals, because each removal fixes one offending bracket and no bracket needs to be counted twice.',
          code: `function minRemoveToMakeValid(s) {
  let open = 0
  let removals = 0

  for (const char of s) {
    if (char === '(') {
      open++
    } else if (char === ')') {
      if (open > 0) open--
      else removals++
    }
  }

  return removals + open
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function minRemoveToMakeValid(s: string): number {
  let open = 0
  let removals = 0

  for (const char of s) {
    if (char === '(') {
      open++
    } else if (char === ')') {
      if (open > 0) open--
      else removals++
    }
  }

  return removals + open
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MinRemoveToMakeValid(string s) {
  int open = 0;
  int removals = 0;

  foreach (char c in s) {
    if (c == '(') {
      open++;
    } else if (c == ')') {
      if (open > 0) open--;
      else removals++;
    }
  }

  return removals + open;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def min_remove_to_make_valid(s):
    open_count = 0
    removals = 0

    for char in s:
        if char == '(':
            open_count += 1
        elif char == ')':
            if open_count > 0:
                open_count -= 1
            else:
                removals += 1

    return removals + open_count`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Every closing bracket without a partner and every leftover opening bracket is one removal.',
          explanation:
            'We want to remove the minimum number of parentheses so the remaining string is valid (every opening has a matching closing in the right order).\n\nScan left to right, tracking two counts:\n- open: number of unmatched opening brackets we\u2019ve seen\n- removals: number of closing brackets that have no matching opening\n\nFor each character:\n- If it\u2019s an opening bracket (, increment open.\n- If it\u2019s a closing bracket ):\n  - If open > 0, there\u2019s an unmatched opening to pair with, so decrement open.\n  - Otherwise, this closing bracket is unmatched, so increment removals.\n\nAt the end, any remaining open brackets are unmatched and must be removed too.\n\nTotal removals = removals + open.\n\nThis is optimal because each removal fixes exactly one offending bracket, and we never remove more than necessary.\n\nO(n) time, O(1) space.\n\nExample: s = \"()())(\".\n- (: open=1\n- ): open>0, open=0\n- (: open=1\n- ): open>0, open=0\n- ): open=0, removals=1\n- (: open=1\n- Result: removals + open = 1 + 1 = 2.\n\nThe valid strings we can form by removing 2: \"()()\" (remove index 4 and 5). ✓',
          tests: [
            {
              label: 's = "(()"',
              run: 'return minRemoveToMakeValid("(()")',
              expected: 1,
            },
            {
              label: 's = "()())"',
              run: 'return minRemoveToMakeValid("()())")',
              expected: 1,
            },
            {
              label: 'all brackets unmatched: s = "))(("',
              run: 'return minRemoveToMakeValid("))((")',
              expected: 4,
            },
          ],
        },
        {
          id: 82,
          title: 'Candy',
          slug: 'candy',
          difficulty: 'Pro',
          summary:
            'Children stand in a line with ratings, and every child gets at least one candy. A child with a higher rating than a neighbour must get more candy, so return the minimum total candies needed.',
          examples: [
            { input: 'ratings = [1,0,2]', output: '5' },
            { input: 'ratings = [1,2,2]', output: '4' },
          ],
          approach:
            'Start everyone with one candy. A left-to-right pass fixes every rising slope by giving one more than the left neighbour. A right-to-left pass fixes every falling slope by giving one more than the right neighbour. Taking the maximum of the two requirements at each position satisfies both sides at once, and the sum is minimal.',
          code: `function candy(ratings) {
  const n = ratings.length
  const candies = new Array(n).fill(1)

  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) {
      candies[i] = candies[i - 1] + 1
    }
  }

  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.max(candies[i], candies[i + 1] + 1)
    }
  }

  let total = 0
  for (const count of candies) total += count

  return total
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function candy(ratings: number[]): number {
  const n = ratings.length
  const candies: number[] = new Array(n).fill(1)

  for (let i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) {
      candies[i] = candies[i - 1] + 1
    }
  }

  for (let i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.max(candies[i], candies[i + 1] + 1)
    }
  }

  let total = 0
  for (const count of candies) total += count

  return total
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int Candy(int[] ratings) {
  int n = ratings.Length;
  int[] candies = new int[n];
  Array.Fill(candies, 1);

  for (int i = 1; i < n; i++) {
    if (ratings[i] > ratings[i - 1]) {
      candies[i] = candies[i - 1] + 1;
    }
  }

  for (int i = n - 2; i >= 0; i--) {
    if (ratings[i] > ratings[i + 1]) {
      candies[i] = Math.Max(candies[i], candies[i + 1] + 1);
    }
  }

  int total = 0;
  foreach (var count in candies) total += count;

  return total;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def candy(ratings):
    n = len(ratings)
    candies = [1] * n

    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            candies[i] = candies[i - 1] + 1

    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            candies[i] = max(candies[i], candies[i + 1] + 1)

    return sum(candies)`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'A rising slope and a falling slope need two passes — take the larger demand at each child.',
          explanation:
            'We need to give candies to children such that every child gets at least one, and a child with a higher rating than an adjacent neighbor gets more candy than that neighbor.\n\nTwo passes are needed because the constraint works in both directions:\n1. Left-to-right: if ratings[i] > ratings[i-1], child i needs more candy than child i-1.\n2. Right-to-left: if ratings[i] > ratings[i+1], child i needs more candy than child i+1.\n\nAfter both passes, taking the maximum of the two values at each position satisfies both constraints simultaneously.\n\nStarting everyone with 1 candy ensures the minimum constraint is met.\n\nExample: ratings = [1, 0, 2].\n- Initial: [1, 1, 1]\n- Left-to-right: ratings[2] > ratings[1], so candies[2] = candies[1] + 1 = 2. Result: [1, 1, 2].\n- Right-to-left: ratings[1] > ratings[2]? No. ratings[0] > ratings[1]? Yes, candies[0] = max(1, candies[1] + 1) = 2. Result: [2, 1, 2].\n- Total: 5. ✓',
          tests: [
            {
              label: 'ratings = [1,0,2]',
              run: 'return candy([1,0,2])',
              expected: 5,
            },
            {
              label: 'ratings = [1,2,2] with equal neighbours',
              run: 'return candy([1,2,2])',
              expected: 4,
            },
            {
              label: 'strictly rising ratings = [1,2,3]',
              run: 'return candy([1,2,3])',
              expected: 6,
            },
          ],
        },
      ],
    },
    {
      name: 'Intervals & Scheduling',
      problems: [
        {
          id: 83,

            patternId: 'intervals-&-scheduling',
          title: 'N meetings in one room',
          slug: 'n-meetings-in-one-room',
          difficulty: 'Core',
          summary:
            'Given the start and end times of n meetings, find the maximum number that can be held in one room. A meeting can start exactly when the previous one ends.',
          examples: [
            {
              input: 'start = [1,3,0,5,8,5], end = [2,4,6,7,9,9]',
              output: '4',
            },
            { input: 'start = [1,3], end = [2,4]', output: '2' },
          ],
          approach:
            'Greedily pick the meeting that finishes earliest, because leaving the room free sooner can never hurt future choices. Sort all meetings by end time, then keep any meeting whose start is at or after the last chosen end. This exchange argument proves the greedy count is optimal. It is the classic interval scheduling activity-selection algorithm.',
          code: `function maxMeetings(start, end) {
  const meetings = start.map((value, index) => ({
    start: value,
    end: end[index],
  }))

  meetings.sort((a, b) => a.end - b.end)

  let count = 0
  let lastEnd = -Infinity

  for (const meeting of meetings) {
    if (meeting.start >= lastEnd) {
      count++
      lastEnd = meeting.end
    }
  }

  return count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `interface Meeting {
  start: number
  end: number
}

function maxMeetings(start: number[], end: number[]): number {
  const meetings: Meeting[] = start.map((value, index) => ({
    start: value,
    end: end[index],
  }))

  meetings.sort((a, b) => a.end - b.end)

  let count = 0
  let lastEnd = -Infinity

  for (const meeting of meetings) {
    if (meeting.start >= lastEnd) {
      count++
      lastEnd = meeting.end
    }
  }

  return count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class Meeting {
  public int Start { get; set; }
  public int End { get; set; }
}

public int MaxMeetings(int[] start, int[] end) {
  var meetings = start.Select((value, index) => new Meeting {
    Start = value,
    End = end[index]
  }).ToList();

  meetings.Sort((a, b) => a.End.CompareTo(b.End));

  int count = 0;
  int lastEnd = int.MinValue;

  foreach (var meeting in meetings) {
    if (meeting.Start >= lastEnd) {
      count++;
      lastEnd = meeting.End;
    }
  }

  return count;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def max_meetings(start, end):
    meetings = [(start[i], end[i]) for i in range(len(start))]
    meetings.sort(key=lambda x: x[1])

    count = 0
    last_end = -float('inf')

    for s, e in meetings:
        if s >= last_end:
            count += 1
            last_end = e

    return count`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(n)',
          takeaway: 'Always take the meeting that ends first — it leaves the most room for everything else.',
          explanation:
            'We want to schedule the maximum number of non-overlapping meetings in a single room. A meeting can start exactly when the previous one ends (touching endpoints are allowed).\n\nThe greedy choice is to always pick the meeting that ends earliest. This leaves the maximum remaining time for future meetings, which is optimal by an exchange argument: any optimal solution can be transformed to include the earliest-ending meeting without reducing the count.\n\nAlgorithm:\n1. Sort all meetings by end time.\n2. Iterate through meetings in order.\n3. Keep a meeting if its start time is >= the end time of the last kept meeting.\n4. Count the kept meetings.\n\nO(n log n) for sorting, O(n) for the scan, O(n) space for storing meetings.\n\nExample: start = [1, 3, 0, 5, 8, 5], end = [2, 4, 6, 7, 9, 9].\n- Sort by end: (1,2), (3,4), (0,6), (5,7), (8,9), (5,9)\n- Keep (1,2): lastEnd=2, count=1\n- Keep (3,4): 3>=2, lastEnd=4, count=2\n- Skip (0,6): 0<4\n- Skip (5,7): 5>=4, lastEnd=7, count=3\n- Keep (8,9): 8>=7, lastEnd=9, count=4\n- Skip (5,9): 5<9\n- Result: 4. ✓',
          tests: [
            {
              label: 'start = [1,3,0,5,8,5], end = [2,4,6,7,9,9]',
              run: 'return maxMeetings([1,3,0,5,8,5], [2,4,6,7,9,9])',
              expected: 4,
            },
            {
              label: 'start = [1,3], end = [2,4]',
              run: 'return maxMeetings([1,3], [2,4])',
              expected: 2,
            },
            {
              label: 'meetings that touch at the endpoint can both run',
              run: 'return maxMeetings([1,2], [2,3])',
              expected: 2,
            },
          ],
        },
        {
          id: 84,

            patternId: 'intervals-&-scheduling',
          title: 'Insert Interval',
          slug: 'insert-interval',
          difficulty: 'Core',
          summary:
            'A list of non-overlapping intervals is sorted by start time. Insert a new interval, merging any overlaps, and return the resulting sorted list.',
          examples: [
            {
              input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]',
              output: '[[1,5],[6,9]]',
            },
            {
              input: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]',
              output: '[[1,2],[3,10],[12,16]]',
            },
          ],
          approach:
            'Copy every interval that ends before the new one starts, because those cannot overlap. Then absorb every interval that starts before the merged interval ends, growing its start and end as needed. Append the merged interval, followed by the untouched remainder. Since the input is already sorted, a single pass produces the correct sorted output.',
          code: `function insertInterval(intervals, newInterval) {
  const result = []
  let i = 0

  while (i < intervals.length && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i])
    i++
  }

  let start = newInterval[0]
  let end = newInterval[1]

  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0])
    end = Math.max(end, intervals[i][1])
    i++
  }

  result.push([start, end])

  while (i < intervals.length) {
    result.push(intervals[i])
    i++
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function insertInterval(intervals: number[][], newInterval: number[]): number[][] {
  const result: number[][] = []
  let i = 0

  while (i < intervals.length && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i])
    i++
  }

  let start = newInterval[0]
  let end = newInterval[1]

  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0])
    end = Math.max(end, intervals[i][1])
    i++
  }

  result.push([start, end])

  while (i < intervals.length) {
    result.push(intervals[i])
    i++
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[][] Insert(int[][] intervals, int[] newInterval) {
  var result = new List<int[]>();
  int i = 0;

  while (i < intervals.Length && intervals[i][1] < newInterval[0]) {
    result.Add(intervals[i]);
    i++;
  }

  int start = newInterval[0];
  int end = newInterval[1];

  while (i < intervals.Length && intervals[i][0] <= end) {
    start = Math.Min(start, intervals[i][0]);
    end = Math.Max(end, intervals[i][1]);
    i++;
  }

  result.Add(new int[] { start, end });

  while (i < intervals.Length) {
    result.Add(intervals[i]);
    i++;
  }

  return result.ToArray();
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def insert_interval(intervals, new_interval):
    result = []
    i = 0

    while i < len(intervals) and intervals[i][1] < new_interval[0]:
        result.append(intervals[i])
        i += 1

    start = new_interval[0]
    end = new_interval[1]

    while i < len(intervals) and intervals[i][0] <= end:
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1

    result.append([start, end])

    while i < len(intervals):
        result.append(intervals[i])
        i += 1

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Three phases: copy the left, merge the middle, copy the right.',
          explanation:
            'We want to insert a new interval into a sorted list of non-overlapping intervals, merging any overlaps.\n\nSince the input is already sorted by start time, we can do this in a single pass:\n1. Copy all intervals that end before the new interval starts. These cannot overlap with the new interval.\n2. For all intervals that overlap with the new interval (start <= merged end), merge them by taking the min of starts and max of ends.\n3. Add the merged interval.\n4. Copy all remaining intervals.\n\nThe key insight is that because the input is sorted, all overlapping intervals are contiguous, so we can process them in one linear pass.\n\nO(n) time, O(n) space for the result.\n\nExample: intervals = [[1,3],[6,9]], newInterval = [2,5].\n- Copy [1,3] (ends at 3, which is >= 2, so actually it overlaps)... wait, let me re-read.\n\nActually: intervals[i][1] < newInterval[0] means intervals[i][1] < 2. [1,3] has 3 < 2? No. So we don\u2019t copy [1,3].\n- start=2, end=5.\n- intervals[0][0]=1 <= 5: start=min(2,1)=1, end=max(5,3)=5. i=1.\n- intervals[1][0]=6 <= 5? No. Stop.\n- Push [1,5].\n- Copy remaining: [6,9].\n- Result: [[1,5],[6,9]]. ✓',
          tests: [
            {
              label: 'intervals = [[1,3],[6,9]], newInterval = [2,5]',
              run: 'return insertInterval([[1,3],[6,9]], [2,5])',
              expected: [[1, 5], [6, 9]],
            },
            {
              label: 'newInterval = [4,8] bridges three intervals',
              run: 'return insertInterval([[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8])',
              expected: [[1, 2], [3, 10], [12, 16]],
            },
            {
              label: 'empty interval list',
              run: 'return insertInterval([], [5,7])',
              expected: [[5, 7]],
            },
          ],
        },
        {
          id: 85,

            patternId: 'intervals-&-scheduling',
          title: 'Non-overlapping Intervals',
          slug: 'non-overlapping-intervals',
          difficulty: 'Core',
          summary:
            'Given a list of intervals, return the minimum number that must be removed so the rest do not overlap. Touching endpoints count as non-overlapping.',
          examples: [
            { input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]', output: '1' },
            { input: 'intervals = [[1,2],[1,2],[1,2]]', output: '2' },
          ],
          approach:
            'Instead of counting removals directly, count how many intervals can be kept. Sort by end time and keep an interval whenever it starts at or after the last kept end. Choosing the earliest finish is always at least as good for the remaining intervals. Removals are simply the total count minus the kept count.',
          code: `function eraseOverlapIntervals(intervals) {
  intervals.sort((a, b) => a[1] - b[1])

  let kept = 0
  let lastEnd = -Infinity

  for (const [start, end] of intervals) {
    if (start >= lastEnd) {
      kept++
      lastEnd = end
    }
  }

  return intervals.length - kept
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function eraseOverlapIntervals(intervals: number[][]): number {
  intervals.sort((a, b) => a[1] - b[1])

  let kept = 0
  let lastEnd = -Infinity

  for (const [start, end] of intervals) {
    if (start >= lastEnd) {
      kept++
      lastEnd = end
    }
  }

  return intervals.length - kept
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int EraseOverlapIntervals(int[][] intervals) {
  Array.Sort(intervals, (a, b) => a[1].CompareTo(b[1]));

  int kept = 0;
  int lastEnd = int.MinValue;

  foreach (var interval in intervals) {
    if (interval[0] >= lastEnd) {
      kept++;
      lastEnd = interval[1];
    }
  }

  return intervals.Length - kept;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda x: x[1])

    kept = 0
    last_end = -float('inf')

    for start, end in intervals:
        if start >= last_end:
            kept += 1
            last_end = end

    return len(intervals) - kept`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(1) extra',
          takeaway: 'Maximise the intervals you keep by always taking the one that ends soonest.',
          explanation:
            'We want to remove the minimum number of intervals so the rest don\u2019t overlap. This is equivalent to keeping the maximum number of non-overlapping intervals.\n\nThe greedy strategy: sort by end time and greedily keep intervals that don\u2019t overlap with the last kept one. This works because choosing the interval that ends earliest leaves the most room for future intervals.\n\nAlgorithm:\n1. Sort intervals by end time.\n2. Iterate through sorted intervals.\n3. Keep an interval if its start >= last kept end.\n4. Answer = total intervals - kept intervals.\n\nO(n log n) for sorting, O(n) for the scan, O(1) extra space.\n\nExample: intervals = [[1,2],[2,3],[3,4],[1,3]].\n- Sort by end: [[1,2],[1,3],[2,3],[3,4]]\n- Keep [1,2]: lastEnd=2, kept=1\n- Skip [1,3]: 1<2\n- Keep [2,3]: 2>=2, lastEnd=3, kept=2\n- Keep [3,4]: 3>=3, lastEnd=4, kept=3\n- Removals: 4-3=1. ✓',
          tests: [
            {
              label: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
              run: 'return eraseOverlapIntervals([[1,2],[2,3],[3,4],[1,3]])',
              expected: 1,
            },
            {
              label: 'three identical intervals',
              run: 'return eraseOverlapIntervals([[1,2],[1,2],[1,2]])',
              expected: 2,
            },
            {
              label: 'already non-overlapping intervals need no removals',
              run: 'return eraseOverlapIntervals([[1,2],[2,3]])',
              expected: 0,
            },
          ],
        },
        {
          id: 86,

            patternId: 'intervals-&-scheduling',
          title: 'Minimum number of platforms required for a railway',
          slug: 'minimum-number-of-platforms-required-for-a-railway',
          difficulty: 'Core',
          summary:
            'Given the arrival and departure times of trains, return the minimum number of platforms so that no train has to wait. A train leaving at time t frees the platform for one arriving at t.',
          examples: [
            {
              input:
                'arrivals = [900,940,950,1100,1500,1800], departures = [910,1200,1120,1130,1900,2000]',
              output: '3',
            },
            {
              input: 'arrivals = [900,1100,1235], departures = [1000,1200,1240]',
              output: '1',
            },
          ],
          approach:
            'Sort arrivals and departures separately, then sweep the timeline with one pointer on each list. When the next event is an arrival, one more platform is in use; when it is a departure, one is freed. Ties are handled by freeing the platform first, so a train arriving exactly when another leaves can reuse it. The peak number in use is the answer.',
          code: `function findPlatforms(arrivals, departures) {
  arrivals.sort((a, b) => a - b)
  departures.sort((a, b) => a - b)

  let platforms = 0
  let maxPlatforms = 0
  let i = 0
  let j = 0

  while (i < arrivals.length) {
    if (arrivals[i] < departures[j]) {
      platforms++
      maxPlatforms = Math.max(maxPlatforms, platforms)
      i++
    } else {
      platforms--
      j++
    }
  }

  return maxPlatforms
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findPlatforms(arrivals: number[], departures: number[]): number {
  arrivals.sort((a, b) => a - b)
  departures.sort((a, b) => a - b)

  let platforms = 0
  let maxPlatforms = 0
  let i = 0
  let j = 0

  while (i < arrivals.length) {
    if (arrivals[i] < departures[j]) {
      platforms++
      maxPlatforms = Math.max(maxPlatforms, platforms)
      i++
    } else {
      platforms--
      j++
    }
  }

  return maxPlatforms
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindPlatforms(int[] arrivals, int[] departures) {
  Array.Sort(arrivals);
  Array.Sort(departures);

  int platforms = 0;
  int maxPlatforms = 0;
  int i = 0;
  int j = 0;

  while (i < arrivals.Length) {
    if (arrivals[i] < departures[j]) {
      platforms++;
      maxPlatforms = Math.Max(maxPlatforms, platforms);
      i++;
    } else {
      platforms--;
      j++;
    }
  }

  return maxPlatforms;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_platforms(arrivals, departures):
    arrivals.sort()
    departures.sort()

    platforms = 0
    max_platforms = 0
    i = 0
    j = 0

    while i < len(arrivals):
        if arrivals[i] < departures[j]:
            platforms += 1
            max_platforms = max(max_platforms, platforms)
            i += 1
        else:
            platforms -= 1
            j += 1

    return max_platforms`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(1) extra',
          takeaway: 'Merge the two sorted timelines and track how many platforms are busy at once.',
          explanation:
            'We need to find the maximum number of trains at the station at the same time, which equals the minimum platforms needed.\n\nSort arrival and departure times separately. Then sweep through the timeline with two pointers:\n- If the next event is an arrival (arrival time < departure time), a platform is needed.\n- If the next event is a departure (arrival time >= departure time), a platform is freed.\n\nWhen arrival time equals departure time, we process the departure first (freeing the platform), so an arriving train can reuse it.\n\nThe peak number of platforms in use at any time is the answer.\n\nExample: arrivals = [900, 940, 950, 1100, 1500, 1800], departures = [910, 1200, 1120, 1130, 1900, 2000].\n- Sort arrivals: [900, 940, 950, 1100, 1500, 1800]\n- Sort departures: [910, 1120, 1130, 1200, 1900, 2000]\n- Sweep:\n  - 900 < 910: platforms=1, max=1, i=1\n  - 940 > 910: platforms=0, j=1\n  - 940 < 1120: platforms=1, max=1, i=2\n  - 950 < 1120: platforms=2, max=2, i=3\n  - 1100 < 1120: platforms=3, max=3, i=4\n  - 1500 > 1120: platforms=2, j=2\n  - 1500 > 1130: platforms=1, j=3\n  - 1500 > 1200: platforms=0, j=4\n  - 1500 < 1900: platforms=1, max=3, i=5\n  - 1800 < 1900: platforms=2, max=3, i=6\n- Result: 3. ✓',
          tests: [
            {
              label: 'six trains need a peak of 3 platforms',
              run: 'return findPlatforms([900,940,950,1100,1500,1800], [910,1200,1120,1130,1900,2000])',
              expected: 3,
            },
            {
              label: 'staggered trains need only one platform',
              run: 'return findPlatforms([900,1100,1235], [1000,1200,1240])',
              expected: 1,
            },
            {
              label: 'arrival at the exact departure time reuses the platform',
              run: 'return findPlatforms([900,1000], [1000,1100])',
              expected: 1,
            },
          ],
        },
        {
          id: 87,

            patternId: 'intervals-&-scheduling',
          title: 'Job sequencing Problem',
          slug: 'job-sequencing-problem',
          difficulty: 'Core',
          summary:
            'Each job has a deadline and a profit and takes one unit of time, and only one job runs at a time. Schedule jobs to maximise total profit and return the number of jobs done with that profit.',
          examples: [
            {
              input: 'deadlines = [4,1,1,1], profits = [20,10,40,30]',
              output: '{ jobs: 2, profit: 60 }',
            },
            {
              input: 'deadlines = [1,2,2], profits = [100,19,27]',
              output: '{ jobs: 2, profit: 127 }',
            },
          ],
          approach:
            'Sort jobs by profit descending so the most valuable job is considered first. For each job, place it in the latest free slot at or before its deadline, because a later slot keeps earlier slots available for tighter deadlines. If no slot is free, skip the job. A boolean slot array makes the search simple and correct.',
          code: `function jobSequencing(deadlines, profits) {
  const jobs = profits.map((profit, index) => ({
    deadline: deadlines[index],
    profit,
  }))

  jobs.sort((a, b) => b.profit - a.profit)

  const maxDeadline = Math.max(...deadlines)
  const slots = new Array(maxDeadline + 1).fill(false)

  let count = 0
  let totalProfit = 0

  for (const job of jobs) {
    for (let slot = job.deadline; slot > 0; slot--) {
      if (!slots[slot]) {
        slots[slot] = true
        count++
        totalProfit += job.profit
        break
      }
    }
  }

  return { jobs: count, profit: totalProfit }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `interface Job {
    deadline: number
    profit: number
}

function jobSequencing(deadlines: number[], profits: number[]): { jobs: number; profit: number } {
  const jobs: Job[] = profits.map((profit, index) => ({
    deadline: deadlines[index],
    profit,
  }))

  jobs.sort((a, b) => b.profit - a.profit)

  const maxDeadline = Math.max(...deadlines)
  const slots: boolean[] = new Array(maxDeadline + 1).fill(false)

  let count = 0
  let totalProfit = 0

  for (const job of jobs) {
    for (let slot = job.deadline; slot > 0; slot--) {
      if (!slots[slot]) {
        slots[slot] = true
        count++
        totalProfit += job.profit
        break
      }
    }
  }

  return { jobs: count, profit: totalProfit }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class Job {
  public int Deadline { get; set; }
  public int Profit { get; set; }
}

public (int Jobs, int Profit) JobSequencing(int[] deadlines, int[] profits) {
  var jobs = profits.Select((profit, index) => new Job {
    Deadline = deadlines[index],
    Profit = profit
  }).ToList();

  jobs.Sort((a, b) => b.Profit.CompareTo(a.Profit));

  int maxDeadline = deadlines.Max();
  var slots = new bool[maxDeadline + 1];

  int count = 0;
  int totalProfit = 0;

  foreach (var job in jobs) {
    for (int slot = job.Deadline; slot > 0; slot--) {
      if (!slots[slot]) {
        slots[slot] = true;
        count++;
        totalProfit += job.Profit;
        break;
      }
    }
  }

  return (count, totalProfit);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def job_sequencing(deadlines, profits):
    jobs = [(profits[i], deadlines[i]) for i in range(len(deadlines))]
    jobs.sort(key=lambda x: x[0], reverse=True)

    max_deadline = max(deadlines)
    slots = [False] * (max_deadline + 1)

    count = 0
    total_profit = 0

    for profit, deadline in jobs:
        for slot in range(deadline, 0, -1):
            if not slots[slot]:
                slots[slot] = True
                count += 1
                total_profit += profit
                break

    return count, total_profit`,
              runnable: false,
            },
          ],
          time: 'O(n²)',
          space: 'O(n)',
          takeaway: 'Take profits in descending order and park each job in the latest free slot before its deadline.',
          explanation:
            'We want to schedule jobs to maximize total profit. Each job takes 1 unit of time, has a deadline, and yields a profit if completed by its deadline. Only one job can run at a time.\n\nThe greedy strategy: sort jobs by profit descending, so we consider the most valuable jobs first. For each job, place it in the latest available slot at or before its deadline. This keeps earlier slots available for jobs with tighter deadlines.\n\nAlgorithm:\n1. Sort jobs by profit descending.\n2. Create a boolean slot array of size max_deadline + 1.\n3. For each job, try to place it in the latest free slot at or before its deadline.\n4. If placed, add its profit and increment the count.\n\nO(n²) time in the worst case (each job scans up to n slots), O(n) space for the slots array.\n\nExample: deadlines = [4, 1, 1, 1], profits = [20, 10, 40, 30].\n- Sort by profit: [(40, deadline=1), (30, deadline=1), (20, deadline=4), (10, deadline=1)]\n- Job profit=40, deadline=1: slot 1 is free, place it. count=1, profit=40.\n- Job profit=30, deadline=1: slot 1 is taken, skip.\n- Job profit=20, deadline=4: slot 4 is free, place it. count=2, profit=60.\n- Job profit=10, deadline=1: slot 1 is taken, skip.\n- Result: 2 jobs, 60 profit. ✓',
          tests: [
            {
              label: 'deadlines = [4,1,1,1], profits = [20,10,40,30]',
              run: 'return jobSequencing([4,1,1,1], [20,10,40,30])',
              expected: { jobs: 2, profit: 60 },
            },
            {
              label: 'deadlines = [1,2,2], profits = [100,19,27]',
              run: 'return jobSequencing([1,2,2], [100,19,27])',
              expected: { jobs: 2, profit: 127 },
            },
            {
              label: 'single job',
              run: 'return jobSequencing([1], [5])',
              expected: { jobs: 1, profit: 5 },
            },
          ],
        },
      ],
    },
  ],
}

export default greedy

