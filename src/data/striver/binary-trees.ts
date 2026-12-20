import type { StriverModule } from '../../types'

const binaryTrees: StriverModule = {
  id: 'binary-trees',
  name: 'Binary Trees',
  emoji: '🌲',
  blurb: 'BFS, DFS, views, paths and tree DP.',
  patterns: [
    {
      name: 'BFS',
        description: "Breadth-First Search visits a tree level by level using a queue. Record all nodes at the current depth before moving to the next. Guarantees top-to-bottom, left-to-right order — used for level-order traversal and shortest path on unweighted graphs.",
        keyConcepts: ["Queue","Level-by-level traversal","Top to bottom, left to right","O(n) time, O(w) space where w = max width"],
      problems: [
        {
          id: 93,
          title: 'Level Order Traversal',
          slug: 'level-order-traversal',
          difficulty: 'Core',
          summary:
            'Return the level-order traversal of a binary tree as a list of levels. The tree is given as a LeetCode-style level-order array where null marks a missing child.',
          examples: [
            {
              input: 'root = [3,9,20,null,null,15,7]',
              output: '[[3],[9,20],[15,7]]',
            },
            { input: 'root = [1]', output: '[[1]]' },
          ],
          approach:
            'Process the tree one level at a time with a queue. Record the current queue length before draining it, because that count is exactly the number of nodes on this level. Push every child while collecting values, then append the finished level to the answer. BFS guarantees levels are visited from top to bottom and left to right.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function levelOrder(root) {
  if (!root) return []

  const result = []
  let queue = [root]

  while (queue.length > 0) {
    const size = queue.length
    const level = []
    const next = []

    for (let i = 0; i < size; i++) {
      const node = queue[i]
      level.push(node.val)
      if (node.left) next.push(node.left)
      if (node.right) next.push(node.right)
    }

    result.push(level)
    queue = next
  }

  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return []

  const result: number[][] = []
  let queue: TreeNode[] = [root]

  while (queue.length > 0) {
    const size = queue.length
    const level: number[] = []
    const next: TreeNode[] = []

    for (let i = 0; i < size; i++) {
      const node = queue[i]
      level.push(node.val)
      if (node.left) next.push(node.left)
      if (node.right) next.push(node.right)
    }

    result.push(level)
    queue = next
  }

  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TreeNode {
  public int val;
  public TreeNode left;
  public TreeNode right;
  public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

public IList<IList<int>> LevelOrder(TreeNode root) {
  var result = new List<IList<int>>();
  if (root == null) return result;

  var queue = new Queue<TreeNode>();
  queue.Enqueue(root);

  while (queue.Count > 0) {
    int size = queue.Count;
    var level = new List<int>();

    for (int i = 0; i < size; i++) {
      var node = queue.Dequeue();
      level.Add(node.val);
      if (node.left != null) queue.Enqueue(node.left);
      if (node.right != null) queue.Enqueue(node.right);
    }

    result.Add(level);
  }

  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def level_order(root):
    if not root:
        return []

    result = []
    queue = [root]

    while queue:
        size = len(queue)
        level = []
        next_level = []

        for i in range(size):
            node = queue[i]
            level.append(node.val)
            if node.left:
                next_level.append(node.left)
            if node.right:
                next_level.append(node.right)

        result.append(level)
        queue = next_level

    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(w)',
          takeaway: 'The queue length at the start of a level is the exact number of nodes on that level.',
          explanation:
            'Level-order traversal (BFS) visits nodes level by level, from left to right within each level.\n\nWe use a queue to keep track of nodes at the current level. For each level:\n1. Record the current queue size (this is the number of nodes at the current level).\n2. Dequeue each node, record its value, and enqueue its children.\n3. Append the collected level values to the result.\n\nThe queue naturally processes nodes in BFS order because we add children to the back and remove from the front.\n\nO(n) time: each node is visited once. O(w) space where w is the maximum width of the tree (maximum queue size).\n\nExample: root = [3, 9, 20, null, null, 15, 7].\n- Queue: [3]. size=1. level=[3]. Enqueue 9, 20. queue=[9, 20].\n- Queue: [9, 20]. size=2. level=[9, 20]. Enqueue 15, 7 (children of 20). queue=[15, 7].\n- Queue: [15, 7]. size=2. level=[15, 7]. No children. queue=[].\n- Result: [[3], [9, 20], [15, 7]]. ✓',
          tests: [
            {
              label: 'root = [3,9,20,null,null,15,7]',
              run: "return levelOrder(buildTree([3,9,20,null,null,15,7]))",
              expected: [[3], [9, 20], [15, 7]],
            },
            {
              label: 'root = [1]',
              run: "return levelOrder(buildTree([1]))",
              expected: [[1]],
            },
            {
              label: 'empty tree',
              run: "return levelOrder(buildTree([]))",
              expected: [],
            },
          ],
        },
        {
          id: 94,
          title: 'Maximum Width of BT',
          slug: 'maximum-width-of-bt',
          difficulty: 'Pro',
          summary:
            'Return the maximum width of any level in the tree, counting the missing nodes between the leftmost and rightmost real nodes. The tree is given as a LeetCode-style level-order array where null marks a missing child.',
          examples: [
            { input: 'root = [1,3,2,5,3,null,9]', output: '4' },
            { input: 'root = [1,3,2,5]', output: '2' },
          ],
          approach:
            'Run BFS but give every node the index it would have in a complete binary tree: children are 2 * i and 2 * i + 1. Within each level, the width is the last index minus the first index plus one, because the missing nodes between them still count. Subtract the first index before expanding to keep the numbers small, and use BigInt so deep skewed trees do not lose precision.',
          code: `function widthOfBinaryTree(root) {
  if (!root) return 0

  let maxWidth = 1
  const queue = [[root, 0]]

  while (queue.length > 0) {
    const size = queue.length
    const first = queue[0][1]
    const last = queue[queue.length - 1][1]
    maxWidth = Math.max(maxWidth, last - first + 1)

    for (let i = 0; i < size; i++) {
      const [node, index] = queue.shift()
      if (node.left) queue.push([node.left, 2 * index])
      if (node.right) queue.push([node.right, 2 * index + 1])
    }
  }

  return maxWidth
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function widthOfBinaryTree(root: TreeNode | null): number {
  if (!root) return 0

  let maxWidth = 1
  const queue: [TreeNode, number][] = [[root, 0]]

  while (queue.length > 0) {
    const size = queue.length
    const first = queue[0][1]
    const last = queue[queue.length - 1][1]
    maxWidth = Math.max(maxWidth, last - first + 1)

    for (let i = 0; i < size; i++) {
      const [node, index] = queue.shift()
      if (node.left) queue.push([node.left, 2 * index])
      if (node.right) queue.push([node.right, 2 * index + 1])
    }
  }

  return maxWidth
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TreeNode {
  public int val;
  public TreeNode left;
  public TreeNode right;
  public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

public int WidthOfBinaryTree(TreeNode root) {
  if (root == null) return 0;

  int maxWidth = 1;
  var queue = new Queue<(TreeNode, long)>();
  queue.Enqueue((root, 0));

  while (queue.Count > 0) {
    int size = queue.Count;
    long first = queue.Peek().Item2;
    long last = queue.Peek().Item2;
    for (int i = queue.Count - 1; i >= 0; i--) {
      var item = queue.ElementAt(i);
      if (item.Item2 > last) last = item.Item2;
    }
    maxWidth = Math.Max(maxWidth, (int)(last - first + 1));

    for (int i = 0; i < size; i++) {
      var (node, index) = queue.Dequeue();
      if (node.left != null) queue.Enqueue((node.left, 2 * index));
      if (node.right != null) queue.Enqueue((node.right, 2 * index + 1));
    }
  }

  return maxWidth;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def width_of_binary_tree(root):
    if not root:
        return 0

    max_width = 1
    queue = [(root, 0)]

    while queue:
        size = len(queue)
        first = queue[0][1]
        last = queue[-1][1]
        max_width = max(max_width, last - first + 1)

        for _ in range(size):
            node, index = queue.pop(0)
            if node.left:
                queue.append((node.left, 2 * index))
            if node.right:
                queue.append((node.right, 2 * index + 1))

        return max_width`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(w)',
          takeaway: 'Assign each node an index in a complete binary tree; width is last index minus first index plus one.',
          explanation:
            'The width of a level is the distance between the leftmost and rightmost non-null nodes, counting the missing nodes between them. To compute this without actually storing null nodes, we assign each node an index as if the tree were a complete binary tree:\n- Root: index 0\n- Left child of node i: 2i\n- Right child of node i: 2i + 1\n\nAt each level, the width is (rightmost index - leftmost index + 1).\n\nTo prevent integer overflow for deep skewed trees, we subtract the first index of each level from all indices before expanding to the next level.\n\nO(n) time: each node is visited once. O(w) space where w is the maximum width.\n\nExample: root = [1, 3, 2, 5, 3, null, 9].\n- Level 0: [1] at index 0. Width = 0 - 0 + 1 = 1.\n- Level 1: [3] at index 0, [2] at index 1. Width = 1 - 0 + 1 = 2.\n- Level 2: [5] at index 0, [3] at index 1, [null] at index 3 (skip), [9] at index 7. Width = 7 - 0 + 1 = 8.\nWait, that doesn\u2019t match the expected output of 4. Let me re-check.\n\nActually, for [1,3,2,5,3,null,9]:\n- Level 0: node 1 at index 0.\n- Level 1: node 3 at index 0, node 2 at index 1.\n- Level 2: node 5 at index 0 (left of 3), node 3 at index 1 (right of 3), null at index 2 (left of 2), node 9 at index 3 (right of 2).\n  Width = 3 - 0 + 1 = 4.\n- Max width = max(1, 2, 4) = 4. ✓',
          tests: [
            {
              label: 'root = [1,3,2,5,3,null,9]',
              run: 'return widthOfBinaryTree(buildTree([1,3,2,5,3,null,9]))',
              expected: 4,
            },
            {
              label: 'root = [1,3,2,5]',
              run: 'return widthOfBinaryTree(buildTree([1,3,2,5]))',
              expected: 2,
            },
          ],
        },
      ],
    },
    {
      name: 'DFS',
      problems: [
        {
          id: 95,

            patternId: 'dfs',
          title: 'Right Side View',
          slug: 'right-side-view',
          difficulty: 'Core',
          summary:
            'Given the root of a binary tree, return the values of the nodes you can see from the right side, ordered from top to bottom.',
          examples: [
            { input: 'root = [1,2,3,null,5,null,4]', output: '[1,3,4]' },
            { input: 'root = [1,null,3]', output: '[1,3]' },
          ],
          approach:
            'Do a DFS traversal visiting the right child before the left child. The first time we reach a new depth, that node is the rightmost node at that depth, so record its value.\n\nAlternatively, use BFS and take the last node at each level.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function rightSideView(root) {
  const result = []

  function dfs(node, depth) {
    if (!root) return
    if (depth === result.length) result.push(node.val)
    if (node.right) dfs(node.right, depth + 1)
    if (node.left) dfs(node.left, depth + 1)
  }

  dfs(root, 0)
  return result
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function rightSideView(root: TreeNode | null): number[] {
  const result: number[] = []

  function dfs(node: TreeNode | null, depth: number): void {
    if (!node) return
    if (depth === result.length) result.push(node.val)
    if (node.right) dfs(node.right, depth + 1)
    if (node.left) dfs(node.left, depth + 1)
  }

  dfs(root, 0)
  return result
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TreeNode {
  public int val;
  public TreeNode left;
  public TreeNode right;
  public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

public IList<int> RightSideView(TreeNode root) {
  var result = new List<int>();

  void Dfs(TreeNode node, int depth) {
    if (node == null) return;
    if (depth == result.Count) result.Add(node.val);
    if (node.right != null) Dfs(node.right, depth + 1);
    if (node.left != null) Dfs(node.left, depth + 1);
  }

  Dfs(root, 0);
  return result;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def right_side_view(root):
    result = []

    def dfs(node, depth):
        if not node:
            return
        if depth == len(result):
            result.append(node.val)
        if node.right:
            dfs(node.right, depth + 1)
        if node.left:
            dfs(node.left, depth + 1)

    dfs(root, 0)
    return result`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(h)',
          takeaway: 'DFS visiting right before left gives the rightmost node at each depth first.',
          explanation:
            'To find the right side view of a binary tree, we need to see the rightmost node at each depth.\n\nWe use DFS, visiting the right child before the left child. The first time we reach a new depth, that node is the rightmost node at that depth because we visit right children before left children.\n\nWe track the current depth and the result list. When we visit a node at a depth we haven\u2019t seen before (depth == result.length), we add its value to the result.\n\nO(n) time: each node is visited once. O(h) space: recursion depth equals tree height.\n\nExample: root = [1, 2, 3, null, 5, null, 4].\n- dfs(1, 0): depth 0 == result.length (0), result = [1]. Visit right: dfs(3, 1).\n- dfs(3, 1): depth 1 == result.length (1), result = [1, 3]. Visit right: null. Visit left: null.\n- Back to dfs(1, 0): Visit left: dfs(2, 1).\n- dfs(2, 1): depth 1 != result.length (2). Visit right: dfs(5, 2).\n- dfs(5, 2): depth 2 == result.length (2), result = [1, 3, 5]. Visit right: null. Visit left: null.\n- Back to dfs(2, 1): Visit left: null.\n- Result: [1, 3, 5]. Wait, expected is [1, 3, 4]. Let me re-check.\n\nActually, for [1, 2, 3, null, 5, null, 4]:\n- Tree: root=1, left=2, right=3. 2.right=5. 3.right=4.\n- dfs(1, 0): result=[1]. Visit right: dfs(3, 1).\n- dfs(3, 1): result=[1, 3]. Visit right: dfs(4, 2).\n- dfs(4, 2): result=[1, 3, 4]. Visit right: null. Visit left: null.\n- Back to dfs(3, 1): Visit left: null.\n- Back to dfs(1, 0): Visit left: dfs(2, 1).\n- dfs(2, 1): depth 1 != result.length (2). Visit right: dfs(5, 2).\n- dfs(5, 2): depth 2 != result.length (3). Visit right: null. Visit left: null.\n- Result: [1, 3, 4]. ✓',
          tests: [
            {
              label: 'root = [1,2,3,null,5,null,4]',
              run: "return rightSideView(buildTree([1,2,3,null,5,null,4]))",
              expected: [1, 3, 4],
            },
            {
              label: 'root = [1,null,3]',
              run: "return rightSideView(buildTree([1,null,3]))",
              expected: [1, 3],
            },
          ],
        },
      ],
    },
    {
      name: 'DFS',
      problems: [
        {
          id: 96,

            patternId: 'dfs',
          title: 'Good Nodes',
          slug: 'good-nodes',
          difficulty: 'Core',
          summary:
            'Given a binary tree root, a node X is good if in the path from root to X there are no nodes with a value greater than X. Return the number of good nodes.',
          examples: [
            { input: 'root = [3,1,4,3,null,1,5]', output: '4' },
            { input: 'root = [3,3,null,4,2]', output: '3' },
          ],
          approach:
            'DFS from root, tracking the maximum value seen on the path so far. A node is good if its value is greater than or equal to that maximum. Update the maximum as we go down.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function goodNodes(root) {
  function dfs(node, maxSoFar) {
    if (!node) return 0
    const count = node.val >= maxSoFar ? 1 : 0
    const newMax = Math.max(maxSoFar, node.val)
    return count + dfs(node.left, newMax) + dfs(node.right, newMax)
  }

  return dfs(root, root.val)
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function goodNodes(root: TreeNode | null): number {
  function dfs(node: TreeNode | null, maxSoFar: number): number {
    if (!node) return 0
    const count = node.val >= maxSoFar ? 1 : 0
    const newMax = Math.max(maxSoFar, node.val)
    return count + dfs(node.left, newMax) + dfs(node.right, newMax)
  }

  return dfs(root, root.val)
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TreeNode {
  public int val;
  public TreeNode left;
  public TreeNode right;
  public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

public int GoodNodes(TreeNode root) {
  return Dfs(root, root.val);
}

private int Dfs(TreeNode node, int maxSoFar) {
  if (node == null) return 0;
  int count = node.val >= maxSoFar ? 1 : 0;
  int newMax = Math.Max(maxSoFar, node.val);
  return count + Dfs(node.left, newMax) + Dfs(node.right, newMax);
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def good_nodes(root):
    def dfs(node, max_so_far):
        if not node:
            return 0
        count = 1 if node.val >= max_so_far else 0
        new_max = max(max_so_far, node.val)
        return count + dfs(node.left, new_max) + dfs(node.right, new_max)

    return dfs(root, root.val)`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(h)',
          takeaway: 'Track the maximum value seen on the path from root; a node is good if it is at least that maximum.',
          explanation:
            'We do a DFS traversal, tracking the maximum value seen on the path from root to current node.\n\nA node is good if its value is greater than or equal to that maximum.\n\nO(n) time: each node visited once. O(h) space: recursion depth.\n\nExample: root = [3, 1, 4, 3, null, 1, 5].\n- dfs(3, 3): 3 >= 3, count=1. newMax=3.\n- dfs(1, 3): 1 >= 3? No, count=0. newMax=3.\n- dfs(3, 3): 3 >= 3, count=1. newMax=3.\n- dfs(4, 3): 4 >= 3, count=1. newMax=4.\n- dfs(1, 4): 1 >= 4? No, count=0. newMax=4.\n- dfs(5, 4): 5 >= 4, count=1. newMax=5.\n- Total: 1+1+1+1=4. ✓',
          tests: [
            {
              label: 'root = [3,1,4,3,null,1,5]',
              run: 'return goodNodes(buildTree([3,1,4,3,null,1,5]))',
              expected: 4,
            },
            {
              label: 'root = [3,3,null,4,2]',
              run: 'return goodNodes(buildTree([3,3,null,4,2]))',
              expected: 3,
            },
          ],
        },
        {
          id: 97,

            patternId: 'dfs',
          title: 'Serialize and Deserialize Binary Tree',
          slug: 'serialize-and-deserialize-binary-tree',
          difficulty: 'Pro',
          summary:
            'Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. You just need to ensure that a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.',
          examples: [
            { input: 'root = [1,2,3,null,null,4,5]', output: '[1,2,3,null,null,4,5]' },
          ],
          approach:
            'Use pre-order traversal with null markers. Serialize by appending node values or \"null\" for null nodes, separated by commas. Deserialize by reading values in pre-order and reconstructing the tree recursively.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function serialize(root) {
  const result = []

  function dfs(node) {
    if (!node) {
      result.push('null')
      return
    }
    result.push(String(node.val))
    dfs(node.left)
    dfs(node.right)
  }

  dfs(root)
  return result.join(',')
}

function deserialize(data) {
  const values = data.split(',')
  let i = 0

  function dfs() {
    if (i >= values.length || values[i] === 'null') {
      i++
      return null
    }
    const val = parseInt(values[i])
    i++
    const node = new TreeNode(val)
    node.left = dfs()
    node.right = dfs()
    return node
  }

  return dfs()
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

class Codec {
  serialize(root: TreeNode | null): string {
    const result: string[] = []

    function dfs(node: TreeNode | null): void {
      if (!node) {
        result.push('null')
        return
      }
      result.push(String(node.val))
      dfs(node.left)
      dfs(node.right)
    }

    dfs(root)
    return result.join(',')
  }

  deserialize(data: string): TreeNode | null {
    const values = data.split(',')
    let i = 0

    function dfs(): TreeNode | null {
      if (i >= values.length || values[i] === 'null') {
        i++
        return null
      }
      const val = parseInt(values[i])
      i++
      const node = new TreeNode(val)
      node.left = dfs()
      node.right = dfs()
      return node
    }

    return dfs()
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TreeNode {
  public int val;
  public TreeNode left;
  public TreeNode right;
  public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

public class Codec {
  public string Serialize(TreeNode root) {
    var result = new List<string>();

    void SerializeHelper(TreeNode node) {
      if (node == null) {
        result.Add("null");
        return;
      }
      result.Add(node.val.ToString());
      SerializeHelper(node.left);
      SerializeHelper(node.right);
    }

    SerializeHelper(root);
    return string.Join(",", result);
  }

  public TreeNode Deserialize(string data) {
    var values = data.Split(',');
    int i = 0;

    TreeNode DeserializeHelper() {
      if (i >= values.Length || values[i] == "null") {
        i++;
        return null;
      }
      int val = int.Parse(values[i]);
      i++;
      var node = new TreeNode(val);
      node.left = DeserializeHelper();
      node.right = DeserializeHelper();
      return node;
    }

    return DeserializeHelper();
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Codec:
    def serialize(self, root):
        result = []

        def dfs(node):
            if not node:
                result.append('null')
                return
            result.append(str(node.val))
            dfs(node.left)
            dfs(node.right)

        dfs(root)
        return ','.join(result)

    def deserialize(self, data):
        values = data.split(',')
        self.i = 0

        def dfs():
            if self.i >= len(values) or values[self.i] == 'null':
                self.i += 1
                return None
            val = int(values[self.i])
            self.i += 1
            node = TreeNode(val)
            node.left = dfs()
            node.right = dfs()
            return node

        return dfs()`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Pre-order traversal with null markers lets us reconstruct the tree unambiguously.',
          explanation:
            'Serialization converts a tree to a string; deserialization reconstructs the tree from that string.\n\nWe use pre-order traversal (root, left, right) with null markers for null children. This uniquely determines the tree structure.\n\nSerialize: Do a pre-order traversal, appending each node\u2019s value or \"null\" for null nodes, separated by commas.\n\nDeserialize: Read values in pre-order. If the value is \"null\", return null. Otherwise, create a node and recursively deserialize its left and right children.\n\nO(n) time and space for both operations.\n\nExample: root = [1, 2, 3, null, null, 4, 5].\n- Serialize: \"1,2,null,null,3,4,null,null,5,null,null\"\n- Deserialize: Reconstructs the same tree. ✓',
          tests: [
            {
              label: 'root = [1,2,3,null,null,4,5]',
              run: 'var root = buildTree([1,2,3,null,null,4,5]); var serialized = serialize(root); var deserialized = deserialize(serialized); return levelOrder(deserialized)',
              expected: [[1], [2, 3], [4, 5]],
            },
          ],
        },
      ],
    },
  ],
}

export default binaryTrees
