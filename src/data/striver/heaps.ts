import type { StriverModule } from '../../types'

const heaps: StriverModule = {
  id: 'heaps',
  name: 'Heaps',
  emoji: '⛰️',
  blurb: 'Priority queues, heapify and streaming medians.',
  patterns: [
    {
      name: 'Heap / Priority Queue',
        description: "A heap is a binary tree where each parent is smaller (min-heap) or larger (max-heap) than its children. The root is always the min or max. Insert and extract-min take O(log n). Used for priority queues, streaming medians, and top-K problems.",
        keyConcepts: ["Complete binary tree","Heap property","Sift up / sift down","O(log n) insert and extract","Array-based implementation"],
      problems: [
        {
          id: 88,
          title: 'Heapify Algorithm',
          slug: 'heapify-algorithm',
          difficulty: 'Core',
          summary:
            'Given an array that is a valid min-heap except at index i, restore the heap order in the subtree rooted at i. Return the fixed array.',
          examples: [
            { input: 'arr = [4,1,2,3,5], n = 5, i = 0', output: '[1,3,2,4,5]' },
            { input: 'arr = [1,3,5], n = 3, i = 0', output: '[1,3,5]' },
          ],
          approach:
            'Compare the node with its two children and find the smallest of the three. If the node is already smallest, the subtree is a valid heap and the work is done. Otherwise swap the node with that child, which can only break the child\u2019s subtree, and sift down again there. Each step moves the problem one level lower, so the path length bounds the work.',
          code: `function heapify(arr, n, i) {
  let smallest = i
  const left = 2 * i + 1
  const right = 2 * i + 2

  if (left < n && arr[left] < arr[smallest]) smallest = left
  if (right < n && arr[right] < arr[smallest]) smallest = right

  if (smallest !== i) {
    ;[arr[i], arr[smallest]] = [arr[smallest], arr[i]]
    heapify(arr, n, smallest)
  }

  return arr
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function heapify(arr: number[], n: number, i: number): number[] {
  let smallest = i
  const left = 2 * i + 1
  const right = 2 * i + 2

  if (left < n && arr[left] < arr[smallest]) smallest = left
  if (right < n && arr[right] < arr[smallest]) smallest = right

  if (smallest !== i) {
    ;[arr[i], arr[smallest]] = [arr[smallest], arr[i]]
    heapify(arr, n, smallest)
  }

  return arr
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public void Heapify(int[] arr, int n, int i) {
  int smallest = i;
  int left = 2 * i + 1;
  int right = 2 * i + 2;

  if (left < n && arr[left] < arr[smallest]) smallest = left;
  if (right < n && arr[right] < arr[smallest]) smallest = right;

  if (smallest != i) {
    int temp = arr[i];
    arr[i] = arr[smallest];
    arr[smallest] = temp;
    Heapify(arr, n, smallest);
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def heapify(arr, n, i):
    smallest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] < arr[smallest]:
        smallest = left
    if right < n and arr[right] < arr[smallest]:
        smallest = right

    if smallest != i:
        arr[i], arr[smallest] = arr[smallest], arr[i]
        heapify(arr, n, smallest)

    return arr`,
              runnable: false,
            },
          ],
          time: 'O(log n)',
          space: 'O(log n)',
          takeaway: 'Heapify fixes one violation and follows it downward until the subtree is ordered again.',
          explanation:
            'Heapify fixes a min-heap violation at a single index i. The heap property requires every parent to be smaller than or equal to its children. If the node at i violates this, we swap it with its smallest child and recurse downward.\n\nThe algorithm:\n1. Find the smallest among node i and its two children (left = 2i+1, right = 2i+2).\n2. If the smallest is not i, swap i with the smallest child.\n3. Recurse on the child that received the swapped value, because the swap may have broken the heap property there.\n\nThe recursion follows a single path from the root to a leaf, so the depth is O(log n) for a balanced heap.\n\nExample: arr = [4, 1, 2, 3, 5], heapify at index 0.\n- smallest = 0 (value 4), left = 1 (value 1), right = 2 (value 2)\n- arr[1] < arr[0] (1 < 4), so smallest = 1\n- arr[2] < arr[1] (2 < 1) is false\n- smallest = 1, which is not 0, so swap arr[0] and arr[1]: [1, 4, 2, 3, 5]\n- Recurse at index 1: left = 3 (value 3), right = 4 (value 5)\n- arr[3] < arr[1] (3 < 4), so smallest = 3\n- arr[4] < arr[3] (5 < 3) is false\n- smallest = 3, which is not 1, so swap arr[1] and arr[3]: [1, 3, 2, 4, 5]\n- Recurse at index 3: left = 7 (out of bounds), right = 8 (out of bounds)\n- smallest = 3, which equals i, so stop.\n- Result: [1, 3, 2, 4, 5]. ✓',
          tests: [
            {
              label: 'arr = [4,1,2,3,5], n = 5, i = 0',
              run: 'return heapify([4,1,2,3,5], 5, 0)',
              expected: [1, 3, 2, 4, 5],
            },
            {
              label: 'arr = [1,3,5], n = 3, i = 0 already a heap',
              run: 'return heapify([1,3,5], 3, 0)',
              expected: [1, 3, 5],
            },
            {
              label: 'violation below the root',
              run: 'return heapify([1,5,3,4,2], 5, 1)',
              expected: [1, 2, 3, 4, 5],
            },
          ],
        },
        {
          id: 89,
          title: 'Build heap from a given Array',
          slug: 'build-heap-from-a-given-array',
          difficulty: 'Core',
          summary:
            'Rearrange an unsorted array into a valid min-heap in place. The result only needs to satisfy the heap property, not be fully sorted.',
          examples: [
            { input: 'arr = [3,9,2,1,4,5]', output: '[1,3,2,9,4,5]' },
            { input: 'arr = [5,3,8,1,2]', output: '[1,2,8,3,5]' },
          ],
          approach:
            'Every leaf is already a valid heap, so start from the last parent and move backwards. Calling heapify on each parent repairs its subtree because both children are already valid heaps at that point. When index 0 is processed, the whole array is a heap. Doing it bottom-up is O(n), much better than inserting n elements one by one.',
          code: `function buildHeap(arr) {
  const n = arr.length

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i)
  }

  return arr
}

function heapify(arr, n, i) {
  let smallest = i
  const left = 2 * i + 1
  const right = 2 * i + 2

  if (left < n && arr[left] < arr[smallest]) smallest = left
  if (right < n && arr[right] < arr[smallest]) smallest = right

  if (smallest !== i) {
    ;[arr[i], arr[smallest]] = [arr[smallest], arr[i]]
    heapify(arr, n, smallest)
  }

  return arr
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function buildHeap(arr: number[]): number[] {
  const n = arr.length

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i)
  }

  return arr
}

function heapify(arr: number[], n: number, i: number): number[] {
  let smallest = i
  const left = 2 * i + 1
  const right = 2 * i + 2

  if (left < n && arr[left] < arr[smallest]) smallest = left
  if (right < n && arr[right] < arr[smallest]) smallest = right

  if (smallest !== i) {
    ;[arr[i], arr[smallest]] = [arr[smallest], arr[i]]
    heapify(arr, n, smallest)
  }

  return arr
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public void BuildHeap(int[] arr) {
  int n = arr.Length;

  for (int i = n / 2 - 1; i >= 0; i--) {
    Heapify(arr, n, i);
  }
}

public void Heapify(int[] arr, int n, int i) {
  int smallest = i;
  int left = 2 * i + 1;
  int right = 2 * i + 2;

  if (left < n && arr[left] < arr[smallest]) smallest = left;
  if (right < n && arr[right] < arr[smallest]) smallest = right;

  if (smallest != i) {
    int temp = arr[i];
    arr[i] = arr[smallest];
    arr[smallest] = temp;
    Heapify(arr, n, smallest);
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def build_heap(arr):
    n = len(arr)

    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    return arr

def heapify(arr, n, i):
    smallest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] < arr[smallest]:
        smallest = left
    if right < n and arr[right] < arr[smallest]:
        smallest = right

    if smallest != i:
        arr[i], arr[smallest] = arr[smallest], arr[i]
        heapify(arr, n, smallest)

    return arr`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(log n)',
          takeaway: 'Leaves are already heaps — sift down from the last parent back to the root.',
          explanation:
            'Building a heap from an unsorted array can be done efficiently using the bottom-up heapify approach.\n\nThe key insight is that leaf nodes are already valid heaps (a single element trivially satisfies the heap property). So we only need to heapify internal nodes, starting from the last parent and working backwards to the root.\n\nFor each internal node, we call heapify, which assumes the subtrees rooted at its children are already valid heaps (which is true because we process bottom-up). After heapifying a node, its subtree becomes a valid heap.\n\nWhen we reach index 0 (the root), the entire array is a valid heap.\n\nThe time complexity is O(n), not O(n log n) as one might naively expect. This is because most nodes are near the leaves and require very little work to heapify. The sum of heights of all nodes in a binary tree is O(n).\n\nExample: arr = [3, 9, 2, 1, 4, 5].\n- n = 6, last parent = floor(6/2) - 1 = 2\n- i = 2: heapify at index 2 (value 2). Children: left = 5 (value 5). 2 < 5, so smallest = 2. No swap needed.\n- i = 1: heapify at index 1 (value 9). Children: left = 3 (value 1), right = 4 (value 4). arr[3] < arr[1] (1 < 9), so smallest = 3. Swap arr[1] and arr[3]: [3, 1, 2, 9, 4, 5]. Recurse at index 3: children out of bounds. Done.\n- i = 0: heapify at index 0 (value 3). Children: left = 1 (value 1), right = 2 (value 2). arr[1] < arr[0] (1 < 3), so smallest = 1. arr[2] < arr[1] (2 < 1) is false. Swap arr[0] and arr[1]: [1, 3, 2, 9, 4, 5]. Recurse at index 1: children left = 3 (value 9), right = 4 (value 4). arr[3] < arr[1] (9 < 3) is false. arr[4] < arr[1] (4 < 3) is false. smallest = 1, which equals i, so stop.\n- Result: [1, 3, 2, 9, 4, 5]. ✓',
          tests: [
            {
              label: 'arr = [3,9,2,1,4,5]',
              run: 'return buildHeap([3,9,2,1,4,5])',
              expected: [1, 3, 2, 9, 4, 5],
            },
            {
              label: 'arr = [5,3,8,1,2]',
              run: 'return buildHeap([5,3,8,1,2])',
              expected: [1, 2, 8, 3, 5],
            },
            {
              label: 'arr = [1,2,3,4,5] already a heap',
              run: 'return buildHeap([1,2,3,4,5])',
              expected: [1, 2, 3, 4, 5],
            },
            {
              label: 'single element',
              run: 'return buildHeap([7])',
              expected: [7],
            },
          ],
        },
        {
          id: 90,
          title: 'Implement Min Heap',
          slug: 'implement-min-heap',
          difficulty: 'Core',
          summary:
            'Implement a min-heap with push, pop and peek. push inserts a value, pop removes and returns the smallest, and peek returns the smallest without removing it.',
          examples: [
            {
              input: '["push(5)","push(2)","push(8)","peek()"]',
              output: '2',
            },
            {
              input: '["pop()","peek()"]',
              output: '2, 5',
            },
          ],
          approach:
            'Store the heap in an array where the children of index i live at 2i + 1 and 2i + 2. Push appends the value and sifts it up while it is smaller than its parent. Pop takes the root, moves the last element to the root and sifts it down against the smaller child. Both operations only touch one root-to-leaf path, so each costs O(log n).',
          code: `class MinHeap {
  constructor() {
    this.heap = []
  }

  push(value) {
    this.heap.push(value)
    let i = this.heap.length - 1

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (this.heap[parent] <= this.heap[i]) break

      ;[this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]]
      i = parent
    }
  }

  pop() {
    if (this.heap.length === 0) return null

    const top = this.heap[0]
    const last = this.heap.pop()

    if (this.heap.length > 0) {
      this.heap[0] = last
      this.siftDown(0)
    }

    return top
  }

  peek() {
    return this.heap.length ? this.heap[0] : null
  }

  siftDown(i) {
    const n = this.heap.length

    while (true) {
      let smallest = i
      const left = 2 * i + 1
      const right = 2 * i + 2

      if (left < n && this.heap[left] < this.heap[smallest]) smallest = left
      if (right < n && this.heap[right] < this.heap[smallest]) smallest = right
      if (smallest === i) break

      ;[this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]]
      i = smallest
    }
  }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class MinHeap {
  private heap: number[]

  constructor() {
    this.heap = []
  }

  push(value: number): void {
    this.heap.push(value)
    let i = this.heap.length - 1

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (this.heap[parent] <= this.heap[i]) break

      ;[this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]]
      i = parent
    }
  }

  pop(): number | null {
    if (this.heap.length === 0) return null

    const top = this.heap[0]
    const last = this.heap.pop()

    if (this.heap.length > 0) {
      this.heap[0] = last
      this.siftDown(0)
    }

    return top
  }

  peek(): number | null {
    return this.heap.length ? this.heap[0] : null
  }

  private siftDown(i: number): void {
    const n = this.heap.length

    while (true) {
      let smallest = i
      const left = 2 * i + 1
      const right = 2 * i + 2

      if (left < n && this.heap[left] < this.heap[smallest]) smallest = left
      if (right < n && this.heap[right] < this.heap[smallest]) smallest = right
      if (smallest === i) break

      ;[this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]]
      i = smallest
    }
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class MinHeap {
  private List<int> heap = new();

  public void Push(int value) {
    heap.Add(value);
    int i = heap.Count - 1;

    while (i > 0) {
      int parent = (i - 1) / 2;
      if (heap[parent] <= heap[i]) break;

      int temp = heap[parent];
      heap[parent] = heap[i];
      heap[i] = temp;
      i = parent;
    }
  }

  public int Pop() {
    if (heap.Count == 0) throw new InvalidOperationException();

    int top = heap[0];
    int last = heap[heap.Count - 1];
    heap.RemoveAt(heap.Count - 1);

    if (heap.Count > 0) {
      heap[0] = last;
      SiftDown(0);
    }

    return top;
  }

  public int Peek() {
    return heap.Count > 0 ? heap[0] : throw new InvalidOperationException();
  }

  private void SiftDown(int i) {
    int n = heap.Count;

    while (true) {
      int smallest = i;
      int left = 2 * i + 1;
      int right = 2 * i + 2;

      if (left < n && heap[left] < heap[smallest]) smallest = left;
      if (right < n && heap[right] < heap[smallest]) smallest = right;
      if (smallest === i) break;

      int temp = heap[i];
      heap[i] = heap[smallest];
      heap[smallest] = temp;
      i = smallest;
    }
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class MinHeap:
    def __init__(self):
        self.heap = []

    def push(self, value):
        self.heap.append(value)
        i = len(self.heap) - 1

        while i > 0:
            parent = (i - 1) // 2
            if self.heap[parent] <= self.heap[i]:
                break
            self.heap[parent], self.heap[i] = self.heap[i], self.heap[parent]
            i = parent

    def pop(self):
        if not self.heap:
            return None

        top = self.heap[0]
        last = self.heap.pop()

        if self.heap:
            self.heap[0] = last
            self.sift_down(0)

        return top

    def peek(self):
        return self.heap[0] if self.heap else None

    def sift_down(self, i):
        n = len(self.heap)

        while True:
            smallest = i
            left = 2 * i + 1
            right = 2 * i + 2

            if left < n and self.heap[left] < self.heap[smallest]:
                smallest = left
            if right < n and self.heap[right] < self.heap[smallest]:
                smallest = right
            if smallest == i:
                break

            self.heap[i], self.heap[smallest] = self.heap[smallest], self.heap[i]
            i = smallest`,
              runnable: false,
            },
          ],
          time: 'O(log n) push and pop, O(1) peek',
          space: 'O(n)',
          takeaway: 'A heap is just an array plus one rule: every parent is no larger than its children.',
          explanation:
            'A binary heap is a complete binary tree stored as an array. For any node at index i:\n- Left child: 2i + 1\n- Right child: 2i + 2\n- Parent: (i - 1) / 2\n\nIn a min-heap, every parent is smaller than or equal to its children.\n\nPush: Add the new element at the end of the array, then sift it up by swapping with its parent while it is smaller than the parent.\n\nPop: Remove the root (minimum), replace it with the last element, then sift it down by swapping with the smaller child while it is larger than either child.\n\nPeek: Return the root (minimum) without removing it.\n\nAll operations touch only one root-to-leaf path, so they cost O(log n) time.\n\nExample: push(5), push(2), push(8), peek().\n- push(5): heap = [5]\n- push(2): heap = [5, 2]. Sift up: parent of index 1 is index 0 (value 5). 2 < 5, so swap: heap = [2, 5]. i = 0, stop.\n- push(8): heap = [2, 5, 8]. Sift up: parent of index 2 is index 0 (value 2). 8 > 2, so stop.\n- peek(): return heap[0] = 2. ✓',
          tests: [
            {
              label: 'push(5), push(2), push(8), peek()',
              run: 'var heap = new MinHeap(); heap.push(5); heap.push(2); heap.push(8); return heap.peek()',
              expected: 2,
            },
            {
              label: 'pop() then peek()',
              run: 'var heap = new MinHeap(); heap.push(5); heap.push(2); heap.push(8); var first = heap.pop(); return [first, heap.peek()]',
              expected: [2, 5],
            },
            {
              label: 'pop everything returns sorted order',
              run: 'var heap = new MinHeap(); [3,1,4,1,5,9,2,6].forEach(function (value) { heap.push(value) }); var out = []; while (heap.peek() !== null) out.push(heap.pop()); return out',
              expected: [1, 1, 2, 3, 4, 5, 6, 9],
            },
            {
              label: 'empty heap pops null',
              run: 'var heap = new MinHeap(); return [heap.peek(), heap.pop(), heap.peek()]',
              expected: [null, null, null],
            },
          ],
        },
        {
          id: 91,
          title: 'K-th Largest element in an array',
          slug: 'k-th-largest-element-in-an-array',
          difficulty: 'Pro',
          summary:
            'Return the k-th largest value in the array, counting duplicates. For example, in [3,2,1,5,6,4] the 2nd largest is 5.',
          examples: [
            { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
            { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' },
          ],
          approach:
            'Keep a min-heap containing at most the k largest values seen so far. Push each number, and whenever the heap grows beyond k, remove its smallest element. The heap therefore always holds the k largest values, with the smallest of them at the root. After the scan, that root is exactly the k-th largest.',
          code: `function findKthLargest(nums, k) {
  const heap = []

  function push(value) {
    heap.push(value)
    let i = heap.length - 1

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (heap[parent] <= heap[i]) break

      ;[heap[parent], heap[i]] = [heap[i], heap[parent]]
      i = parent
    }
  }

  function pop() {
    const top = heap[0]
    const last = heap.pop()

    if (heap.length > 0) {
      heap[0] = last
      let i = 0

      while (true) {
        let smallest = i
        const left = 2 * i + 1
        const right = 2 * i + 2

        if (left < heap.length && heap[left] < heap[smallest]) smallest = left
        if (right < heap.length && heap[right] < heap[smallest]) smallest = right
        if (smallest === i) break

        ;[heap[i], heap[smallest]] = [heap[smallest], heap[i]]
        i = smallest
      }
    }

    return top
  }

  for (const num of nums) {
    push(num)
    if (heap.length > k) pop()
  }

  return heap[0]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findKthLargest(nums: number[], k: number): number {
  const heap: number[] = []

  function push(value: number): void {
    heap.push(value)
    let i = heap.length - 1

    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (heap[parent] <= heap[i]) break

      ;[heap[parent], heap[i]] = [heap[i], heap[parent]]
      i = parent
    }
  }

  function pop(): number {
    const top = heap[0]
    const last = heap.pop()

    if (heap.length > 0) {
      heap[0] = last
      let i = 0

      while (true) {
        let smallest = i
        const left = 2 * i + 1
        const right = 2 * i + 2

        if (left < heap.length && heap[left] < heap[smallest]) smallest = left
        if (right < heap.length && heap[right] < heap[smallest]) smallest = right
        if (smallest === i) break

        ;[heap[i], heap[smallest]] = [heap[smallest], heap[i]]
        i = smallest
      }
    }

    return top
  }

  for (const num of nums) {
    push(num)
    if (heap.length > k) pop()
  }

  return heap[0]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindKthLargest(int[] nums, int k) {
  var heap = new List<int>();

  void Push(int value) {
    heap.Add(value);
    int i = heap.Count - 1;

    while (i > 0) {
      int parent = (i - 1) / 2;
      if (heap[parent] <= heap[i]) break;

      int temp = heap[parent];
      heap[parent] = heap[i];
      heap[i] = temp;
      i = parent;
    }
  }

  int Pop() {
    int top = heap[0];
    int last = heap[heap.Count - 1];
    heap.RemoveAt(heap.Count - 1);

    if (heap.Count > 0) {
      heap[0] = last;
      int i = 0;

      while (true) {
        int smallest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < heap.Count && heap[left] < heap[smallest]) smallest = left;
        if (right < heap.Count && heap[right] < heap[smallest]) smallest = right;
        if (smallest == i) break;

        int temp = heap[i];
        heap[i] = heap[smallest];
        heap[smallest] = temp;
        i = smallest;
      }
    }

    return top;
  }

  foreach (int num in nums) {
    Push(num);
    if (heap.Count > k) Pop();
  }

  return heap[0];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_kth_largest(nums, k):
    heap = []

    def push(value):
        heap.append(value)
        i = len(heap) - 1

        while i > 0:
            parent = (i - 1) // 2
            if heap[parent] <= heap[i]:
                break
            heap[parent], heap[i] = heap[i], heap[parent]
            i = parent

    def pop():
        top = heap[0]
        last = heap.pop()

        if heap:
            heap[0] = last
            i = 0

            while True:
                smallest = i
                left = 2 * i + 1
                right = 2 * i + 2

                if left < len(heap) and heap[left] < heap[smallest]:
                    smallest = left
                if right < len(heap) and heap[right] < heap[smallest]:
                    smallest = right
                if smallest == i:
                    break

                heap[i], heap[smallest] = heap[smallest], heap[i]
                i = smallest

        return top

    for num in nums:
        push(num)
        if len(heap) > k:
            pop()

    return heap[0]`,
              runnable: false,
            },
          ],
          time: 'O(n log k)',
          space: 'O(k)',
          takeaway: 'A size-k min-heap keeps the k largest values and exposes the smallest of them at the root.',
          explanation:
            'We want to find the k-th largest element in an array. A min-heap of size k is perfect for this because it maintains the k largest elements seen so far, with the smallest of them (the k-th largest) at the root.\n\nAlgorithm:\n1. Create an empty min-heap.\n2. For each number in the array:\n   a. Push it onto the heap.\n   b. If the heap size exceeds k, pop the smallest element (the root).\n3. After processing all numbers, the root of the heap is the k-th largest element.\n\nWhy this works: After processing all numbers, the heap contains the k largest elements. The smallest of these k elements is the k-th largest overall.\n\nO(n log k) time: each push/pop is O(log k), and we do it n times. O(k) space for the heap.\n\nExample: nums = [3, 2, 1, 5, 6, 4], k = 2.\n- push(3): heap = [3]\n- push(2): heap = [2, 3]\n- push(1): heap = [1, 3, 2]. Size > 2, pop: top = 1, last = 2, heap[0] = 2, sift down: heap = [2, 3]\n- push(5): heap = [2, 3, 5]. Sift up: 5 > 2, stop. Size > 2, pop: top = 2, last = 5, heap[0] = 5, sift down: 5 > 3, swap: heap = [3, 5].\n- push(6): heap = [3, 5, 6]. Sift up: 6 > 3, stop. Size > 2, pop: top = 3, last = 6, heap[0] = 6, sift down: 6 > 5, swap: heap = [5, 6].\n- push(4): heap = [4, 5, 6]. Sift up: 4 < 5, swap: heap = [4, 5, 6]. Wait, 4 < 5 so swap: heap = [4, 5, 6]. Actually 4 < 5 means swap parent and child: heap[0] = 4, heap[1] = 5. Then i = 0, stop. Size > 2, pop: top = 4, last = 6, heap[0] = 6, sift down: 6 > 5, swap: heap = [5, 6].\n- Result: heap[0] = 5. ✓',
          tests: [
            {
              label: 'nums = [3,2,1,5,6,4], k = 2',
              run: 'return findKthLargest([3,2,1,5,6,4], 2)',
              expected: 5,
            },
            {
              label: 'nums = [3,2,3,1,2,4,5,5,6], k = 4',
              run: 'return findKthLargest([3,2,3,1,2,4,5,5,6], 4)',
              expected: 4,
            },
            {
              label: 'k equals the array length returns the minimum',
              run: 'return findKthLargest([7,1,9,3], 4)',
              expected: 1,
            },
            {
              label: 'all duplicates',
              run: 'return findKthLargest([2,2,2], 2)',
              expected: 2,
            },
          ],
        },
        {
          id: 92,
          title: 'Find Median from Data Stream',
          slug: 'find-median-from-data-stream',
          difficulty: 'Pro',
          summary:
            'Design a structure that accepts numbers one at a time and returns the median of all numbers seen so far. The median is the middle value, or the average of the two middle values when the count is even.',
          examples: [
            {
              input: '["addNum(1)","addNum(2)","findMedian()"]',
              output: '1.5',
            },
            {
              input: '["addNum(3)","findMedian()"]',
              output: '2',
            },
          ],
          approach:
            'Split the numbers into a lower half stored in a max-heap and an upper half stored in a min-heap. Keep their sizes within one of each other, with the lower half allowed to be one larger. Push into the lower heap, move its maximum to the upper heap, then rebalance if the upper half grew too big. The median is the lower root alone or the average of both roots.',
          code: `function createHeap(compare) {
  const heap = []

  function siftUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (compare(heap[i], heap[parent]) >= 0) break

      ;[heap[i], heap[parent]] = [heap[parent], heap[i]]
      i = parent
    }
  }

  function siftDown(i) {
    const n = heap.length

    while (true) {
      let best = i
      const left = 2 * i + 1
      const right = 2 * i + 2

      if (left < n && compare(heap[left], heap[best]) < 0) best = left
      if (right < n && compare(heap[right], heap[best]) < 0) best = right
      if (best === i) break

      ;[heap[i], heap[best]] = [heap[best], heap[i]]
      i = best
    }
  }

  return {
    size: () => heap.length,
    peek: () => heap[0],
    push(value) {
      heap.push(value)
      siftUp(heap.length - 1)
    },
    pop() {
      const top = heap[0]
      const last = heap.pop()

      if (heap.length > 0) {
        heap[0] = last
        siftDown(0)
      }

      return top
    },
  }
}

class MedianFinder {
  constructor() {
    this.lower = createHeap((a, b) => b - a)
    this.upper = createHeap((a, b) => a - b)
  }

  addNum(num) {
    this.lower.push(num)
    this.upper.push(this.lower.pop())

    if (this.upper.size() > this.lower.size()) {
      this.lower.push(this.upper.pop())
    }
  }

  findMedian() {
    if (this.lower.size() > this.upper.size()) return this.lower.peek()
    return (this.lower.peek() + this.upper.peek()) / 2
  }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class Heap {
  private heap: number[]
  private compare: (a: number, b: number) => number

  constructor(compare: (a: number, b: number) => number) {
    this.heap = []
    this.compare = compare
  }

  private siftUp(i: number): void {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (this.compare(this.heap[i], this.heap[parent]) >= 0) break

      ;[this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]]
      i = parent
    }
  }

  private siftDown(i: number): void {
    const n = this.heap.length

    while (true) {
      let best = i
      const left = 2 * i + 1
      const right = 2 * i + 2

      if (left < n && this.compare(this.heap[left], this.heap[best]) < 0) best = left
      if (right < n && this.compare(this.heap[right], this.heap[best]) < 0) best = right
      if (best === i) break

      ;[this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]]
      i = best
    }
  }

  size(): number {
    return this.heap.length
  }

  peek(): number {
    return this.heap[0]
  }

  push(value: number): void {
    this.heap.push(value)
    this.siftUp(this.heap.length - 1)
  }

  pop(): number {
    const top = this.heap[0]
    const last = this.heap.pop()

    if (this.heap.length > 0) {
      this.heap[0] = last
      this.siftDown(0)
    }

    return top
  }
}

class MedianFinder {
  private lower: Heap
  private upper: Heap

  constructor() {
    this.lower = new Heap((a, b) => b - a) // max-heap
    this.upper = new Heap((a, b) => a - b) // min-heap
  }

  addNum(num: number): void {
    this.lower.push(num)
    this.upper.push(this.lower.pop())

    if (this.upper.size() > this.lower.size()) {
      this.lower.push(this.upper.pop())
    }
  }

  findMedian(): number {
    if (this.lower.size() > this.upper.size()) return this.lower.peek()
    return (this.lower.peek() + this.upper.peek()) / 2
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class MedianFinder {
  private readonly PriorityQueue<int> lower = new PriorityQueue<int>((a, b) => b.CompareTo(a)); // max-heap
  private readonly PriorityQueue<int> upper = new PriorityQueue<int>(); // min-heap

  public void AddNum(int num) {
    lower.Enqueue(num, num);
    upper.Enqueue(lower.Dequeue(), lower.Dequeue());

    if (upper.Count > lower.Count) {
      lower.Enqueue(upper.Dequeue(), upper.Dequeue());
    }
  }

  public double FindMedian() {
    if (lower.Count > upper.Count) return lower.Peek();
    return (lower.Peek() + upper.Peek()) / 2.0;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `import heapq

class MedianFinder:
    def __init__(self):
        self.lower = []  # max-heap (store negated values)
        self.upper = []  # min-heap

    def addNum(self, num: int) -> None:
        heapq.heappush(self.lower, -num)
        heapq.heappush(self.upper, -heapq.heappop(self.lower))

        if len(self.upper) > len(self.lower):
            heapq.heappush(self.lower, -heapq.heappop(self.upper))

    def findMedian(self) -> float:
        if len(self.lower) > len(self.upper):
            return -self.lower[0]
        return (-self.lower[0] + self.upper[0]) / 2.0`,
              runnable: false,
            },
          ],
          time: 'O(log n) per add, O(1) per median',
          space: 'O(n)',
          takeaway: 'Two heaps facing each other keep the middle of the stream within reach.',
          explanation:
            'The median of a stream of numbers can be maintained efficiently using two heaps:\n- A max-heap for the lower half of numbers (all elements ≤ median)\n- A min-heap for the upper half of numbers (all elements ≥ median)\n\nThe lower heap can have at most one more element than the upper heap.\n\nWhen adding a new number:\n1. Push it into the lower (max) heap.\n2. Move the largest element from the lower heap to the upper heap (this ensures the lower heap\u2019s maximum is ≤ the upper heap\u2019s minimum).\n3. If the upper heap has more elements than the lower heap, move its smallest element to the lower heap.\n\nThis maintains the invariant that all elements in the lower heap are ≤ all elements in the upper heap, and the sizes differ by at most 1.\n\nThe median is:\n- If total count is odd: the root of the lower heap (which has one more element).\n- If total count is even: the average of the roots of both heaps.\n\nEach add operation involves at most two heap operations (push and pop), each O(log n). The median query is O(1).\n\nExample: addNum(1), addNum(2), findMedian().\n- addNum(1): lower = [1], upper = []. After push to lower: lower = [1], upper = []. Since lower.size() (1) > upper.size() (0) + 1 is false, no rebalance. Wait, actually the algorithm is: push to lower, then pop from lower and push to upper, then if upper.size() > lower.size(), pop from upper and push to lower.\n- addNum(1): lower.push(1) → lower = [1]. upper.push(lower.pop()) → upper = [1], lower = []. upper.size() (1) > lower.size() (0), so lower.push(upper.pop()) → lower = [1], upper = [].\n- addNum(2): lower.push(2) → lower = [1, 2] (as max-heap, [2, 1]). upper.push(lower.pop()) → upper = [1], lower = [2]. upper.size() (1) is not > lower.size() (1), so no rebalance.\n- findMedian(): lower.size() (1) is not > upper.size() (1), so return (lower.peek() + upper.peek()) / 2 = (2 + 1) / 2 = 1.5. ✓',
          tests: [
            {
              label: 'addNum(1), addNum(2), findMedian()',
              run: 'var finder = new MedianFinder(); finder.addNum(1); finder.addNum(2); return [finder.findMedian()]',
              expected: [1.5],
            },
            {
              label: 'addNum(3) then addNum(4)',
              run: 'var finder = new MedianFinder(); var out = []; finder.addNum(3); out.push(finder.findMedian()); finder.addNum(4); out.push(finder.findMedian()); return out',
              expected: [3, 3.5],
            },
            {
              label: 'median after each add of [1,2,3,4,5]',
              run: 'var finder = new MedianFinder(); var out = []; [1,2,3,4,5].forEach(function (value) { finder.addNum(value); out.push(finder.findMedian()) }); return out',
              expected: [1, 1.5, 2, 2.5, 3],
            },
          ],
        },
      ],
    },
  ],
}

export default heaps

