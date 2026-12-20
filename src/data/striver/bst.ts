import type { StriverModule } from '../../types'

const bst: StriverModule = {
  id: 'bst',
  name: 'Binary Search Trees',
  emoji: '🔎',
  blurb: 'Use sorted order to search, insert, delete and validate in O(h).',
  patterns: [
    {
      name: 'Insertion',
        description: "In a Binary Search Tree, every left descendant is smaller and every right descendant is larger. To insert, walk down comparing the value with each node, going left for smaller and right for larger, until a null child is reached — that is the insertion point.",
        keyConcepts: ["BST ordering property","Recursive descent","O(h) time where h = height","Null child is insertion point"],
      problems: [
        {
          id: 108,
          title: 'Insert a given node in BST',
          slug: 'insert-a-given-node-in-bst',
          difficulty: 'Core',
          summary:
            'Insert a value into a BST and return the root of the updated tree as a LeetCode-style level-order array where null marks a missing child. The input tree uses the same level-order array convention.',
          examples: [
            { input: 'root = [4,2,7,1,3], val = 5', output: '[4,2,7,1,3,5]' },
            { input: 'root = [4,2,7], val = 5', output: '[4,2,7,null,null,5]' },
          ],
          approach:
            'Walk down the tree comparing the value with each node. Smaller values belong somewhere in the left subtree and larger values in the right subtree. When a null child is reached, that empty spot is the correct place for the new node. Reattaching the returned subtree keeps the BST ordering valid.',
          code: `class TreeNode {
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

function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
  if (!root) return new TreeNode(val)

  if (val < root.val) {
    root.left = insertIntoBST(root.left, val)
  } else {
    root.right = insertIntoBST(root.right, val)
  }

  return root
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

public TreeNode InsertIntoBST(TreeNode root, int val) {
  if (root == null) return new TreeNode(val);

  if (val < root.val) {
    root.left = InsertIntoBST(root.left, val);
  } else {
    root.right = InsertIntoBST(root.right, val);
  }

  return root;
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

def insert_into_bst(root, val):
    if not root:
        return TreeNode(val)

    if val < root.val:
        root.left = insert_into_bst(root.left, val)
    else:
        root.right = insert_into_bst(root.right, val)

    return root`,
              runnable: false,
            },
          ],
          time: 'O(h)',
          space: 'O(h)',
          takeaway: 'Follow the BST comparisons until a null child becomes the new leaf.',
          explanation:
            'To insert a value into a BST, we walk down the tree comparing the value with each node. If the value is less than the current node, we go left; otherwise, we go right. When we reach a null child, that is where the new node goes.\n\nWe recursively descend the tree. At each node, we compare val with node.val:\n- If val < node.val: go left\n- If val >= node.val: go right\n\nWhen we find a null child, we create a new node there. The recursive calls rebuild the path from the insertion point back to the root, maintaining the BST property.\n\nO(h) time where h is the height of the tree. O(h) space for the recursion stack.\n\nExample: root = [4,2,7,1,3], val = 5.\n- Start at 4. 5 > 4, go right to 7.\n- 5 < 7, go left to null.\n- Insert 5 as left child of 7.\n- Result: [4,2,7,1,3,5]. ✓',
          tests: [
            {
              label: 'root = [4,2,7,1,3], val = 5',
              run: 'return treeToArray(insertIntoBST(buildTree([4,2,7,1,3]), 5))',
              expected: [4, 2, 7, 1, 3, 5],
            },
            {
              label: 'root = [4,2,7], val = 5',
              run: 'return treeToArray(insertIntoBST(buildTree([4,2,7]), 5))',
              expected: [4, 2, 7, null, null, 5],
            },
            {
              label: 'insert into an empty tree',
              run: 'return treeToArray(insertIntoBST(buildTree([]), 5))',
              expected: [5],
            },
          ],
        },
        {
          id: 109,
          title: 'LCA in BST',
          slug: 'lca-in-bst',
          difficulty: 'Core',
          summary:
            'Given two nodes p and q in a BST, return their lowest common ancestor. The tree is given as a LeetCode-style level-order array where null marks a missing child.',
          examples: [
            {
              input: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8',
              output: '6',
            },
            {
              input: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4',
              output: '2',
            },
          ],
          approach:
            'Start at the root and compare p and q with the current value. If both are smaller, the LCA must be in the left subtree; if both are larger, it must be in the right subtree. The first node whose value lies between them, including equality, is the split point and therefore the lowest common ancestor. No backtracking is needed because the BST ordering points in one direction.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function lowestCommonAncestor(root, p, q) {
  let current = root

  while (current) {
    if (p.val < current.val && q.val < current.val) {
      current = current.left
    } else if (p.val > current.val && q.val > current.val) {
      current = current.right
    } else {
      return current
    }
  }

  return null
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

function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
  let current: TreeNode | null = root

  while (current) {
    if (p.val < current.val && q.val < current.val) {
      current = current.left
    } else if (p.val > current.val && q.val > current.val) {
      current = current.right
    } else {
      return current
    }
  }

  return null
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

public TreeNode LowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
  TreeNode current = root;

  while (current != null) {
    if (p.val < current.val && q.val < current.val) {
      current = current.left;
    } else if (p.val > current.val && q.val > current.val) {
      current = current.right;
    } else {
      return current;
    }
  }

  return null;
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

def lowest_common_ancestor(root, p, q):
    current = root

    while current:
        if p.val < current.val and q.val < current.val:
            current = current.left
        elif p.val > current.val and q.val > current.val:
            current = current.right
        else:
            return current

    return None`,
              runnable: false,
            },
          ],
          time: 'O(h)',
          space: 'O(1)',
          takeaway: 'The first node that sits between p and q is the BST split point and the LCA.',
          explanation:
            'The key insight for BST LCA is that we can decide which way to go at each node without exploring both subtrees.\n\nStarting at the root:\n- If both p and q are smaller than current, the LCA must be in the left subtree (both values are on the left).\n- If both p and q are larger than current, the LCA must be in the right subtree (both values are on the right).\n- Otherwise, current is between p and q (or equal to one of them), so current is the LCA.\n\nThis works because in a BST, all values in the left subtree are smaller than the root, and all values in the right subtree are larger.\n\nO(h) time where h is the height of the tree. O(1) extra space.\n\nExample: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4.\n- Start at 6. p=2 < 6 and q=4 < 6, go left to 2.\n- At 2: p=2 == 2 and q=4 > 2. Current is between them (or equal), so return 2. ✓',
          tests: [
            {
              label: 'p = 2, q = 8',
              run: 'return lowestCommonAncestor(buildTree([6,2,8,0,4,7,9,null,null,3,5]), { val: 2 }, { val: 8 }).val',
              expected: 6,
            },
            {
              label: 'p = 2, q = 4',
              run: 'return lowestCommonAncestor(buildTree([6,2,8,0,4,7,9,null,null,3,5]), { val: 2 }, { val: 4 }).val',
              expected: 2,
            },
            {
              label: 'p = 3, q = 5 split at 4',
              run: 'return lowestCommonAncestor(buildTree([6,2,8,0,4,7,9,null,null,3,5]), { val: 3 }, { val: 5 }).val',
              expected: 4,
            },
          ],
        },
        {
          id: 110,
          title: 'Delete a node in BST',
          slug: 'delete-a-node-in-bst',
          difficulty: 'Core',
          summary:
            'Delete a node with the given key from a BST and return the updated root as a LeetCode-style level-order array where null marks a missing child. The input tree uses the same level-order array convention.',
          examples: [
            {
              input: 'root = [5,3,6,2,4,null,7], key = 3',
              output: '[5,4,6,2,null,null,7]',
            },
            {
              input: 'root = [5,3,6,2,4,null,7], key = 0',
              output: '[5,3,6,2,4,null,7]',
            },
          ],
          approach:
            'Search for the key using normal BST navigation. A node with zero or one child is replaced by its only child, which removes it cleanly. A node with two children cannot be removed directly, so copy the value of its inorder successor, the smallest node in the right subtree, and then delete that successor. The successor has no left child, so the second deletion is the easy case.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function deleteNode(root, key) {
  if (!root) return null

  if (key < root.val) {
    root.left = deleteNode(root.left, key)
  } else if (key > root.val) {
    root.right = deleteNode(root.right, key)
  } else {
    if (!root.left) return root.right
    if (!root.right) return root.left

    let successor = root.right
    while (successor.left) successor = successor.left

    root.val = successor.val
    root.right = deleteNode(root.right, successor.val)
  }

  return root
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

function deleteNode(root: TreeNode | null, key: number): TreeNode | null {
  if (!root) return null

  if (key < root.val) {
    root.left = deleteNode(root.left, key)
  } else if (key > root.val) {
    root.right = deleteNode(root.right, key)
  } else {
    if (!root.left) return root.right
    if (!root.right) return root.left

    let successor = root.right
    while (successor.left) successor = successor.left

    root.val = successor.val
    root.right = deleteNode(root.right, successor.val)
  }

  return root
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

public TreeNode DeleteNode(TreeNode root, int key) {
  if (root == null) return null;

  if (key < root.val) {
    root.left = DeleteNode(root.left, key);
  } else if (key > root.val) {
    root.right = DeleteNode(root.right, key);
  } else {
    if (root.left == null) return root.right;
    if (root.right == null) return root.left;

    TreeNode successor = root.right;
    while (successor.left != null) successor = successor.left;

    root.val = successor.val;
    root.right = DeleteNode(root.right, successor.val);
  }

  return root;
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

def delete_node(root, key):
    if not root:
        return None

    if key < root.val:
        root.left = delete_node(root.left, key)
    elif key > root.val:
        root.right = delete_node(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left

        successor = root.right
        while successor.left:
            successor = successor.left

        root.val = successor.val
        root.right = delete_node(root.right, successor.val)

    return root`,
              runnable: false,
            },
          ],
          time: 'O(h)',
          space: 'O(h)',
          takeaway: 'With two children, copy the inorder successor into the node and delete the successor instead.',
          explanation:
            'Deleting a node from a BST has three cases:\n1. Node is a leaf: simply remove it.\n2. Node has one child: replace it with its only child.\n3. Node has two children: find the inorder successor (smallest value in the right subtree), copy its value to the current node, then delete the successor from the right subtree.\n\nThe successor is guaranteed to have no left child (otherwise it wouldnt be the smallest), so deleting it is easy.\n\nO(h) time where h is the height. O(h) space for recursion.\n\nExample: root = [5,3,6,2,4,null,7], key = 3.\n- Find 3 at root.left.\n- 3 has two children (2 and 4).\n- Find successor: smallest in right subtree of 3 is 4.\n- Copy 4 to replace 3: node.val = 4.\n- Delete 4 from right subtree: 3.right = deleteNode(3.right, 4).\n- Result: [5,4,6,2,null,null,7]. ✓',
          tests: [
            {
              label: 'delete 3 from [5,3,6,2,4,null,7]',
              run: 'return treeToArray(deleteNode(buildTree([5,3,6,2,4,null,7]), 3))',
              expected: [5, 4, 6, 2, null, null, 7],
            },
            {
              label: 'key not present leaves the tree unchanged',
              run: 'return treeToArray(deleteNode(buildTree([5,3,6,2,4,null,7]), 0))',
              expected: [5, 3, 6, 2, 4, null, 7],
            },
            {
              label: 'delete the root that has two children',
              run: 'return treeToArray(deleteNode(buildTree([5,3,6,2,4,null,7]), 5))',
              expected: [6, 3, 7, 2, 4],
            },
          ],
        },
        {
          id: 111,
          title: 'Inorder successor and predecessor in BST',
          slug: 'inorder-successor-and-predecessor-in-bst',
          difficulty: 'Core',
          summary:
            'Return the inorder predecessor and successor of a given key in a BST. The tree is given as a LeetCode-style level-order array where null marks a missing child.',
          examples: [
            {
              input: 'root = [5,3,7,2,4,6,8], key = 4',
              output: '{ predecessor: 3, successor: 5 }',
            },
            {
              input: 'root = [5,3,7,2,4,6,8], key = 8',
              output: '{ predecessor: 7, successor: null }',
            },
          ],
          approach:
            'Walk from the root while keeping the best candidate on each side. When the key is larger than the current value, the current node is a possible predecessor and the search moves right. When the key is smaller, the current node is a possible successor and the search moves left. If the key is found, the predecessor is the rightmost node in its left subtree and the successor is the leftmost node in its right subtree.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function inorderPredecessorSuccessor(root, key) {
  let predecessor = null
  let successor = null
  let current = root

  while (current) {
    if (key < current.val) {
      successor = current
      current = current.left
    } else if (key > current.val) {
      predecessor = current
      current = current.right
    } else {
      let left = current.left
      while (left && left.right) left = left.right

      let right = current.right
      while (right && right.left) right = right.left

      if (left) predecessor = left
      if (right) successor = right
      break
    }
  }

  return {
    predecessor: predecessor ? predecessor.val : null,
    successor: successor ? successor.val : null,
  }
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

function inorderPredecessorSuccessor(root: TreeNode | null, key: number): { predecessor: number | null; successor: number | null } {
  let predecessor: TreeNode | null = null
  let successor: TreeNode | null = null
  let current: TreeNode | null = root

  while (current) {
    if (key < current.val) {
      successor = current
      current = current.left
    } else if (key > current.val) {
      predecessor = current
      current = current.right
    } else {
      let left = current.left
      while (left && left.right) left = left.right

      let right = current.right
      while (right && right.left) right = right.left

      if (left) predecessor = left
      if (right) successor = right
      break
    }
  }

  return {
    predecessor: predecessor ? predecessor.val : null,
    successor: successor ? successor.val : null,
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

public class Result {
  public int? predecessor;
  public int? successor;
  public TreeNode predecessorNode;
  public TreeNode successorNode;

  public Result(TreeNode predecessorNode, TreeNode successorNode) {
    this.predecessor = predecessorNode?.val;
    this.successor = successorNode?.val;
    this.predecessorNode = predecessorNode;
    this.successorNode = successorNode;
  }
}

public (int?, int?) InorderPredecessorSuccessor(TreeNode root, int key) {
  TreeNode predecessor = null;
  TreeNode successor = null;
  TreeNode current = root;

  while (current != null) {
    if (key < current.val) {
      successor = current;
      current = current.left;
    } else if (key > current.val) {
      predecessor = current;
      current = current.right;
    } else {
      TreeNode left = current.left;
      while (left != null && left.right != null) left = left.right;

      TreeNode right = current.right;
      while (right != null && right.left != null) right = right.left;

      predecessor = left;
      successor = right;
      break;
    }
  }

  return (predecessor?.val, successor?.val);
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

def inorder_predecessor_successor(root, key):
    predecessor = None
    successor = None
    current = root

    while current:
        if key < current.val:
            successor = current
            current = current.left
        elif key > current.val:
            predecessor = current
            current = current.right
        else:
            left = current.left
            while left and left.right:
                left = left.right

            right = current.right
            while right and right.left:
                right = right.left

            predecessor = left
            successor = right
            break

    return (predecessor.val if predecessor else None,
            successor.val if successor else None)`,
              runnable: false,
            },
          ],
          time: 'O(h)',
          space: 'O(1)',
          takeaway: 'Ancestors give the closest candidates; a found node\u2019s subtrees refine them.',
          explanation:
            'To find the predecessor and successor of a key in a BST without parent pointers:\n\n1. Walk from the root.\n2. If current.val > key: current could be a successor (it\u2019s larger than key). Move left to find a closer value.\n3. If current.val < key: current could be a predecessor (it\u2019s smaller than key). Move right to find a closer value.\n4. If current.val == key: the predecessor is the rightmost node in the left subtree, and the successor is the leftmost node in the right subtree.\n\nIf the key is not found, the last node that was smaller (predecessor) and the last node that was larger (successor) during the walk are the answers.\n\nO(h) time where h is the height. O(1) space.\n\nExample: root = [5,3,7,2,4,6,8], key = 4.\n- Start at 5. 4 < 5, successor = 5, go left to 3.\n- At 3. 4 > 3, predecessor = 3, go right to 4.\n- At 4. Found! Left subtree is empty, right subtree is empty.\n- Predecessor = 3, Successor = 5. ✓',
          tests: [
            {
              label: 'key = 4',
              run: 'return inorderPredecessorSuccessor(buildTree([5,3,7,2,4,6,8]), 4)',
              expected: { predecessor: 3, successor: 5 },
            },
            {
              label: 'key = 8 has no successor',
              run: 'return inorderPredecessorSuccessor(buildTree([5,3,7,2,4,6,8]), 8)',
              expected: { predecessor: 7, successor: null },
            },
            {
              label: 'key = 1 is below every node',
              run: 'return inorderPredecessorSuccessor(buildTree([5,3,7,2,4,6,8]), 1)',
              expected: { predecessor: null, successor: 2 },
            },
          ],
        },
        {
          id: 112,
          title: 'Kth Smallest and Largest element in BST',
          slug: 'kth-smallest-and-largest-element-in-bst',
          difficulty: 'Core',
          summary:
            'Return the k-th smallest and k-th largest values in a BST as a two-element array. The tree is given as a LeetCode-style level-order array where null marks a missing child.',
          examples: [
            { input: 'root = [5,3,7,2,4,6,8], k = 3', output: '[4,6]' },
            { input: 'root = [3,1,4,null,2], k = 1', output: '[1,4]' },
          ],
          approach:
            'An inorder traversal of a BST produces values in ascending order. Collect the values once, then the k-th smallest is at index k-1. The k-th largest is the same distance from the other end, at index length-k. This is simpler than two separate traversals and uses O(n) extra space for the list.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function kthSmallestLargest(root, k) {
  const values = []

  function inorder(node) {
    if (!node) return
    inorder(node.left)
    values.push(node.val)
    inorder(node.right)
  }

  inorder(root)

  return [values[k - 1], values[values.length - k]]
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

function kthSmallestLargest(root: TreeNode | null, k: number): number[] {
  const values: number[] = []

  function inorder(node: TreeNode | null): void {
    if (!node) return
    inorder(node.left)
    values.push(node.val)
    inorder(node.right)
  }

  inorder(root)

  return [values[k - 1], values[values.length - k]]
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

public int[] KthSmallestLargest(TreeNode root, int k) {
  var values = new List<int>();

  void Inorder(TreeNode node) {
    if (node == null) return;
    Inorder(node.left);
    values.Add(node.val);
    Inorder(node.right);
  }

  Inorder(root);

  return new int[] { values[k - 1], values[values.Count - k] };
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

def kth_smallest_largest(root, k):
    values = []

    def inorder(node):
        if not node:
            return
        inorder(node.left)
        values.append(node.val)
        inorder(node.right)

    inorder(root)

    return [values[k - 1], values[len(values) - k]]`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'Inorder is sorted order — the k-th smallest and k-th largest are mirror indexes.',
          explanation:
            'An inorder traversal of a BST visits nodes in ascending order. So we can collect all values in sorted order, then index directly.\n\nThe k-th smallest is at index k-1 (0-indexed).\nThe k-th largest is at index len(values) - k.\n\nO(n) time for the traversal, O(n) space for the array.\n\nExample: root = [5,3,7,2,4,6,8], k = 3.\n- Inorder: [2,3,4,5,6,7,8]\n- k-th smallest (k=3): values[2] = 4\n- k-th largest (k=3): values[7-3] = values[4] = 6\n- Result: [4, 6]. ✓',
          tests: [
            {
              label: 'root = [5,3,7,2,4,6,8], k = 3',
              run: 'return kthSmallestLargest(buildTree([5,3,7,2,4,6,8]), 3)',
              expected: [4, 6],
            },
            {
              label: 'root = [3,1,4,null,2], k = 1',
              run: 'return kthSmallestLargest(buildTree([3,1,4,null,2]), 1)',
              expected: [1, 4],
            },
            {
              label: 'k = n picks the extremes',
              run: 'return kthSmallestLargest(buildTree([5,3,7,2,4,6,8]), 7)',
              expected: [8, 2],
            },
          ],
        },
        {
          id: 113,
          title: 'Check if a tree is a BST or not',
          slug: 'check-if-a-tree-is-a-bst-or-not',
          difficulty: 'Core',
          summary:
            'Return true if the tree is a valid BST and false otherwise. The tree is given as a LeetCode-style level-order array where null marks a missing child.',
          examples: [
            {
              input: 'root = [5,1,4,null,null,3,6]',
              output: 'false',
            },
            {
              input: 'root = [2,1,3]',
              output: 'true',
            },
          ],
          approach:
            'A valid BST requires every node to be greater than all values in its left subtree and smaller than all values in its right subtree, not just its immediate parent. Pass an allowed low and high bound down the recursion and tighten the range as you move. A node outside its range is invalid. Null nodes are valid by definition.',
          code: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

function isValidBST(root) {
  function validate(node, low, high) {
    if (!node) return true
    if (node.val <= low || node.val >= high) return false

    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    )
  }

  return validate(root, -Infinity, Infinity)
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

function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, low: number, high: number): boolean {
    if (!node) return true
    if (node.val <= low || node.val >= high) return false

    return (
      validate(node.left, low, node.val) &&
      validate(node.right, node.val, high)
    )
  }

  return validate(root, -Infinity, Infinity)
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

public bool IsValidBST(TreeNode root) {
  return Validate(root, long.MinValue, long.MaxValue);
}

private bool Validate(TreeNode node, long low, long high) {
  if (node == null) return true;
  if (node.val <= low || node.val >= high) return false;

  return Validate(node.left, low, node.val) &&
         Validate(node.right, node.val, high);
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

def is_valid_bst(root):
    def validate(node, low, high):
        if not node:
            return True
        if node.val <= low or node.val >= high:
            return False
        return validate(node.left, low, node.val) and validate(node.right, node.val, high)

    return validate(root, float('-inf'), float('inf'))`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(h)',
          takeaway: 'Bounds beat parent checks: every node must fit the whole ancestor range.',
          explanation:
            'A common mistake is to only check that node.val > node.left.val and node.val < node.right.val. This is not sufficient because a node in the left subtree must be less than ALL its ancestors, not just its parent.\n\nInstead, pass down a valid range (low, high) as we recurse:\n- Left child: new high = parent.val\n- Right child: new low = parent.val\n- A node is valid if low < node.val < high.\n\nO(n) time: each node visited once. O(h) space for recursion.\n\nExample: root = [5,1,4,null,null,3,6].\n- Root 5: range (-inf, inf). Valid.\n- Left child 3: range (-inf, 5). 3 < 5, valid.\n- Right child of 3 is 4: range (-inf, 5). But we need to check: 4 > 3 (parent) AND 4 < 5 (grandparent). Valid.\n- Right child of root is 6: range (5, inf). 6 > 5, valid.\n- Left child of 6 is 3: range (5, inf). 3 < 5, INVALID!\n- Return false. ✓',
          tests: [
            {
              label: 'root = [5,1,4,null,null,3,6]',
              run: 'return isValidBST(buildTree([5,1,4,null,null,3,6]))',
              expected: false,
            },
            {
              label: 'root = [2,1,3]',
              run: 'return isValidBST(buildTree([2,1,3]))',
              expected: true,
            },
            {
              label: 'duplicate values are invalid',
              run: 'return isValidBST(buildTree([2,2,3]))',
              expected: false,
            },
          ],
        },
      ],
    },
  ],
}

export default bst
