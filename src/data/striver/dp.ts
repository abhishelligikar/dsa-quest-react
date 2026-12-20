import type { StriverModule } from '../../types'

const dp: StriverModule = {
  id: 'dp',
  name: 'Dynamic Programming',
  emoji: '🧩',
  blurb: 'Break problems into states, cache the answers, and build up.',
  patterns: [
    {
      name: 'State Transition DP',
        description: "Dynamic programming breaks a problem into overlapping subproblems. Define a state (e.g., dp[i] = best answer up to index i), write a transition (how to compute dp[i] from earlier states), and cache results to avoid recomputation.",
        keyConcepts: ["State definition","Transition relation","Memoization or tabulation","Overlapping subproblems","Optimal substructure"],
      problems: [
        {
          id: 147,
          title: 'Frog jump with K distances',
          slug: 'frog-jump-with-k-distances',
          difficulty: 'Core',
          summary:
            'A frog can jump up to k stones forward, and each jump costs the absolute height difference. Return the minimum total energy needed to reach the last stone.',
          examples: [
            { input: 'heights = [30,10,60,10,60,50], k = 2', output: '40' },
            { input: 'heights = [10,20,30,10], k = 2', output: '20' },
          ],
          approach:
            'Define dp[i] as the minimum energy needed to reach stone i. From stone i you may jump back to any stone i - j where j is between 1 and k, so dp[i] is the minimum of dp[i - j] plus the absolute height difference. The base case dp[0] = 0 because you already stand on the first stone. Trying every allowed jump guarantees the cheapest route is found.',
          code: `function frogJumpK(heights, k) {
  const n = heights.length
  const dp = new Array(n).fill(Infinity)
  dp[0] = 0

  for (let i = 1; i < n; i++) {
    for (let j = 1; j <= k && i - j >= 0; j++) {
      const cost = dp[i - j] + Math.abs(heights[i] - heights[i - j])
      dp[i] = Math.min(dp[i], cost)
    }
  }

  return dp[n - 1]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function frogJumpK(heights: number[], k: number): number {
  const n = heights.length
  const dp: number[] = new Array(n).fill(Infinity)
  dp[0] = 0

  for (let i = 1; i < n; i++) {
    for (let j = 1; j <= k && i - j >= 0; j++) {
      const cost = dp[i - j] + Math.abs(heights[i] - heights[i - j])
      dp[i] = Math.min(dp[i], cost)
    }
  }

  return dp[n - 1]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FrogJumpK(int[] heights, int k) {
  int n = heights.Length;
  var dp = new int[n];
  Array.Fill(dp, int.MaxValue);
  dp[0] = 0;

  for (int i = 1; i < n; i++) {
    for (int j = 1; j <= k && i - j >= 0; j++) {
      int cost = dp[i - j] + Math.Abs(heights[i] - heights[i - j]);
      dp[i] = Math.Min(dp[i], cost);
    }
  }
  return dp[n - 1];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def frog_jump_k(heights, k):
    n = len(heights)
    dp = [float('inf')] * n
    dp[0] = 0

    for i in range(1, n):
        for j in range(1, min(k, i) + 1):
            dp[i] = min(dp[i], dp[i - j] + abs(heights[i] - heights[i - j]))

    return dp[n - 1]`,
              runnable: false,
            },
          ],
          time: 'O(nk)',
          space: 'O(n)',
          takeaway: 'Each state looks back at most k steps — try them all and keep the cheapest.',
          tests: [
            { label: 'heights = [30,10,60,10,60,50], k = 2', run: 'return frogJumpK([30,10,60,10,60,50], 2)', expected: 40 },
            { label: 'heights = [10,20,30,10], k = 2', run: 'return frogJumpK([10,20,30,10], 2)', expected: 20 },
            { label: 'single stone, k = 1', run: 'return frogJumpK([10], 1)', expected: 0 },
          ],
        },
        {
          id: 148,
          title: 'House robber',
          slug: 'house-robber',
          difficulty: 'Core',
          summary:
            'Each house holds some money, but stealing from two adjacent houses triggers the alarm. Return the maximum amount you can rob without robbing neighbours.',
          examples: [
            { input: 'nums = [2,7,9,3,1]', output: '12' },
            { input: 'nums = [1,2,3,1]', output: '4' },
          ],
          approach:
            'Let dp[i] be the most money you can rob from the first i + 1 houses. For house i you either skip it and keep dp[i - 1], or rob it and add nums[i] to dp[i - 2]. The base cases are dp[0] = nums[0] and dp[1] = max(nums[0], nums[1]). Only two previous values are ever needed, so the table collapses to two variables.',
          code: `function rob(nums) {
  let prev2 = 0
  let prev1 = 0

  for (const num of nums) {
    const current = Math.max(prev1, prev2 + num)
    prev2 = prev1
    prev1 = current
  }

  return prev1
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function rob(nums: number[]): number {
  let prev2 = 0
  let prev1 = 0

  for (const num of nums) {
    const current = Math.max(prev1, prev2 + num)
    prev2 = prev1
    prev1 = current
  }

  return prev1
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int Rob(int[] nums) {
  int prev2 = 0;
  int prev1 = 0;
  foreach (int num in nums) {
    int current = Math.Max(prev1, prev2 + num);
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def rob(nums):
    prev2 = 0
    prev1 = 0

    for num in nums:
        current = max(prev1, prev2 + num)
        prev2 = prev1
        prev1 = current

    return prev1`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'At every house the choice is skip it or rob it — the better of the two wins.',
          tests: [
            { label: 'nums = [2,7,9,3,1]', run: 'return rob([2,7,9,3,1])', expected: 12 },
            { label: 'nums = [1,2,3,1]', run: 'return rob([1,2,3,1])', expected: 4 },
            { label: 'empty array', run: 'return rob([])', expected: 0 },
          ],
        },
        {
          id: 149,
          title: "Ninja's training",
          slug: 'course-schedule-iii',
          difficulty: 'Core',
          summary:
            'A ninja trains for n days and earns points depending on the activity chosen each day. The same activity cannot be performed on two consecutive days — return the maximum total points.',
          examples: [
            { input: 'points = [[1,2,5],[3,1,1],[3,3,3]]', output: '11' },
            { input: 'points = [[10,40,70],[20,50,80],[30,60,90]]', output: '210' },
          ],
          approach:
            'dp[day][activity] is the maximum points earned up to this day when the last activity performed is activity. On the next day you may pick any activity except the previous one, so add today&apos;s points to the best of the other two states. The base case is day 0, where each activity simply earns its own points. Taking the maximum over the final day gives the answer.',
          code: `function ninjaTraining(points) {
  const n = points.length
  const dp = new Array(n).fill(null).map(() => new Array(3).fill(0))

  dp[0] = [...points[0]]

  for (let day = 1; day < n; day++) {
    for (let activity = 0; activity < 3; activity++) {
      let best = 0
      for (let prev = 0; prev < 3; prev++) {
        if (prev !== activity) best = Math.max(best, dp[day - 1][prev])
      }
      dp[day][activity] = points[day][activity] + best
    }
  }

  return Math.max(...dp[n - 1])
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function ninjaTraining(points: number[][]): number {
  const n = points.length
  const dp: number[][] = Array.from({ length: n }, () => new Array(3).fill(0))

  dp[0] = [...points[0]]

  for (let day = 1; day < n; day++) {
    for (let activity = 0; activity < 3; activity++) {
      let best = 0
      for (let prev = 0; prev < 3; prev++) {
        if (prev !== activity) best = Math.max(best, dp[day - 1][prev])
      }
      dp[day][activity] = points[day][activity] + best
    }
  }

  return Math.max(...dp[n - 1])
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int NinjaTraining(int[][] points) {
  int n = points.Length;
  var dp = new int[n, 3];
  for (int i = 0; i < 3; i++) dp[0, i] = points[0][i];

  for (int day = 1; day < n; day++) {
    for (int activity = 0; activity < 3; activity++) {
      int best = 0;
      for (int prev = 0; prev < 3; prev++) {
        if (prev != activity) best = Math.Max(best, dp[day - 1, prev]);
      }
      dp[day, activity] = points[day][activity] + best;
    }
  }
  return Math.Max(Math.Max(dp[n - 1, 0], dp[n - 1, 1]), dp[n - 1, 2]);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def ninja_training(points):
    n = len(points)
    dp = [[0] * 3 for _ in range(n)]
    dp[0] = points[0][:]

    for day in range(1, n):
        for activity in range(3):
            best = 0
            for prev in range(3):
                if prev != activity:
                    best = max(best, dp[day - 1][prev])
            dp[day][activity] = points[day][activity] + best

    return max(dp[n - 1])`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Carry only the last activity as state — three values cover every future choice.',
          tests: [
            { label: 'points = [[1,2,5],[3,1,1],[3,3,3]]', run: 'return ninjaTraining([[1,2,5],[3,1,1],[3,3,3]])', expected: 11 },
            { label: 'points = [[10,40,70],[20,50,80],[30,60,90]]', run: 'return ninjaTraining([[10,40,70],[20,50,80],[30,60,90]])', expected: 210 },
            { label: 'single day', run: 'return ninjaTraining([[5,10,15]])', expected: 15 },
          ],
        },
        {
          id: 165,
          title: 'Unique paths II',
          slug: 'unique-paths-ii',
          difficulty: 'Pro',
          summary:
            'A robot starts at the top-left of a grid and can only move right or down. Obstacles block cells, so return how many distinct paths reach the bottom-right corner.',
          examples: [
            { input: 'grid = [[0,0,0],[0,1,0],[0,0,0]]', output: '2' },
            { input: 'grid = [[0,1],[0,0]]', output: '1' },
          ],
          approach:
            'dp[r][c] counts the paths from the start to cell (r, c). A free cell is reached from above or from the left, so its count is the sum of those two neighbours, while an obstacle has zero paths. The start cell is 1 unless it is blocked. A single row of values can be updated in place because dp[c - 1] already holds the current row.',
          code: `function uniquePathsWithObstacles(grid) {
  const rows = grid.length
  const cols = grid[0].length
  if (grid[0][0] === 1) return 0

  const dp = new Array(cols).fill(0)
  dp[0] = 1

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        dp[c] = 0
      } else if (c > 0) {
        dp[c] += dp[c - 1]
      }
    }
  }

  return dp[cols - 1]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function uniquePathsWithObstacles(grid: number[][]): number {
  const rows = grid.length
  const cols = grid[0].length
  if (grid[0][0] === 1) return 0

  const dp: number[] = new Array(cols).fill(0)
  dp[0] = 1

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        dp[c] = 0
      } else if (c > 0) {
        dp[c] += dp[c - 1]
      }
    }
  }

  return dp[cols - 1]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int UniquePathsWithObstacles(int[][] grid) {
  int rows = grid.Length;
  int cols = grid[0].Length;
  if (grid[0][0] == 1) return 0;

  var dp = new int[cols];
  dp[0] = 1;

  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      if (grid[r][c] == 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  }
  return dp[cols - 1];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def unique_paths_with_obstacles(grid):
    rows = len(grid)
    cols = len(grid[0])
    if grid[0][0] == 1:
        return 0

    dp = [0] * cols
    dp[0] = 1

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                dp[c] = 0
            elif c > 0:
                dp[c] += dp[c - 1]
    return dp[cols - 1]`,
              runnable: false,
            },
          ],
          time: 'O(rows × cols)',
          space: 'O(cols)',
          takeaway: 'Paths to a cell sum the paths above and to its left — obstacles simply zero it out.',
          tests: [
            { label: 'grid = [[0,0,0],[0,1,0],[0,0,0]]', run: 'return uniquePathsWithObstacles([[0,0,0],[0,1,0],[0,0,0]])', expected: 2 },
            { label: 'grid = [[0,1],[0,0]]', run: 'return uniquePathsWithObstacles([[0,1],[0,0]])', expected: 1 },
            { label: 'single cell blocked', run: 'return uniquePathsWithObstacles([[1]])', expected: 0 },
          ],
        },
        {
          id: 152,
          title: 'Best time to buy and sell stock with transaction fees',
          slug: 'best-time-to-buy-and-sell-stock-with-cooldown-and-transaction-fees',
          difficulty: 'Core',
          summary:
            'You may buy and sell a stock many times, but every completed sale pays a fixed fee. Return the maximum profit possible from the given prices.',
          examples: [
            { input: 'prices = [1,3,2,8,4,9], fee = 2', output: '8' },
            { input: 'prices = [1,3,7,5,10,3], fee = 3', output: '6' },
          ],
          approach:
            'Track two states: cash is the best profit with no stock held, and hold is the best profit while holding one share. Each day you either sell the held share and pay the fee, or buy a share with the cash you have. The base case is cash = 0 and hold = -prices[0]. The answer is cash after the last day, since ending while holding a stock is never better.',
          code: `function maxProfitWithFee(prices, fee) {
  let cash = 0
  let hold = -prices[0]

  for (let i = 1; i < prices.length; i++) {
    const nextCash = Math.max(cash, hold + prices[i] - fee)
    hold = Math.max(hold, cash - prices[i])
    cash = nextCash
  }

  return cash
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maxProfitWithFee(prices: number[], fee: number): number {
  let cash = 0
  let hold = -prices[0]

  for (let i = 1; i < prices.length; i++) {
    const nextCash = Math.max(cash, hold + prices[i] - fee)
    hold = Math.max(hold, cash - prices[i])
    cash = nextCash
  }

  return cash
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MaxProfitWithFee(int[] prices, int fee) {
  int cash = 0;
  int hold = -prices[0];

  for (int i = 1; i < prices.Length; i++) {
    int nextCash = Math.Max(cash, hold + prices[i] - fee);
    hold = Math.Max(hold, cash - prices[i]);
    cash = nextCash;
  }
  return cash;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def max_profit_with_fee(prices, fee):
    cash = 0
    hold = -prices[0]

    for i in range(1, len(prices)):
        next_cash = max(cash, hold + prices[i] - fee)
        hold = max(hold, cash - prices[i])
        cash = next_cash

    return cash`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Two states — holding or not holding — capture every buy and sell decision.',
          tests: [
            { label: 'prices = [1,3,2,8,4,9], fee = 2', run: 'return maxProfitWithFee([1,3,2,8,4,9], 2)', expected: 8 },
            { label: 'prices = [1,3,7,5,10,3], fee = 3', run: 'return maxProfitWithFee([1,3,7,5,10,3], 3)', expected: 6 },
            { label: 'single price, fee = 2', run: 'return maxProfitWithFee([5], 2)', expected: 0 },
          ],
        },
        {
          id: 152,
          title: 'Best time to buy and sell stock IV',
          slug: 'best-time-to-buy-and-sell-stock-iv',
          difficulty: 'Pro',
          summary:
            'You may complete at most k transactions on a stock, where a transaction is one buy followed by one sell. Return the maximum profit possible.',
          examples: [
            { input: 'k = 2, prices = [3,2,6,5,0,3]', output: '7' },
            { input: 'k = 2, prices = [2,4,1]', output: '2' },
          ],
          approach:
            'Use buy[t] for the best balance while holding a stock on the t-th transaction and sell[t] for the best profit after completing it. For every price, either keep the current state or switch: buy by selling sell[t - 1] - price, and sell by adding the current price to buy[t]. All buy states start at -Infinity and all sell states at 0. The answer is sell[k] after scanning every day.',
          code: `function maxProfitIV(k, prices) {
  const n = prices.length
  if (n === 0) return 0

  const buy = new Array(k + 1).fill(-Infinity)
  const sell = new Array(k + 1).fill(0)

  for (const price of prices) {
    for (let t = 1; t <= k; t++) {
      buy[t] = Math.max(buy[t], sell[t - 1] - price)
      sell[t] = Math.max(sell[t], buy[t] + price)
    }
  }

  return sell[k]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function maxProfitIV(k: number, prices: number[]): number {
  const n = prices.length
  if (n === 0) return 0

  const buy: number[] = new Array(k + 1).fill(-Infinity)
  const sell: number[] = new Array(k + 1).fill(0)

  for (const price of prices) {
    for (let t = 1; t <= k; t++) {
      buy[t] = Math.max(buy[t], sell[t - 1] - price)
      sell[t] = Math.max(sell[t], buy[t] + price)
    }
  }

  return sell[k]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MaxProfitIV(int k, int[] prices) {
  var buy = new int[k + 1];
  var sell = new int[k + 1];
  for (int i = 1; i <= k; i++) buy[i] = int.MinValue;
  foreach (var price in prices) {
    for (int t = 1; t <= k; t++) {
      buy[t] = Math.Max(buy[t], sell[t - 1] - price);
      sell[t] = Math.Max(sell[t], buy[t] + price);
    }
  }
  return sell[k];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def max_profit_iv(k, prices):
    buy = [float('-inf')] * (k + 1)
    sell = [0] * (k + 1)
    for price in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - price)
            sell[t] = max(sell[t], buy[t] + price)
    return sell[k]`,
              runnable: false,
            },
          ],
          time: 'O(nk)',
          space: 'O(k)',
          takeaway: 'Give every transaction a buy and sell slot, then process prices left to right.',
          tests: [
            { label: 'k = 2, prices = [3,2,6,5,0,3]', run: 'return maxProfitIV(2, [3,2,6,5,0,3])', expected: 7 },
            { label: 'k = 2, prices = [2,4,1]', run: 'return maxProfitIV(2, [2,4,1])', expected: 2 },
            { label: 'k = 0, prices = [1,2,3]', run: 'return maxProfitIV(0, [1,2,3])', expected: 0 },
          ],
        },
      ],
    },
    {
      name: 'Knapsack DP',
      problems: [
        {
          id: 153,

            patternId: 'knapsack-dp',
          title: '0 and 1 Knapsack',
          slug: '0-and-1-knapsack',
          difficulty: 'Core',
          summary:
            'Each item has a weight and a value, and the bag holds a limited capacity. Return the maximum value you can carry when each item may be taken at most once.',
          examples: [
            { input: 'weights = [1,2,3], values = [6,10,12], capacity = 5', output: '22' },
            { input: 'weights = [1,3,4,5], values = [1,4,5,7], capacity = 7', output: '9' },
          ],
          approach:
            'dp[c] is the maximum value achievable with capacity c. For each item you either skip it or take it once, which means reading dp[c - weight] from before this item. Iterating capacities from high to low prevents the same item being reused. After all items dp[capacity] is optimal.',
          code: `function knapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0)

  for (let i = 0; i < weights.length; i++) {
    for (let c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i])
    }
  }

  return dp[capacity]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function knapsack(weights: number[], values: number[], capacity: number): number {
  const dp: number[] = new Array(capacity + 1).fill(0)

  for (let i = 0; i < weights.length; i++) {
    for (let c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i])
    }
  }

  return dp[capacity]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int Knapsack(int[] weights, int[] values, int capacity) {
  var dp = new int[capacity + 1];
  for (int i = 0; i < weights.Length; i++) {
    for (int c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.Max(dp[c], dp[c - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for i in range(len(weights)):
        for c in range(capacity, weights[i] - 1, -1):
            dp[c] = max(dp[c], dp[c - weights[i]] + values[i])

    return dp[capacity]`,
              runnable: false,
            },
          ],
          time: 'O(n × capacity)',
          space: 'O(capacity)',
          takeaway: 'Walk capacity backwards so each item is considered exactly once.',
          tests: [
            { label: 'weights = [1,2,3], values = [6,10,12], capacity = 5', run: 'return knapsack([1,2,3], [6,10,12], 5)', expected: 22 },
            { label: 'weights = [1,3,4,5], values = [1,4,5,7], capacity = 7', run: 'return knapsack([1,3,4,5], [1,4,5,7], 7)', expected: 9 },
            { label: 'zero capacity', run: 'return knapsack([1,2], [5,10], 0)', expected: 0 },
          ],
        },
        {
          id: 154,

            patternId: 'knapsack-dp',
          title: 'Partition a set into two subsets with minimum absolute sum difference',
          slug: 'partition-a-set-into-two-subsets-with-minimum-absolute-sum-difference',
          difficulty: 'Pro',
          summary:
            'Split the array into two subsets so the absolute difference of their sums is as small as possible. Return that minimum difference.',
          examples: [
            { input: 'nums = [1,6,11,5]', output: '1' },
            { input: 'nums = [3,9,7,3]', output: '2' },
          ],
          approach:
            'The difference is total - 2 * subsetSum, so the best split uses a subset sum as close to total / 2 as possible. Build a boolean subset-sum table up to half the total, adding each number once. Scan down from half to find the largest reachable sum. The answer is total minus twice that sum.',
          code: `function minSubsetDifference(nums) {
  const total = nums.reduce((sum, num) => sum + num, 0)
  const half = Math.floor(total / 2)
  const dp = new Array(half + 1).fill(false)
  dp[0] = true

  for (const num of nums) {
    for (let s = half; s >= num; s--) {
      if (dp[s - num]) dp[s] = true
    }
  }

  for (let s = half; s >= 0; s--) {
    if (dp[s]) return total - 2 * s
  }

  return total
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function minSubsetDifference(nums: number[]): number {
  const total: number = nums.reduce((sum, num) => sum + num, 0)
  const half: number = Math.floor(total / 2)
  const dp: boolean[] = new Array(half + 1).fill(false)
  dp[0] = true

  for (const num of nums) {
    for (let s = half; s >= num; s--) {
      if (dp[s - num]) dp[s] = true
    }
  }

  for (let s = half; s >= 0; s--) {
    if (dp[s]) return total - 2 * s
  }

  return total
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MinSubsetDifference(int[] nums) {
  int total = nums.Sum();
  int half = total / 2;
  var dp = new bool[half + 1];
  dp[0] = true;

  foreach (var num in nums) {
    for (int s = half; s >= num; s--) {
      if (dp[s - num]) dp[s] = true;
    }
  }

  for (int s = half; s >= 0; s--) {
    if (dp[s]) return total - 2 * s;
  }
  return total;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def min_subset_difference(nums):
    total = sum(nums)
    half = total // 2
    dp = [False] * (half + 1)
    dp[0] = True

    for num in nums:
        for s in range(half, num - 1, -1):
            if dp[s - num]:
                dp[s] = True

    for s in range(half, -1, -1):
        if dp[s]:
            return total - 2 * s
    return total`,
              runnable: false,
            },
          ],
          time: 'O(n × total)',
          space: 'O(total)',
          takeaway: 'A balanced split is just a subset sum as close to half the total as possible.',
          tests: [
            { label: 'nums = [1,6,11,5]', run: 'return minSubsetDifference([1,6,11,5])', expected: 1 },
            { label: 'nums = [3,9,7,3]', run: 'return minSubsetDifference([3,9,7,3])', expected: 2 },
            { label: 'single element [1]', run: 'return minSubsetDifference([1])', expected: 1 },
          ],
        },
        {
          id: 155,

            patternId: 'knapsack-dp',
          title: 'Target sum',
          slug: 'target-sum',
          difficulty: 'Core',
          summary:
            'Put a plus or minus sign in front of every number so the expression equals the target. Return how many different sign assignments do this.',
          examples: [
            { input: 'nums = [1,1,1,1,1], target = 3', output: '5' },
            { input: 'nums = [1], target = 1', output: '1' },
          ],
          approach:
            'Splitting the numbers into plus and minus groups turns the problem into counting subsets with sum (total + target) / 2. Build a counting knapsack where dp[s] is the number of ways to reach sum s. Each number is used once, so capacities are processed backwards. If the parity or range check fails there are no valid assignments.',
          code: `function findTargetSumWays(nums, target) {
  const total = nums.reduce((sum, num) => sum + num, 0)
  if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0

  const subset = (total + target) / 2
  const dp = new Array(subset + 1).fill(0)
  dp[0] = 1

  for (const num of nums) {
    for (let s = subset; s >= num; s--) {
      dp[s] += dp[s - num]
    }
  }

  return dp[subset]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findTargetSumWays(nums: number[], target: number): number {
  const total: number = nums.reduce((sum, num) => sum + num, 0)
  if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0

  const subset: number = (total + target) / 2
  const dp: number[] = new Array(subset + 1).fill(0)
  dp[0] = 1

  for (const num of nums) {
    for (let s = subset; s >= num; s--) {
      dp[s] += dp[s - num]
    }
  }

  return dp[subset]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindTargetSumWays(int[] nums, int target) {
  int total = nums.Sum();
  if (Math.Abs(target) > total || (total + target) % 2 != 0) return 0;

  int subset = (total + target) / 2;
  var dp = new int[subset + 1];
  dp[0] = 1;

  foreach (var num in nums) {
    for (int s = subset; s >= num; s--) {
      dp[s] += dp[s - num];
    }
  }
  return dp[subset];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_target_sum_ways(nums, target):
    total = sum(nums)
    if abs(target) > total or (total + target) % 2 != 0:
        return 0

    subset = (total + target) // 2
    dp = [0] * (subset + 1)
    dp[0] = 1

    for num in nums:
        for s in range(subset, num - 1, -1):
            dp[s] += dp[s - num]

    return dp[subset]`,
              runnable: false,
            },
          ],
          time: 'O(n × total)',
          space: 'O(total)',
          takeaway: 'Two sign groups are really one subset — count the subsets that hit the right sum.',
          tests: [
            { label: 'nums = [1,1,1,1,1], target = 3', run: 'return findTargetSumWays([1,1,1,1,1], 3)', expected: 5 },
            { label: 'nums = [1], target = 1', run: 'return findTargetSumWays([1], 1)', expected: 1 },
            { label: 'nums = [1], target = 2', run: 'return findTargetSumWays([1], 2)', expected: 0 },
          ],
        },
        {
          id: 164,

            patternId: 'knapsack-dp',
          title: 'Coin change II',
          slug: 'coin-change-ii',
          difficulty: 'Pro',
          summary:
            'Given coin denominations and an amount, count how many distinct combinations of coins add up to that amount. You have an unlimited supply of each coin.',
          examples: [
            { input: 'amount = 5, coins = [1,2,5]', output: '4' },
            { input: 'amount = 3, coins = [2]', output: '0' },
          ],
          approach:
            'dp[a] counts the combinations that make amount a. Coins are placed in the outer loop so that each combination is counted once regardless of order. For every coin, amounts are processed forwards so the same coin may be reused. dp[0] = 1 seeds the empty combination.',
          code: `function change(amount, coins) {
  const dp = new Array(amount + 1).fill(0)
  dp[0] = 1

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      dp[a] += dp[a - coin]
    }
  }

  return dp[amount]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function change(amount: number, coins: number[]): number {
  const dp: number[] = new Array(amount + 1).fill(0)
  dp[0] = 1

  for (const coin of coins) {
    for (let a = coin; a <= amount; a++) {
      dp[a] += dp[a - coin]
    }
  }

  return dp[amount]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int Change(int amount, int[] coins) {
  var dp = new int[amount + 1];
  dp[0] = 1;

  foreach (var coin in coins) {
    for (int a = coin; a <= amount; a++) {
      dp[a] += dp[a - coin];
    }
  }
  return dp[amount];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def change(amount, coins):
    dp = [0] * (amount + 1)
    dp[0] = 1

    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]

    return dp[amount]`,
              runnable: false,
            },
          ],
          time: 'O(amount × coins)',
          space: 'O(amount)',
          takeaway: 'Coins outside and amounts inside counts combinations, not permutations.',
          tests: [
            { label: 'amount = 5, coins = [1,2,5]', run: 'return change(5, [1,2,5])', expected: 4 },
            { label: 'amount = 3, coins = [2]', run: 'return change(3, [2])', expected: 0 },
            { label: 'amount = 0', run: 'return change(0, [1,2])', expected: 1 },
          ],
        },
      ],
    },
    {
      name: 'Sequence DP',
      problems: [
        {
          id: 157,

            patternId: 'sequence-dp',
          title: 'Longest common subsequence',
          slug: 'longest-common-subsequence',
          difficulty: 'Core',
          summary:
            'Given two strings, return the length of their longest common subsequence. Characters must keep their relative order but need not be contiguous.',
          examples: [
            { input: 'text1 = "abcde", text2 = "ace"', output: '3' },
            { input: 'text1 = "abc", text2 = "abc"', output: '3' },
          ],
          approach:
            'dp[i][j] is the LCS length of the first i characters of text1 and the first j characters of text2. When the two current characters match, extend the diagonal by one; otherwise take the better of skipping either character. Row zero and column zero are 0 because an empty string shares nothing. The bottom-right cell is the answer.',
          code: `function longestCommonSubsequence(text1, text2) {
  const n = text1.length
  const m = text2.length
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0))

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      }
    }
  }

  return dp[n][m]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function longestCommonSubsequence(text1: string, text2: string): number {
  const n = text1.length
  const m = text2.length
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0))

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      }
    }
  }

  return dp[n][m]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LongestCommonSubsequence(string text1, string text2) {
  int n = text1.Length;
  int m = text2.Length;
  int[,] dp = new int[n + 1, m + 1];

  for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
      if (text1[i - 1] == text2[j - 1]) {
        dp[i, j] = dp[i - 1, j - 1] + 1;
      } else {
        dp[i, j] = Math.Max(dp[i - 1, j], dp[i, j - 1]);
      }
    }
  }

  return dp[n, m];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def longestCommonSubsequence(text1, text2):
    n = len(text1)
    m = len(text2)
    dp = [[0] * (m + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[n][m]`,
              runnable: false,
            },
          ],
          time: 'O(nm)',
          space: 'O(nm)',
          takeaway: 'A match extends the diagonal; a mismatch carries forward the better of deleting one character.',
          tests: [
            { label: 'text1 = "abcde", text2 = "ace"', run: 'return longestCommonSubsequence("abcde", "ace")', expected: 3 },
            { label: 'text1 = "abc", text2 = "abc"', run: 'return longestCommonSubsequence("abc", "abc")', expected: 3 },
            { label: 'no common chars', run: 'return longestCommonSubsequence("abc", "def")', expected: 0 },
          ],
        },
        {
          id: 159,

            patternId: 'sequence-dp',
          title: 'Longest palindromic subsequence',
          slug: 'longest-palindromic-subsequence',
          difficulty: 'Pro',
          summary:
            'Return the length of the longest subsequence of a string that reads the same forwards and backwards.',
          examples: [
            { input: 's = "bbbab"', output: '4' },
            { input: 's = "cbbd"', output: '2' },
          ],
          approach:
            'A palindromic subsequence of s is exactly a common subsequence of s and its reverse. Compute the LCS of s and its reverse with a standard 2D table. Matching characters extend the diagonal; otherwise take the better of skipping a character on either side. The bottom-right cell is the longest palindromic subsequence.',
          code: `function longestPalindromeSubseq(s) {
  const reversed = s.split('').reverse().join('')
  const n = s.length
  const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0))

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (s[i - 1] === reversed[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      }
    }
  }

  return dp[n][n]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function longestPalindromeSubseq(s: string): number {
  const reversed: string = s.split('').reverse().join('')
  const n: number = s.length
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0))

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (s[i - 1] === reversed[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      }
    }
  }

  return dp[n][n]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LongestPalindromeSubseq(string s) {
  string reversed = new string(s.Reverse().ToArray());
  int n = s.Length;
  int[,] dp = new int[n + 1, n + 1];

  for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n; j++) {
      if (s[i - 1] == reversed[j - 1]) {
        dp[i, j] = dp[i - 1, j - 1] + 1;
      } else {
        dp[i, j] = Math.Max(dp[i - 1, j], dp[i, j - 1]);
      }
    }
  }

  return dp[n, n];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def longestPalindromeSubseq(s):
    reversed_s = s[::-1]
    n = len(s)
    dp = [[0] * (n + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if s[i - 1] == reversed_s[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[n][n]`,
              runnable: false,
            },
          ],
          time: 'O(n²)',
          space: 'O(n²)',
          takeaway: 'A palindrome is a common subsequence of s and its reverse.',
          tests: [
            { label: 's = "bbbab"', run: 'return longestPalindromeSubseq("bbbab")', expected: 4 },
            { label: 's = "cbbd"', run: 'return longestPalindromeSubseq("cbbd")', expected: 2 },
            { label: 'single character', run: 'return longestPalindromeSubseq("a")', expected: 1 },
            { label: 'empty string', run: 'return longestPalindromeSubseq("")', expected: 0 },
          ],
        },
        {
          id: 161,

            patternId: 'sequence-dp',
          title: 'Longest Increasing Subsequence',
          slug: 'longest-increasing-subsequence',
          difficulty: 'Core',
          summary:
            'Return the length of the longest strictly increasing subsequence of an array. The elements keep their original order.',
          examples: [
            { input: 'nums = [10,9,2,5,3,7,101,18]', output: '4' },
            { input: 'nums = [0,1,0,3,2,3]', output: '4' },
          ],
          approach:
            'Patience sorting keeps an array tails where tails[i] is the smallest possible tail of an increasing subsequence of length i + 1. For each number, binary-search the first tail that is greater than or equal to it and replace that tail, or append if none exists. The length of tails is the LIS length.',
          code: `function lengthOfLIS(nums) {
  const tails = []

  for (const num of nums) {
    let left = 0
    let right = tails.length

    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      if (tails[mid] < num) left = mid + 1
      else right = mid
    }

    if (left === tails.length) tails.push(num)
    else tails[left] = num
  }

  return tails.length
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function lengthOfLIS(nums: number[]): number {
  const tails: number[] = []

  for (const num of nums) {
    let left = 0
    let right = tails.length

    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      if (tails[mid] < num) left = mid + 1
      else right = mid
    }

    if (left === tails.length) tails.push(num)
    else tails[left] = num
  }

  return tails.length
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int LengthOfLIS(int[] nums) {
  var tails = new List<int>();

  foreach (int num in nums) {
    int left = 0;
    int right = tails.Count;

    while (left < right) {
      int mid = (left + right) / 2;
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }

    if (left == tails.Count) tails.Add(num);
    else tails[left] = num;
  }

  return tails.Count;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `import bisect

def length_of_lis(nums):
    tails = []

    for num in nums:
        left = 0
        right = len(tails)

        while left < right:
            mid = (left + right) // 2
            if tails[mid] < num:
                left = mid + 1
            else:
                right = mid

        if left == len(tails):
            tails.append(num)
        else:
            tails[left] = num

    return len(tails)`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(n)',
          takeaway: 'Keep the smallest possible tail for each length — a smaller tail is always easier to extend.',
          tests: [
            { label: 'nums = [10,9,2,5,3,7,101,18]', run: 'return lengthOfLIS([10,9,2,5,3,7,101,18])', expected: 4 },
            { label: 'nums = [0,1,0,3,2,3]', run: 'return lengthOfLIS([0,1,0,3,2,3])', expected: 4 },
            { label: 'all equal [7,7,7]', run: 'return lengthOfLIS([7,7,7])', expected: 1 },
            { label: 'empty array', run: 'return lengthOfLIS([])', expected: 0 },
          ],
        },
        {
          id: 161,

            patternId: 'sequence-dp',
          title: 'Number of Longest Increasing Subsequences',
          slug: 'number-of-longest-increasing-subsequences',
          difficulty: 'Core',
          summary:
            'Return the number of longest strictly increasing subsequences.',
          examples: [
            { input: 'nums = [1,3,5,4,7]', output: '2' },
            { input: 'nums = [2,2,2,2,2]', output: '5' },
          ],
          approach:
            'Track length[i], the LIS ending at i, and count[i], how many such sequences exist. For every earlier j with nums[j] < nums[i], a longer chain resets the count to count[j], while an equal-length chain adds count[j]. Every index starts with length 1 and count 1. Sum the counts of all indices whose length equals the global maximum.',
          code: `function findNumberOfLIS(nums) {
  const n = nums.length
  const length = new Array(n).fill(1)
  const count = new Array(n).fill(1)
  let best = 1

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        if (length[j] + 1 > length[i]) {
          length[i] = length[j] + 1
          count[i] = count[j]
        } else if (length[j] + 1 === length[i]) {
          count[i] += count[j]
        }
      }
    }

    best = Math.max(best, length[i])
  }

  let total = 0
  for (let i = 0; i < n; i++) {
    if (length[i] === best) total += count[i]
  }

  return total
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findNumberOfLIS(nums: number[]): number {
  const n: number = nums.length
  const length: number[] = new Array(n).fill(1)
  const count: number[] = new Array(n).fill(1)
  let best: number = 1

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        if (length[j] + 1 > length[i]) {
          length[i] = length[j] + 1
          count[i] = count[j]
        } else if (length[j] + 1 === length[i]) {
          count[i] += count[j]
        }
      }
    }

    best = Math.max(best, length[i])
  }

  let total: number = 0
  for (let i = 0; i < n; i++) {
    if (length[i] === best) total += count[i]
  }

  return total
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindNumberOfLIS(int[] nums) {
  int n = nums.Length;
  var length = new int[n];
  var count = new int[n];
  Array.Fill(length, 1);
  Array.Fill(count, 1);
  int best = 1;

  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        if (length[j] + 1 > length[i]) {
          length[i] = length[j] + 1;
          count[i] = count[j];
        } else if (length[j] + 1 == length[i]) {
          count[i] += count[j];
        }
      }
    }

    best = Math.Max(best, length[i]);
  }

  int total = 0;
  for (int i = 0; i < n; i++) {
    if (length[i] == best) total += count[i];
  }

  return total;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def findNumberOfLIS(nums):
    n = len(nums)
    length = [1] * n
    count = [1] * n
    best = 1

    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i] = length[j] + 1
                    count[i] = count[j]
                elif length[j] + 1 == length[i]:
                    count[i] += count[j]

        best = max(best, length[i])

    total = 0
    for i in range(n):
        if length[i] == best:
            total += count[i]

    return total`,
              runnable: false,
            },
          ],
          time: 'O(n²)',
          space: 'O(n)',
          takeaway: 'Carry a count beside every length, and merge counts whenever two chains tie.',
          tests: [
            { label: 'nums = [1,3,5,4,7]', run: 'return findNumberOfLIS([1,3,5,4,7])', expected: 2 },
            { label: 'nums = [2,2,2,2,2]', run: 'return findNumberOfLIS([2,2,2,2,2])', expected: 5 },
            { label: 'single element [1]', run: 'return findNumberOfLIS([1])', expected: 1 },
          ],
        },
      ],
    },
  ],
}

export default dp