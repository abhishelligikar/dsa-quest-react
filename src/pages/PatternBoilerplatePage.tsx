/**
 * Pattern Boilerplate — copy-ready code templates for each DSA pattern type.
 * Each template shows skeleton code in TypeScript, C#, and Python with
 * clear comments on what to fill in.
 */
import { useState } from 'react'

interface BoilerplateTemplate {
  id: string
  name: string
  module: string
  emoji: string
  description: string
  whenToUse: string
  complexity: { time: string; space: string }
  code: {
    javascript: string
    typescript: string
    csharp: string
    python: string
  }
}

const BOILERPLATES: BoilerplateTemplate[] = [
  {
    id: 'linear-scan',
    name: 'Linear Scan',
    module: 'Arrays',
    emoji: '🧮',
    description: 'Visit each element once to search, count, or compute.',
    whenToUse: 'No structure to exploit — just look at every element.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      javascript: `function linearScan(nums) {
  let result = 0

  for (let i = 0; i < nums.length; i++) {
    // Check nums[i] and update result
    if (/* condition */) {
      result = nums[i]
    }
  }

  return result
}`,
      typescript: `function linearScan(nums: number[]): number {
  let result: number = 0

  for (let i = 0; i < nums.length; i++) {
    // Check nums[i] and update result
    if (/* condition */) {
      result = nums[i]
    }
  }

  return result
}`,
      csharp: `public int LinearScan(int[] nums) {
  int result = 0;

  for (int i = 0; i < nums.Length; i++) {
    // Check nums[i] and update result
    if (/* condition */) {
      result = nums[i];
    }
  }

  return result;
}`,
      python: `def linear_scan(nums):
  result = 0

  for i in range(len(nums)):
    # Check nums[i] and update result
    if /* condition */:
      result = nums[i]

  return result
`,
    },
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    module: 'Arrays',
    emoji: '🎯',
    description: 'Two indices moving through an array, often from opposite ends.',
    whenToUse: 'Sorted array, or when you need to compare elements from both ends.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      javascript: `function twoPointers(nums) {
  let left = 0
  let right = nums.length - 1

  while (left < right) {
    const sum = nums[left] + nums[right]

    if (sum === target) {
      return [left, right]
    } else if (sum < target) {
      left++
    } else {
      right--
    }
  }

  return [-1, -1]
}`,
      typescript: `function twoPointers(nums: number[], target: number): number[] {
  let left = 0
  let right = nums.length - 1

  while (left < right) {
    const sum = nums[left] + nums[right]

    if (sum === target) {
      return [left, right]
    } else if (sum < target) {
      left++
    } else {
      right--
    }
  }

  return [-1, -1]
}`,
      csharp: `public int[] TwoPointers(int[] nums, int target) {
  int left = 0;
  int right = nums.Length - 1;

  while (left < right) {
    int sum = nums[left] + nums[right];

    if (sum === target) {
      return new int[] { left, right };
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return new int[] { -1, -1 };
}`,
      python: `def two_pointers(nums, target):
  left = 0
  right = len(nums) - 1

  while left < right:
    total = nums[left] + nums[right]

    if total == target:
      return [left, right]
    elif total < target:
      left += 1
    else:
      right -= 1

  return [-1, -1]
`,
    },
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    module: 'Strings',
    emoji: '🪟',
    description: 'Grow and shrink a contiguous window.',
    whenToUse: 'Substring/subarray with a condition (no duplicates, sum ≥ target, etc.).',
    complexity: { time: 'O(n)', space: 'O(k)' },
    code: {
      javascript: `function slidingWindow(s) {
  let left = 0
  let best = 0
  const map = new Map()

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]

    // Add s[right] to window
    map.set(ch, (map.get(ch) || 0) + 1)

    // Shrink window while condition broken
    while (/* window invalid */) {
      map.set(s[left], map.get(s[left]) - 1)
      left++
    }

    // Window is valid — update answer
    best = Math.max(best, right - left + 1)
  }

  return best
}`,
      typescript: `function slidingWindow(s: string): number {
  let left = 0
  let best = 0
  const map: Map<string, number> = new Map()

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]

    // Add s[right] to window
    map.set(ch, (map.get(ch) || 0) + 1)

    // Shrink window while condition broken
    while (/* window invalid */) {
      map.set(s[left], map.get(s[left])! - 1)
      left++
    }

    // Window is valid — update answer
    best = Math.max(best, right - left + 1)
  }

  return best
}`,
      csharp: `public int SlidingWindow(string s) {
  int left = 0;
  int best = 0;
  var map = new Dictionary<char, int>();

  for (int right = 0; right < s.Length; right++) {
    char ch = s[right];

    // Add s[right] to window
    if (map.ContainsKey(ch)) {
      map[ch]++;
    } else {
      map[ch] = 1;
    }

    // Shrink window while condition broken
    while (/* window invalid */) {
      map[s[left]]--;
      left++;
    }

    // Window is valid — update answer
    best = Math.Max(best, right - left + 1);
  }

  return best;
}`,
      python: `def sliding_window(s):
  left = 0
  best = 0
  map = {}

  for right in range(len(s)):
    ch = s[right]

    # Add s[right] to window
    map[ch] = map.get(ch, 0) + 1

    # Shrink window while condition broken
    while /* window invalid */:
      map[s[left]] -= 1
      left += 1

    # Window is valid — update answer
    best = max(best, right - left + 1)

  return best
`,
    },
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    module: 'Binary Search',
    emoji: '🔍',
    description: 'Halve a sorted search space each step.',
    whenToUse: 'Sorted array, or searching on a monotonic answer.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    code: {
      javascript: `function binarySearch(nums, target) {
  let low = 0
  let high = nums.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] === target) {
      return mid
    } else if (nums[mid] < target) {
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return -1
}`,
      typescript: `function binarySearch(nums: number[], target: number): number {
  let low = 0
  let high = nums.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] === target) {
      return mid
    } else if (nums[mid] < target) {
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return -1
}`,
      csharp: `public int BinarySearch(int[] nums, int target) {
  int low = 0;
  int high = nums.Length - 1;

  while (low <= high) {
    int mid = (low + high) / 2;

    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}`,
      python: `def binary_search(nums, target):
  low = 0
  high = len(nums) - 1

  while low <= high:
    mid = (low + high) // 2

    if nums[mid] == target:
      return mid
    elif nums[mid] < target:
      low = mid + 1
    else:
      high = mid - 1

  return -1
`,
    },
  },
  {
    id: 'recursion-backtracking',
    name: 'Recursion & Backtracking',
    module: 'Recursion-Backtracking',
    emoji: '🪆',
    description: 'Build one choice at a time, undo, try next.',
    whenToUse: 'Generate all combinations, permutations, subsets, paths.',
    complexity: { time: 'O(2^n)', space: 'O(n)' },
    code: {
      javascript: `function backtrack(nums) {
  const result = []

  function dfs(index, current) {
    // Base case
    if (index === nums.length) {
      result.push([...current])
      return
    }

    // Choice 1: exclude current element
    dfs(index + 1, current)

    // Choice 2: include current element
    current.push(nums[index])
    dfs(index + 1, current)
    current.pop() // UNDO
  }

  dfs(0, [])
  return result
}`,
      typescript: `function backtrack(nums: number[]): number[][] {
  const result: number[][] = []

  function dfs(index: number, current: number[]): void {
    // Base case
    if (index === nums.length) {
      result.push([...current])
      return
    }

    // Choice 1: exclude current element
    dfs(index + 1, current)

    // Choice 2: include current element
    current.push(nums[index])
    dfs(index + 1, current)
    current.pop() // UNDO
  }

  dfs(0, [])
  return result
}`,
      csharp: `public IList<IList<int>> Backtrack(int[] nums) {
  var result = new List<IList<int>>();
  var current = new List<int>();

  void Dfs(int index) {
    // Base case
    if (index == nums.Length) {
      result.Add(new List<int>(current));
      return;
    }

    // Choice 1: exclude current element
    Dfs(index + 1, current);

    // Choice 2: include current element
    current.Add(nums[index]);
    Dfs(index + 1, current);
    current.RemoveAt(current.Count - 1); // UNDO
  }

  Dfs(0, current);
  return result;
}`,
      python: `def backtrack(nums):
  result = []

  def dfs(index, current):
    # Base case
    if index == len(nums):
      result.append(current[:])
      return

    # Choice 1: exclude current element
    dfs(index + 1, current)

    # Choice 2: include current element
    current.append(nums[index])
    dfs(index + 1, current)
    current.pop()  # UNDO

  dfs(0, [])
  return result
`,
    },
  },
  {
    id: 'bst',
    name: 'Binary Search Tree',
    module: 'BST',
    emoji: '🔎',
    description: 'Left < root < right ordering.',
    whenToUse: 'Search, insert, delete in O(h) time.',
    complexity: { time: 'O(h)', space: 'O(h)' },
    code: {
      javascript: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function insertIntoBST(root, val) {
  if (!root) return new TreeNode(val)

  if (val < root.val) {
    root.left = insertIntoBST(root.left, val)
  } else {
    root.right = insertIntoBST(root.right, val)
  }

  return root
}`,
      typescript: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
  if (!root) return new TreeNode(val)

  if (val < root.val) {
    root.left = insertIntoBST(root.left, val)
  } else {
    root.right = insertIntoBST(root.right, val)
  }

  return root
}`,
      csharp: `public class TreeNode {
  public int val;
  public TreeNode left;
  public TreeNode right;
  public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

public TreeNode InsertIntoBST(TreeNode root, int val) {
  if (root == null) return new TreeNode(val);

  if (val < root.val) {
    root.left = InsertIntoBST(root.left, val);
  } else {
    root.right = InsertIntoBST(root.right, val);
  }

  return root;
}`,
      python: `class TreeNode:
  def __init__(self, val=0, left=None, right=None):
    self.val = val
    self.left = left
    self.right = right

def insert_into_bst(root, val):
  if not root:
    return TreeNode(val)

  if val < root.val:
    root.left = insert_into_bst(root.left, val)
  else:
    root.right = insert_into_bst(root.right, val)

  return root
`,
    },
  },
  {
    id: 'graphs',
    name: 'Graph BFS / DFS',
    module: 'Graphs',
    emoji: '🕸️',
    description: 'Traverse nodes and edges.',
    whenToUse: 'Grid problems, social networks, shortest paths.',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    code: {
      javascript: `function bfs(graph, start) {
  const visited = new Set()
  const queue = [start]
  visited.add(start)

  while (queue.length > 0) {
    const node = queue.shift()

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
      }
    }
  }

  return visited
}`,
      typescript: `function bfs(graph: Record<string, string[]>, start: string): Set<string> {
  const visited = new Set<string>()
  const queue: string[] = [start]
  visited.add(start)

  while (queue.length > 0) {
    const node = queue.shift()!

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
      }
    }
  }

  return visited
}`,
      csharp: `public HashSet<string> Bfs(Dictionary<string, List<string>> graph, string start) {
  var visited = new HashSet<string>();
  var queue = new Queue<string>();
  queue.Enqueue(start);
  visited.Add(start);

  while (queue.Count > 0) {
    var node = queue.Dequeue();

    foreach (var neighbor in graph[node]) {
      if (!visited.Contains(neighbor)) {
        visited.Add(neighbor);
        queue.Enqueue(neighbor);
      }
    }
  }

  return visited;
}`,
      python: `def bfs(graph, start):
  visited = set()
  queue = [start]
  visited.add(start)

  while queue:
    node = queue.pop(0)

    for neighbor in graph[node]:
      if neighbor not in visited:
        visited.add(neighbor)
        queue.append(neighbor)

  return visited
`,
    },
  },
  {
    id: 'dp',
    name: 'Dynamic Programming',
    module: 'DP',
    emoji: '🧩',
    description: 'Cache subproblem answers to avoid recomputation.',
    whenToUse: 'Overlapping subproblems, optimal substructure.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      javascript: `function dp(nums) {
  const n = nums.length
  const dp = new Array(n).fill(0)
  dp[0] = nums[0] // base case

  for (let i = 1; i < n; i++) {
    // dp[i] = best choice using dp[0...i-1]
    dp[i] = Math.max(dp[i - 1], nums[i] + (i >= 2 ? dp[i - 2] : 0))
  }

  return dp[n - 1]
}`,
      typescript: `function dp(nums: number[]): number {
  const n = nums.length
  const dp: number[] = new Array(n).fill(0)
  dp[0] = nums[0] // base case

  for (let i = 1; i < n; i++) {
    // dp[i] = best choice using dp[0...i-1]
    dp[i] = Math.max(dp[i - 1], nums[i] + (i >= 2 ? dp[i - 2] : 0))
  }

  return dp[n - 1]
}`,
      csharp: `public int Dp(int[] nums) {
  int n = nums.Length;
  var dp = new int[n];
  dp[0] = nums[0]; // base case

  for (int i = 1; i < n; i++) {
    // dp[i] = best choice using dp[0...i-1]
    dp[i] = Math.Max(dp[i - 1], nums[i] + (i >= 2 ? dp[i - 2] : 0));
  }

  return dp[n - 1];
}`,
      python: `def dp(nums):
  n = len(nums)
  dp = [0] * n
  dp[0] = nums[0]  # base case

  for i in range(1, n):
    # dp[i] = best choice using dp[0...i-1]
    dp[i] = max(dp[i - 1], nums[i] + (dp[i - 2] if i >= 2 else 0))

  return dp[n - 1]
`,
    },
  },
  {
    id: 'linked-list',
    name: 'Linked List',
    module: 'Linked List',
    emoji: '🔗',
    description: 'Pointer surgery — fast/slow pointers, reversals.',
    whenToUse: 'Find middle, detect cycles, reverse, merge.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      javascript: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function middleNode(head) {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
  }

  return slow
}`,
      typescript: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function middleNode(head: ListNode | null): ListNode | null {
  let slow: ListNode | null = head
  let fast: ListNode | null = head

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next
  }

  return slow
}`,
      csharp: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode MiddleNode(ListNode head) {
  ListNode slow = head;
  ListNode fast = head;

  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}`,
      python: `class ListNode:
  def __init__(self, val=0, next=None):
    self.val = val
    self.next = next

def middle_node(head):
  slow = head
  fast = head

  while fast and fast.next:
    slow = slow.next
    fast = fast.next.next

  return slow
`,
    },
  },
  {
    id: 'stack-queue',
    name: 'Stack & Queue',
    module: 'Stack & Queue',
    emoji: '📚',
    description: 'LIFO / FIFO structures.',
    whenToUse: 'Next greater element, BFS queues, undo/redo, parentheses matching.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      javascript: `function nextGreaterElement(nums) {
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
      typescript: `function nextGreaterElement(nums: number[]): number[] {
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
      csharp: `public int[] NextGreaterElement(int[] nums) {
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
      python: `def next_greater_element(nums):
  result = [-1] * len(nums)
  stack = []

  for i in range(len(nums)):
    while stack and nums[stack[-1]] < nums[i]:
      result[stack.pop()] = nums[i]
    stack.append(i)

  return result
`,
    },
  },
  {
    id: 'heaps',
    name: 'Heaps / Priority Queues',
    module: 'Heaps',
    emoji: '⛰️',
    description: 'Binary heap where root is always min or max.',
    whenToUse: 'Top-K elements, streaming median, merge K sorted lists.',
    complexity: { time: 'O(log n)', space: 'O(n)' },
    code: {
      javascript: `class MaxHeap {
  constructor() {
    this.heap = []
  }

  push(val) {
    this.heap.push(val)
    this.bubbleUp(this.heap.length - 1)
  }

  pop() {
    const max = this.heap[0]
    this.heap[0] = this.heap[this.heap.length - 1]
    this.heap.pop()
    this.bubbleDown(0)
    return max
  }

  bubbleUp(idx) {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2)
      if (this.heap[parent] >= this.heap[idx]) break
      ;[this.heap[parent], this.heap[idx]] = [this.heap[idx], this.heap[parent]]
      idx = parent
    }
  }

  bubbleDown(idx) {
    while (true) {
      let left = 2 * idx + 1
      let right = 2 * idx + 2
      let largest = idx

      if (left < this.heap.length && this.heap[left] > this.heap[largest]) largest = left
      if (right < this.heap.length && this.heap[right] > this.heap[largest]) largest = right
      if (largest === idx) break

      ;[this.heap[idx], this.heap[largest]] = [this.heap[largest], this.heap[idx]]
      idx = largest
    }
  }
}`,
      typescript: `class MaxHeap {
  private heap: number[] = []

  push(val: number): void {
    this.heap.push(val)
    this.bubbleUp(this.heap.length - 1)
  }

  pop(): number {
    const max: number = this.heap[0]
    this.heap[0] = this.heap[this.heap.length - 1]
    this.heap.pop()
    this.bubbleDown(0)
    return max
  }

  private bubbleUp(idx: number): void {
    while (idx > 0) {
      const parent: number = Math.floor((idx - 1) / 2)
      if (this.heap[parent] >= this.heap[idx]) break
      ;[this.heap[parent], this.heap[idx]] = [this.heap[idx], this.heap[parent]]
      idx = parent
    }
  }

  private bubbleDown(idx: number): void {
    while (true) {
      let left: number = 2 * idx + 1
      let right: number = 2 * idx + 2
      let largest: number = idx

      if (left < this.heap.length && this.heap[left] > this.heap[largest]) largest = left
      if (right < this.heap.length && this.heap[right] > this.heap[largest]) largest = right
      if (largest === idx) break

      ;[this.heap[idx], this.heap[largest]] = [this.heap[largest], this.heap[idx]]
      idx = largest
    }
  }
}`,
      csharp: `public class MaxHeap {
  private List<int> heap = new List<int>();

  public void Push(int val) {
    heap.Add(val);
    BubbleUp(heap.Count - 1);
  }

  public int Pop() {
    int max = heap[0];
    heap[0] = heap[heap.Count - 1];
    heap.RemoveAt(heap.Count - 1);
    BubbleDown(0);
    return max;
  }

  private void BubbleUp(int idx) {
    while (idx > 0) {
      int parent = (idx - 1) / 2;
      if (heap[parent] >= heap[idx]) break;
      (heap[parent], heap[idx]) = (heap[idx], heap[parent]);
      idx = parent;
    }
  }

  private void BubbleDown(int idx) {
    while (true) {
      int left = 2 * idx + 1;
      int right = 2 * idx + 2;
      int largest = idx;

      if (left < heap.Count && heap[left] > heap[largest]) largest = left;
      if (right < heap.Count && heap[right] > heap[largest]) largest = right;
      if (largest === idx) break;

      (heap[idx], heap[largest]) = (heap[largest], heap[idx]);
      idx = largest;
    }
  }
}`,
      python: `class MaxHeap:
  def __init__(self):
    self.heap = []

  def push(self, val):
    self.heap.append(val)
    self._bubble_up(len(self.heap) - 1)

  def pop(self):
    max_val = self.heap[0]
    self.heap[0] = self.heap[-1]
    self.heap.pop()
    self._bubble_down(0)
    return max_val

  def _bubble_up(self, idx):
    while idx > 0:
      parent = (idx - 1) // 2
      if self.heap[parent] >= self.heap[idx]:
        break
      self.heap[parent], self.heap[idx] = self.heap[idx], self.heap[parent]
      idx = parent

  def _bubble_down(self, idx):
    while True:
      left = 2 * idx + 1
      right = 2 * idx + 2
      largest = idx

      if left < len(self.heap) and self.heap[left] > self.heap[largest]:
        largest = left
      if right < len(self.heap) and self.heap[right] > self.heap[largest]:
        largest = right
      if largest == idx:
        break
      self.heap[idx], self.heap[largest] = self.heap[largest], self.heap[idx]
      idx = largest
`,
    },
  },
  {
    id: 'tries',
    name: 'Trie',
    module: 'Tries',
    emoji: '🌳',
    description: 'Prefix tree for fast string lookups.',
    whenToUse: 'Autocomplete, prefix search, dictionary.',
    complexity: { time: 'O(L)', space: 'O(total chars)' },
    code: {
      javascript: `class TrieNode {
  constructor() {
    this.children = new Map()
    this.isWord = false
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode()
  }

  insert(word) {
    let node = this.root
    for (const ch of word) {
      if (!node.children.has(ch)) {
        node.children.set(ch, new TrieNode())
      }
      node = node.children.get(ch)
    }
    node.isWord = true
  }

  search(word) {
    let node = this.root
    for (const ch of word) {
      if (!node.children.has(ch)) return false
      node = node.children.get(ch)
    }
    return node.isWord
  }
}`,
      typescript: `class TrieNode {
  children: Map<string, TrieNode> = new Map()
  isWord: boolean = false
}

class Trie {
  root: TrieNode = new TrieNode()

  insert(word: string): void {
    let node: TrieNode = this.root
    for (const ch of word) {
      if (!node.children.has(ch)) {
        node.children.set(ch, new TrieNode())
      }
      node = node.children.get(ch)!
    }
    node.isWord = true
  }

  search(word: string): boolean {
    let node: TrieNode = this.root
    for (const ch of word) {
      if (!node.children.has(ch)) return false
      node = node.children.get(ch)!
    }
    return node.isWord
  }
}`,
      csharp: `public class TrieNode {
  public Dictionary<char, TrieNode> Children = new();
  public bool IsWord = false;
}

public class Trie {
  private readonly TrieNode Root = new();

  public void Insert(string word) {
    var node = Root;
    foreach (char ch in word) {
      if (!node.Children.ContainsKey(ch)) {
        node.Children[ch] = new TrieNode();
      }
      node = node.Children[ch];
    }
    node.IsWord = true;
  }

  public bool Search(string word) {
    var node = Root;
    foreach (char ch in word) {
      if (!node.Children.ContainsKey(ch)) return false;
      node = node.Children[ch];
    }
    return node.IsWord;
  }
}`,
      python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_word = True

    def search(self, word: str) -> bool:
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return node.is_word
`,
    },
  },
  {
    id: 'strings',
    name: 'String Matching',
    module: 'Strings',
    emoji: '🔤',
    description: 'Rabin-Karp, Z-array, KMP.',
    whenToUse: 'Find pattern in text.',
    complexity: { time: 'O(n + m)', space: 'O(1)' },
    code: {
      javascript: `function rabinKarp(text, pattern) {
  if (!pattern || pattern.length > text.length) return []

  const base = 256
  const mod = 101
  const m = pattern.length
  const n = text.length

  let patternHash = 0
  let textHash = 0
  let h = 1
  for (let i = 0; i < m - 1; i++) h = (h * base) % mod

  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % mod
    textHash = (textHash * base + text.charCodeAt(i)) % mod
  }

  const result = []
  for (let i = 0; i <= n - m; i++) {
    if (patternHash === textHash && text.slice(i, i + m) === pattern) {
      result.push(i)
    }
    if (i < n - m) {
      textHash = (textHash - text.charCodeAt(i) * h) * base + text.charCodeAt(i + m)
      textHash = ((textHash % mod) + mod) % mod
    }
  }

  return result
}`,
      typescript: `function rabinKarp(text: string, pattern: string): number[] {
  if (!pattern || pattern.length > text.length) return []

  const base = 256
  const mod = 101
  const m = pattern.length
  const n = text.length

  let patternHash = 0
  let textHash = 0
  let h = 1
  for (let i = 0; i < m - 1; i++) h = (h * base) % mod

  for (let i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern.charCodeAt(i)) % mod
    textHash = (textHash * base + text.charCodeAt(i)) % mod
  }

  const result: number[] = []
  for (let i = 0; i <= n - m; i++) {
    if (patternHash === textHash && text.slice(i, i + m) === pattern) {
      result.push(i)
    }
    if (i < n - m) {
      textHash = (textHash - text.charCodeAt(i) * h) * base + text.charCodeAt(i + m)
      textHash = ((textHash % mod) + mod) % mod
    }
  }

  return result
}`,
      csharp: `public IList<int> RabinKarp(string text, string pattern) {
  if (string.IsNullOrEmpty(pattern) || pattern.Length > text.Length)
    return new List<int>();

  const int base = 256;
  const int mod = 101;
  int m = pattern.Length;
  int n = text.Length;
  long h = 1;
  for (int i = 0; i < m - 1; i++) h = (h * base) % mod;

  long patternHash = 0;
  long textHash = 0;
  for (int i = 0; i < m; i++) {
    patternHash = (patternHash * base + pattern[i]) % mod;
    textHash = (textHash * base + text[i]) % mod;
  }

  var result = new List<int>();
  for (int i = 0; i <= n - m; i++) {
    if (patternHash == textHash && text.Substring(i, m) == pattern) {
      result.Add(i);
    }
    if (i < n - m) {
      textHash = (textHash - text[i] * h) * base + text[i + m];
      textHash = ((textHash % mod) + mod) % mod;
    }
  }

  return result;
}`,
      python: `def rabin_karp(text, pattern):
  if not pattern or len(pattern) > len(text):
    return []

  base = 256
  mod = 101
  m = len(pattern)
  n = len(text)
  h = 1
  for i in range(m - 1):
    h = (h * base) % mod

  pattern_hash = 0
  text_hash = 0
  for i in range(m):
    pattern_hash = (pattern_hash * base + ord(pattern[i])) % mod
    text_hash = (text_hash * base + ord(text[i])) % mod

  result = []
  for i in range(n - m + 1):
    if pattern_hash == text_hash and text[i:i + m] == pattern:
      result.append(i)
    if i < n - m:
      text_hash = (text_hash - ord(text[i]) * h) * base + ord(text[i + m])
      text_hash = ((text_hash % mod) + mod) % mod

  return result
`,
    },
  },
  {
    id: 'bit-manipulation',
    name: 'Bit Manipulation',
    module: 'Bit Manipulation',
    emoji: '🔌',
    description: 'Bitwise operators for O(1) space tricks.',
    whenToUse: 'Find single non-repeating element, swap without temp, check power of 2.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      javascript: `function singleNumber(nums) {
  let result = 0
  for (const num of nums) {
    result ^= num // XOR cancels pairs
  }
  return result
}`,
      typescript: `function singleNumber(nums: number[]): number {
  let result: number = 0
  for (const num of nums) {
    result ^= num // XOR cancels pairs
  }
  return result
}`,
      csharp: `public int SingleNumber(int[] nums) {
  int result = 0;
  foreach (int num in nums) {
    result ^= num; // XOR cancels pairs
  }
  return result;
}`,
      python: `def single_number(nums):
  result = 0
  for num in nums:
    result ^= num  # XOR cancels pairs
  return result
`,
    },
  },
  {
    id: 'mathematics',
    name: 'Number Theory',
    module: 'Mathematics',
    emoji: '➗',
    description: 'Primes, sieves, GCD.',
    whenToUse: 'Prime checking, factorization, counting primes.',
    complexity: { time: 'O(n log log n)', space: 'O(n)' },
    code: {
      javascript: `function sieveOfEratosthenes(n) {
  if (n < 2) return []

  const isPrime = new Array(n + 1).fill(true)
  isPrime[0] = false
  isPrime[1] = false

  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false
      }
    }
  }

  const primes = []
  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) primes.push(i)
  }

  return primes
}`,
      typescript: `function sieveOfEratosthenes(n: number): number[] {
  if (n < 2) return []

  const isPrime: boolean[] = new Array(n + 1).fill(true)
  isPrime[0] = false
  isPrime[1] = false

  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false
      }
    }
  }

  const primes: number[] = []
  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) primes.push(i)
  }

  return primes
}`,
      csharp: `public IList<int> SieveOfEratosthenes(int n) {
  if (n < 2) return new List<int>();

  var isPrime = new bool[n + 1];
  Array.Fill(isPrime, true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (int i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (int j = i * i; j <= n; j += i) {
        isPrime[j] = false;
      }
    }
  }

  var primes = new List<int>();
  for (int i = 2; i <= n; i++) {
    if (isPrime[i]) primes.Add(i);
  }

  return primes;
}`,
      python: `def sieve_of_eratosthenes(n):
  if n < 2:
    return []

  is_prime = [True] * (n + 1)
  is_prime[0] = False
  is_prime[1] = False

  i = 2
  while i * i <= n:
    if is_prime[i]:
      for j in range(i * i, n + 1, i):
        is_prime[j] = False
    i += 1

  primes = []
  for i in range(2, n + 1):
    if is_prime[i]:
      primes.append(i)

  return primes
`,
    },
  },
]

export default function PatternBoilerplatePage() {
  const [selectedLang, setSelectedLang] = useState<'javascript' | 'typescript' | 'csharp' | 'python'>('typescript')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copy = async (code: string, id: string) => {
    await navigator.clipboard.writeText(code)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <div className="pb-6">
      <section className="pt-8">
        <div className="card relative overflow-hidden border-sun-200">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sun-200/50 blur-3xl" />
            <div className="absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-grape-200/40 blur-3xl" />
          </div>

          <div className="relative p-5 sm:p-8">
            <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
              📋 Pattern Boilerplate
            </span>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
              Copy-Ready Templates
              <span className="block text-xl text-grape-600 sm:text-2xl">Fill in the blanks</span>
            </h1>
            <p className="mt-3 max-w-2xl font-semibold leading-relaxed text-ink/80">
              Each template shows the skeleton code with clear comments on what to fill in.
              Switch languages with the tabs above — available in{' '}
              <span className="text-grape-700 font-bold">JavaScript</span>,{' '}
              <span className="text-mint-700 font-bold">TypeScript</span>,{' '}
              <span className="text-sun-700 font-bold">C#</span>,{' '}
              <span className="text-coral-700 font-bold">Python</span>.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-6">
        {BOILERPLATES.map((bp) => {
          const currentCode = bp.code[selectedLang]
          const isCopied = copiedId === bp.id
          return (
            <div key={bp.id} className="card overflow-hidden border-grape-100">
              <div className="p-4 sm:p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl" aria-hidden>{bp.emoji}</span>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-grape-600">
                      {bp.module}
                    </p>
                    <h2 className="text-xl font-display font-semibold">{bp.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-ink/80">{bp.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="pill border-2 border-mint-200 bg-mint-50 text-mint-700">
                    {bp.complexity.time}
                  </span>
                  <span className="pill border-2 border-sun-200 bg-sun-50 text-sun-600">
                    {bp.complexity.space}
                  </span>
                </div>

                <div className="mb-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                    When to use
                  </p>
                  <p className="text-sm font-semibold leading-relaxed text-ink/85">
                    {bp.whenToUse}
                  </p>
                </div>

                {/* Language tabs */}
                <div className="flex gap-2 mb-3">
                  {['javascript', 'typescript', 'csharp', 'python'].map((lang) => {
                    const active = selectedLang === lang
                    const label = lang === 'javascript' ? 'JavaScript' : lang.charAt(0).toUpperCase() + lang.slice(1)
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setSelectedLang(lang as 'javascript' | 'typescript' | 'csharp' | 'python')}
                        className={`flex-1 shrink-0 px-4 py-2 text-xs font-bold rounded-lg border-2 transition-all ${
                          active
                            ? 'border-mint-500 bg-mint-50/50 text-mint-700 shadow-sm'
                            : 'border-grape-200 bg-white text-ink-soft hover:border-grape-300 hover:bg-grape-50'
                        }`}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>

                <div className="overflow-hidden rounded-xl border-2 border-[#3a2b5c] bg-[#241b3a]">
                  <pre className="p-4 font-mono text-xs text-[#ede7ff] leading-relaxed whitespace-pre overflow-auto">{currentCode}</pre>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    className="btn btn-primary w-full"
                    onClick={() => copy(currentCode, bp.id)}
                  >
                    {isCopied ? '✓ Copied' : '📋 Copy Template'}
                  </button>
                  <span className="text-[11px] font-bold text-ink-soft">
                    {selectedLang.charAt(0).toUpperCase() + selectedLang.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}
