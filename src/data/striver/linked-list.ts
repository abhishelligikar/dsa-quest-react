import type { StriverModule } from '../../types'

const linkedList: StriverModule = {
  id: 'linked-list',
  name: 'Linked List',
  emoji: '🔗',
  blurb: 'Pointer surgery: fast and slow pointers, reversals and rewiring.',
  patterns: [
    {
      name: 'Fast & Slow Pointers',
        description: "Two pointers move through a linked list at different speeds. The slow pointer advances one node while the fast pointer advances two. When fast reaches the end, slow is at the middle — used for cycle detection too.",
        keyConcepts: ["Slow and fast pointers","One pass","Middle node detection","Cycle detection (Floyd)","O(n) time, O(1) space"],
      problems: [
        {
          id: 50,
          title: 'Find Middle of Linked List',
          slug: 'find-middle-of-linked-list',
          difficulty: 'Basic',
          summary:
            'Given the head of a singly linked list, return its middle node. When the list has an even number of nodes, return the second middle node.',
          examples: [
            { input: 'head = [1,2,3,4,5]', output: '[3,4,5]' },
            { input: 'head = [1,2,3,4,5,6]', output: '[4,5,6]' },
          ],
          approach:
            'Start two pointers at the head: slow moves one node at a time while fast moves two. By the time fast reaches the end, slow has covered exactly half the distance, so it sits on the middle. When two nodes share the middle, this setup leaves slow on the second one, which is exactly what the problem asks for. The two pointers need only a single pass and no extra memory.',
          code: `class ListNode {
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
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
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
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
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
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def middle_node(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    return slow`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'A pointer that moves twice as fast leaves the other exactly at the middle.',
          explanation:
            'The fast and slow pointer technique is one of the most elegant patterns in linked list problems. We start both pointers at the head. On every iteration, slow advances by one node while fast advances by two nodes.\n\nBecause fast moves twice as fast as slow, when fast reaches the end of the list (fast becomes null or fast.next becomes null), slow has covered exactly half the distance. This means slow is standing on the middle node.\n\nWhen the list has an even number of nodes, there are two middle nodes. The condition `while (fast && fast.next)` makes fast stop one step past the end, which leaves slow on the second middle node — exactly what the problem asks for.\n\nEach node is visited at most once by slow and twice by fast, so the runtime is O(n). Only two pointer variables are needed, so O(1) extra space.\n\nExample: head = [1, 2, 3, 4, 5].\n- Start: slow=1, fast=1\n- Step 1: slow=2, fast=3\n- Step 2: slow=3, fast=5\n- fast.next is null, loop ends. Return slow=3. ✓',
          tests: [
            {
              label: 'head = [1,2,3,4,5]',
              run: 'return listToArray(middleNode(buildList([1,2,3,4,5])))',
              expected: [3, 4, 5],
            },
            {
              label: 'head = [1,2,3,4,5,6] returns the second middle',
              run: 'return listToArray(middleNode(buildList([1,2,3,4,5,6])))',
              expected: [4, 5, 6],
            },
            {
              label: 'head = [1]',
              run: 'return listToArray(middleNode(buildList([1])))',
              expected: [1],
            },
          ],
        },
        {
          id: 51,
          title: 'Find the intersection point of Y LL',
          slug: 'find-the-intersection-point-of-y-ll',
          difficulty: 'Core',
          summary:
            'Two singly linked lists merge into a Y shape and share a common tail. Return the first shared node, or null when the lists never meet.',
          examples: [
            {
              input: 'headA = [4,1,8,4,5], headB = [5,6,1,8,4,5], intersect at 8',
              output: '[8,4,5]',
            },
            { input: 'headA = [2,6,4], headB = [1,5]', output: 'null' },
          ],
          approach:
            'Walk one pointer down each list. When a pointer falls off the end, send it to the other list head and keep walking. Each pointer travels its own list plus the other list prefix, so both cover the same total distance and arrive at the shared node together. If the lists do not intersect, both pointers become null at the same time and the loop ends.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function getIntersectionNode(headA, headB) {
  let a = headA
  let b = headB

  while (a !== b) {
    a = a ? a.next : headB
    b = b ? b.next : headA
  }

  return a
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
  let a: ListNode | null = headA
  let b: ListNode | null = headB

  while (a !== b) {
    a = a ? a.next : headB
    b = b ? b.next : headA
  }

  return a
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode GetIntersectionNode(ListNode headA, ListNode headB) {
  ListNode a = headA;
  ListNode b = headB;

  while (a != b) {
    a = a == null ? headB : a.next;
    b = b == null ? headA : b.next;
  }

  return a;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def get_intersection_node(head_a, head_b):
    a = head_a
    b = head_b

    while a != b:
        a = a.next if a else head_b
        b = b.next if b else head_a

    return a`,
              runnable: false,
            },
          ],
          time: 'O(n + m)',
          space: 'O(1)',
          takeaway: 'Switching heads equalizes the two paths, so the pointers meet at the Y junction.',
          explanation:
            'The key insight is that if two linked lists intersect, they share the same tail from the intersection point to the end. If we walk one pointer down list A and another down list B, they will reach the end at different times if the lists have different lengths before the intersection.\n\nThe trick is to redirect each pointer to the other list head when it reaches the end of its own list. This way, each pointer travels: its own list length + the other list length before the intersection. Both pointers cover the same total distance, so they arrive at the intersection node at the same time.\n\nIf the lists do not intersect, both pointers will eventually become null after traversing both lists, and the loop condition `a !== b` becomes false when both are null.\n\nExample: A = [4, 1, 8, 4, 5], B = [5, 6, 1, 8, 4, 5], shared tail starts at node with value 8.\n- Pointer A walks A: 4, 1, 8, 4, 5, then switches to B: 5, 6, 1, 8 (arrives at intersection)\n- Pointer B walks B: 5, 6, 1, 8, 4, 5, then switches to A: 4, 1, 8 (arrives at intersection)\n- Both meet at the node with value 8. ✓',
          tests: [
            {
              label: 'headA = [4,1,8,4,5], headB = [5,6,1,8,4,5]',
              run: 'var a = buildList([4,1]); var b = buildList([5,6,1]); var shared = buildList([8,4,5]); a.next.next = shared; b.next.next.next = shared; return listToArray(getIntersectionNode(a, b))',
              expected: [8, 4, 5],
            },
            {
              label: 'headA = [2,6,4], headB = [1,5] never meet',
              run: 'return getIntersectionNode(buildList([2,6,4]), buildList([1,5]))',
              expected: null,
            },
            {
              label: 'the two lists share the same head',
              run: 'var shared = buildList([1,2]); return listToArray(getIntersectionNode(shared, shared))',
              expected: [1, 2],
            },
          ],
        },
        {
          id: 52,
          title: 'Check if LL is palindrome or not',
          slug: 'check-if-ll-is-palindrome-or-not',
          difficulty: 'Core',
          summary:
            'Given the head of a singly linked list, return true if its values read the same forwards and backwards. Otherwise return false.',
          examples: [
            { input: 'head = [1,2,2,1]', output: 'true' },
            { input: 'head = [1,2]', output: 'false' },
          ],
          approach:
            'Use slow and fast pointers to find the middle of the list. Reverse the second half in place with the standard prev / current / next dance, then compare the first half and the reversed half node by node. If every pair matches, the list is a palindrome; a mismatch ends the check early.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function isPalindrome(head) {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
  }

  let prev = null
  let current = slow

  while (current) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }

  let left = head
  let right = prev

  while (right) {
    if (left.val !== right.val) return false
    left = left.next
    right = right.next
  }

  return true
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function isPalindrome(head: ListNode | null): boolean {
  let slow: ListNode | null = head
  let fast: ListNode | null = head

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next
  }

  let prev: ListNode | null = null
  let current: ListNode | null = slow

  while (current) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }

  let left: ListNode | null = head
  let right: ListNode | null = prev

  while (right) {
    if (left!.val !== right.val) return false
    left = left!.next
    right = right.next
  }

  return true
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public bool IsPalindrome(ListNode head) {
  ListNode slow = head;
  ListNode fast = head;

  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  ListNode prev = null;
  ListNode current = slow;

  while (current != null) {
    ListNode next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  ListNode left = head;
  ListNode right = prev;

  while (right != null) {
    if (left.val != right.val) return false;
    left = left.next;
    right = right.next;
  }

  return true;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def is_palindrome(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    prev = None
    current = slow

    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node

    left = head
    right = prev

    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next

    return True`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Find the middle, reverse the back half, and the palindrome check becomes a simple walk.',
          explanation:
            'A palindrome reads the same forwards and backwards. For a linked list, we cannot access elements by index, so we need a different approach.\n\nThe algorithm works in three phases:\n1. Find the middle: Use slow and fast pointers. Slow moves one step, fast moves two steps. When fast reaches the end, slow is at the middle.\n2. Reverse the second half: Starting from slow, reverse the links of all nodes from the middle to the end using the standard three-pointer reversal (prev, current, next).\n3. Compare halves: Walk from the head (left) and from the start of the reversed second half (right) simultaneously. If all values match, it is a palindrome. A mismatch means it is not.\n\nThis approach modifies the list (reverses the second half), but since we only need a boolean answer, that is acceptable. If preserving the list structure is required, we could reverse the second half again after the comparison.\n\nO(n) time: one pass to find the middle, one pass to reverse, one pass to compare. O(1) extra space.\n\nExample: head = [1, 2, 2, 1].\n- Find middle: slow stops at first 2 (index 1, 0-based), which is the start of the second half.\n- Reverse second half: [2, 1] becomes [1, 2].\n- Compare: head [1, 2] vs reversed [1, 2]. All match. Return true.',
          tests: [
            {
              label: 'head = [1,2,2,1]',
              run: 'return isPalindrome(buildList([1,2,2,1]))',
              expected: true,
            },
            {
              label: 'head = [1,2]',
              run: 'return isPalindrome(buildList([1,2]))',
              expected: false,
            },
            {
              label: 'head = [1]',
              run: 'return isPalindrome(buildList([1]))',
              expected: true,
            },
          ],
        },
        {
          id: 53,
          title: 'Detect a loop in LL',
          slug: 'detect-a-loop-in-ll',
          difficulty: 'Core',
          summary:
            'Given the head of a linked list, return true if following next pointers ever revisits a node. Return false if the list ends normally.',
          examples: [
            { input: 'head = [3,2,0,-4], pos = 1', output: 'true' },
            { input: 'head = [1,2], pos = -1', output: 'false' },
          ],
          approach:
            'Send slow one step and fast two steps at a time. Inside a loop, fast gains on slow every round and must eventually land on the same node. If fast or fast.next becomes null, the list has an end and there is no cycle. The check uses only two pointers, so no visited set is needed.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function hasCycle(head) {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next

    if (slow === fast) return true
  }

  return false
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null = head
  let fast: ListNode | null = head

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next

    if (slow === fast) return true
  }

  return false
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public bool HasCycle(ListNode head) {
  ListNode slow = head;
  ListNode fast = head;

  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow == fast) return true;
  }

  return false;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def has_cycle(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

        if slow == fast:
            return True

    return False`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'On a circular track, the faster runner always laps the slower one.',
          explanation:
            'Floyd\u2019s cycle detection algorithm, also known as the tortoise and hare algorithm, uses two pointers moving at different speeds.\n\nIf the linked list has no cycle, the fast pointer will eventually reach the end (fast or fast.next becomes null), and we return false.\n\nIf the list has a cycle, the fast pointer enters the loop first and starts going around. Since fast moves twice as fast as slow, it gains one step on slow every iteration. Eventually, fast catches up to slow from behind, and they meet at the same node — proving a cycle exists.\n\nWhy must they meet? Think of it as running on a circular track. The faster runner will always lap the slower runner. The distance between them decreases by 1 each step until it reaches 0.\n\nOnly two pointer variables are used, so O(1) space. Each node is visited at most twice, so O(n) time.\n\nExample: head = [3, 2, 0, -4] with pos = 1 (tail connects to index 1).\n- slow: 3 → 2 → 0 → -4 → 2 → 0 → -4 → 2 (meets fast)\n- fast: 3 → 0 → -4 → 2 → 0 → -4 → 2 (meets slow)\n- They meet at node with value 2. Return true.',
          tests: [
            {
              label: 'head = [3,2,0,-4], pos = 1',
              run: 'var head = buildList([3,2,0,-4]); var tail = head.next.next.next; tail.next = head.next; return hasCycle(head)',
              expected: true,
            },
            {
              label: 'head = [1,2], pos = -1',
              run: 'return hasCycle(buildList([1,2]))',
              expected: false,
            },
            {
              label: 'single node pointing at itself',
              run: 'var single = buildList([1]); single.next = single; return hasCycle(single)',
              expected: true,
            },
          ],
        },
        {
          id: 54,
          title: 'Remove Nth node from the back of the LL',
          slug: 'remove-nth-node-from-the-back-of-the-ll',
          difficulty: 'Core',
          summary:
            'Remove the nth node counted from the end of a singly linked list and return the new head. The value of n is always valid.',
          examples: [
            { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]' },
            { input: 'head = [1], n = 1', output: '[]' },
          ],
          approach:
            'Put a dummy node in front of the head so removing the first real node is no special case. Advance fast n + 1 steps first, then move fast and slow together until fast falls off the list. Slow now sits just before the target, so one pointer change unlinks the nth node from the end. Returning dummy.next handles the case where the head itself was removed.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head)
  let fast = dummy
  let slow = dummy

  for (let i = 0; i <= n; i++) {
    fast = fast.next
  }

  while (fast) {
    fast = fast.next
    slow = slow.next
  }

  slow.next = slow.next.next
  return dummy.next
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head)
  let fast: ListNode | null = dummy
  let slow: ListNode | null = dummy

  for (let i = 0; i <= n; i++) {
    fast = fast!.next
  }

  while (fast) {
    fast = fast.next
    slow = slow!.next
  }

  slow!.next = slow!.next!.next
  return dummy.next
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode RemoveNthFromEnd(ListNode head, int n) {
  ListNode dummy = new ListNode(0, head);
  ListNode fast = dummy;
  ListNode slow = dummy;

  for (int i = 0; i <= n; i++) {
    fast = fast.next;
  }

  while (fast != null) {
    fast = fast.next;
    slow = slow.next;
  }

  slow.next = slow.next.next;
  return dummy.next;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    fast = dummy
    slow = dummy

    for _ in range(n + 1):
        fast = fast.next

    while fast:
        fast = fast.next
        slow = slow.next

    slow.next = slow.next.next
    return dummy.next`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'A dummy node plus an n + 1 gap lets one pass find the node just before the target.',
          explanation:
            'Counting from the end of a singly linked list is difficult because we can only traverse forward. The two-pointer technique solves this by creating a fixed gap between two pointers.\n\nWe create a dummy node pointing to the head. This handles the edge case where the head itself needs to be removed — without the dummy, we would need special logic to update the head reference.\n\nWe advance fast by n + 1 steps first, creating a gap of n nodes between slow and fast. Then we move both pointers one step at a time until fast reaches the end (null). At that point, slow is exactly n + 1 positions behind the end, which means slow is pointing to the node just before the target node.\n\nA single pointer update `slow.next = slow.next.next` removes the target node. We return dummy.next because the original head might have been removed.\n\nExample: head = [1, 2, 3, 4, 5], n = 2.\n- dummy → 1 → 2 → 3 → 4 → 5\n- Advance fast 3 steps (n + 1): fast points to 4\n- Move both until fast is null: slow ends at 3\n- Remove slow.next (4): 1 → 2 → 3 → 5\n- Return dummy.next = 1. ✓',
          tests: [
            {
              label: 'head = [1,2,3,4,5], n = 2',
              run: 'return listToArray(removeNthFromEnd(buildList([1,2,3,4,5]), 2))',
              expected: [1, 2, 3, 5],
            },
            {
              label: 'head = [1], n = 1',
              run: 'return listToArray(removeNthFromEnd(buildList([1]), 1))',
              expected: [],
            },
            {
              label: 'head = [1,2], n = 2 removes the head',
              run: 'return listToArray(removeNthFromEnd(buildList([1,2]), 2))',
              expected: [2],
            },
          ],
        },
        {
          id: 55,
          title: 'Find the starting point in LL',
          slug: 'find-the-starting-point-in-ll',
          difficulty: 'Core',
          summary:
            'If the linked list contains a cycle, return the node where the cycle begins. Return null when there is no cycle.',
          examples: [
            {
              input: 'head = [3,2,0,-4], pos = 1',
              output: '2 (index 1)',
            },
            { input: 'head = [1,2], pos = -1', output: 'null' },
          ],
          approach:
            'Find the meeting point with Floyd\u2019s slow and fast pointers. Once they meet, reset slow to the head and leave fast at the meeting node, then move both one step at a time. They meet again exactly at the cycle entrance because the head-to-entrance distance equals the meeting-to-entrance distance around the loop. If fast reaches null first, there is no cycle.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function detectCycle(head) {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next

    if (slow === fast) {
      slow = head

      while (slow !== fast) {
        slow = slow.next
        fast = fast.next
      }

      return slow
    }
  }

  return null
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function detectCycle(head: ListNode | null): ListNode | null {
  let slow: ListNode | null = head
  let fast: ListNode | null = head

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next

    if (slow === fast) {
      slow = head

      while (slow !== fast) {
        slow = slow!.next
        fast = fast!.next
      }

      return slow
    }
  }

  return null
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode DetectCycle(ListNode head) {
  ListNode slow = head;
  ListNode fast = head;

  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow == fast) {
      slow = head;

      while (slow != fast) {
        slow = slow.next;
        fast = fast.next;
      }

      return slow;
    }
  }

  return null;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def detect_cycle(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

        if slow == fast:
            slow = head

            while slow != fast:
                slow = slow.next
                fast = fast.next

            return slow

    return None`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'After the first meeting, resetting one pointer to the head finds the loop entrance.',
          explanation:
            'Floyd\u2019s algorithm first detects that a cycle exists by having slow and fast pointers meet. Once they meet, we can find the cycle entrance using a second phase.\n\nThe key insight is geometric: let L be the distance from head to cycle entrance, and let M be the distance from entrance to the meeting point (going around the cycle). When slow and fast first meet, slow has traveled L + M, and fast has traveled L + M + k*C for some integer k (where C is the cycle length). Since fast travels twice as fast, 2*(L + M) = L + M + k*C, which simplifies to L = k*C - M.\n\nThis means the distance from head to entrance (L) equals the distance from meeting point to entrance going forward around the cycle (k*C - M). So if we reset slow to head and move both slow and fast one step at a time, they will meet exactly at the entrance.\n\nIf fast reaches null first, there is no cycle and we return null.\n\nExample: head = [3, 2, 0, -4] with cycle at pos = 1 (node with value 2).\n- Floyd phase: slow and fast meet at node with value -4.\n- Phase 2: reset slow to head (3). Move both one step:\n  - slow: 3 → 2, fast: -4 → 2 (meet at node with value 2)\n- Return the node with value 2. ✓',
          tests: [
            {
              label: 'head = [3,2,0,-4], pos = 1',
              run: 'var head = buildList([3,2,0,-4]); var tail = head.next.next.next; tail.next = head.next; var found = detectCycle(head); return found ? found.val : null',
              expected: 2,
            },
            {
              label: 'head = [1,2], pos = -1',
              run: 'return detectCycle(buildList([1,2]))',
              expected: null,
            },
            {
              label: 'cycle starts at the head',
              run: 'var head = buildList([3,2,0,-4]); var tail = head.next.next.next; tail.next = head; var found = detectCycle(head); return found ? found.val : null',
              expected: 3,
            },
          ],
        },
        {
          id: 56,
          title: 'Length of loop in LL',
          slug: 'length-of-loop-in-ll',
          difficulty: 'Core',
          summary:
            'Given a linked list that may contain a cycle, return the number of nodes inside the loop. Return zero if there is no loop.',
          examples: [
            { input: 'head = [1,2,3,4,5], pos = 2', output: '3' },
            { input: 'head = [1,2,3], pos = -1', output: '0' },
          ],
          approach:
            'Use slow and fast pointers until they meet; a meeting proves a cycle exists. Keep one pointer at the meeting node and walk a second pointer around the loop until it returns to that same node. Count every step, and that count is the loop length. If the pointers never meet, the answer is zero.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function loopLength(head) {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next

    if (slow === fast) {
      let length = 1
      let current = slow.next

      while (current !== slow) {
        current = current.next
        length++
      }

      return length
    }
  }

  return 0
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function loopLength(head: ListNode | null): number {
  let slow: ListNode | null = head
  let fast: ListNode | null = head

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next

    if (slow === fast) {
      let length = 1
      let current: ListNode | null = slow.next

      while (current !== slow) {
        current = current!.next
        length++
      }

      return length
    }
  }

  return 0
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public int LoopLength(ListNode head) {
  ListNode slow = head;
  ListNode fast = head;

  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow == fast) {
      int length = 1;
      ListNode current = slow.next;

      while (current != slow) {
        current = current.next;
        length++;
      }

      return length;
    }
  }

  return 0;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def loop_length(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

        if slow == fast:
            length = 1
            current = slow.next

            while current != slow:
                current = current.next
                length += 1

            return length

    return 0`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'A meeting point is a doorway into the loop — walk once around it to measure the cycle.',
          explanation:
            'Once Floyd\u2019s algorithm detects a cycle (slow and fast meet), we know a cycle exists. To find its length, we keep one pointer at the meeting node and walk another pointer around the cycle until it returns to the meeting point, counting steps along the way.\n\nWhy does this work? The meeting point is guaranteed to be inside the cycle. Starting from any node inside a cycle and following next pointers will eventually return to the starting node, visiting every node in the cycle exactly once.\n\nThe meeting phase takes O(n) time. The counting phase takes O(cycle length) time. Total O(n) time, O(1) space.\n\nExample: head = [1, 2, 3, 4, 5] with pos = 2 (node with value 3 connects back to node with value 3, creating cycle 3 → 4 → 5 → 3).\n- Floyd phase: slow and fast meet somewhere in the cycle.\n- Counting phase: from meeting point, walk around: 3 steps to return to start. Return 3.',
          tests: [
            {
              label: 'head = [1,2,3,4,5], pos = 2',
              run: 'var head = buildList([1,2,3,4,5]); var tail = head.next.next.next.next; tail.next = head.next.next; return loopLength(head)',
              expected: 3,
            },
            {
              label: 'head = [1,2,3], pos = -1',
              run: 'return loopLength(buildList([1,2,3]))',
              expected: 0,
            },
            {
              label: 'single node self loop',
              run: 'var single = buildList([1]); single.next = single; return loopLength(single)',
              expected: 1,
            },
          ],
        },
      ],
    },
    {
      name: 'Reversal & Rewiring',
      problems: [
        {
          id: 57,

            patternId: 'reversal-&-rewiring',
          title: 'Reverse a LL',
          slug: 'reverse-a-ll',
          difficulty: 'Core',
          summary:
            'Reverse a singly linked list by changing the next pointer of every node, then return the new head.',
          examples: [
            { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
            { input: 'head = []', output: '[]' },
          ],
          approach:
            'Keep three pointers: prev, current and next. Save current.next before rewiring, point current.next back at prev, then move prev and current one node forward. When current becomes null, prev is standing on the last original node, which is the new head. No nodes are created or copied.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function reverseList(head) {
  let prev = null
  let current = head

  while (current) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }

  return prev
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let current: ListNode | null = head

  while (current) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }

  return prev
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode ReverseList(ListNode head) {
  ListNode prev = null;
  ListNode current = head;

  while (current != null) {
    ListNode next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  return prev;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev = None
    current = head

    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node

    return prev`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Save the next pointer before flipping a link, or the rest of the list disappears.',
          explanation:
            'Reversing a singly linked list means changing every node\u2019s next pointer to point to its predecessor instead of its successor. Since we only have forward pointers, we need to save the next node before overwriting the current node\u2019s next pointer.\n\nWe use three pointers:\n- prev: the node we have already processed (starts as null)\n- current: the node we are currently processing (starts at head)\n- next: a temporary save of current.next before we overwrite it\n\nOn each iteration:\n1. Save current.next into next\n2. Point current.next back at prev (the reversal)\n3. Move prev to current\n4. Move current to next\n\nWhen current becomes null, we have processed all nodes. prev is standing on the last original node, which is now the new head.\n\nNo new nodes are created or copied — we only rewire existing pointers. O(n) time, O(1) space.\n\nExample: head = [1, 2, 3, 4, 5].\n- Start: prev=null, current=1\n- Iteration 1: save next=2, 1.next=null, prev=1, current=2\n- Iteration 2: save next=3, 2.next=1, prev=2, current=3\n- Iteration 3: save next=4, 3.next=2, prev=3, current=4\n- Iteration 4: save next=5, 4.next=3, prev=4, current=5\n- Iteration 5: save next=null, 5.next=4, prev=5, current=null\n- Return prev=5. Result: [5, 4, 3, 2, 1]. ✓',
          tests: [
            {
              label: 'head = [1,2,3,4,5]',
              run: 'return listToArray(reverseList(buildList([1,2,3,4,5])))',
              expected: [5, 4, 3, 2, 1],
            },
            {
              label: 'head = []',
              run: 'return listToArray(reverseList(buildList([])))',
              expected: [],
            },
            {
              label: 'head = [1,2]',
              run: 'return listToArray(reverseList(buildList([1,2])))',
              expected: [2, 1],
            },
          ],
        },
        {
          id: 58,

            patternId: 'reversal-&-rewiring',
          title: 'Merge two Sorted Lists',
          slug: 'merge-sorted-lists-',
          difficulty: 'Basic',
          summary:
            'Merge two sorted linked lists into one sorted list by relinking their existing nodes. Return the head of the merged list.',
          examples: [
            { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
            { input: 'list1 = [], list2 = [0]', output: '[0]' },
          ],
          approach:
            'Create a dummy node to anchor the result and a tail pointer to extend it. Compare the current nodes of both lists, attach the smaller one, and advance that list. When one list runs out, attach the remainder of the other in one step. The dummy node makes the first placement identical to every later placement.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(0)
  let tail = dummy

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1
      list1 = list1.next
    } else {
      tail.next = list2
      list2 = list2.next
    }

    tail = tail.next
  }

  tail.next = list1 || list2
  return dummy.next
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let tail: ListNode = dummy

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1
      list1 = list1.next
    } else {
      tail.next = list2
      list2 = list2.next
    }

    tail = tail.next
  }

  tail.next = list1 || list2
  return dummy.next
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode MergeTwoLists(ListNode list1, ListNode list2) {
  ListNode dummy = new ListNode(0);
  ListNode tail = dummy;

  while (list1 != null && list2 != null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }

    tail = tail.next;
  }

  tail.next = list1 ?? list2;
  return dummy.next;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(list1, list2):
    dummy = ListNode(0)
    tail = dummy

    while list1 and list2:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next

        tail = tail.next

    tail.next = list1 or list2
    return dummy.next`,
              runnable: false,
            },
          ],
          time: 'O(n + m)',
          space: 'O(1)',
          takeaway: 'A dummy head turns the first insertion into an ordinary insertion.',
          explanation:
            'Merging two sorted linked lists is similar to the merge step of merge sort, but since we are working with linked lists (not arrays), we can relink existing nodes instead of copying values into a new array.\n\nWe create a dummy node as a sentinel at the start of the result list. A tail pointer tracks the end of the result list so we can append nodes in O(1) time.\n\nAt each step, we compare the current nodes of list1 and list2. The smaller one gets attached to tail.next, and we advance that list\u2019s pointer. We then advance tail.\n\nWhen one list is exhausted, the remaining nodes of the other list are already sorted and can be attached in one step (tail.next = list1 || list2).\n\nThe dummy node handles the first insertion uniformly — without it, we would need special logic to set the head of the result list on the first placement.\n\nEach node from both lists is visited exactly once, so O(n + m) time. Only a few pointer variables are used, so O(1) extra space.\n\nExample: list1 = [1, 2, 4], list2 = [1, 3, 4].\n- Compare 1 vs 1: attach list1\u2019s 1. tail→1, list1→2.\n- Compare 2 vs 1: attach list2\u2019s 1. tail→1→1, list2→3.\n- Compare 2 vs 3: attach list1\u2019s 2. tail→1→1→2, list1→4.\n- Compare 4 vs 3: attach list2\u2019s 3. tail→...→3, list2→4.\n- Compare 4 vs 4: attach list1\u2019s 4. tail→...→4, list1→null.\n- Attach list2\u2019s remaining 4. Result: [1, 1, 2, 3, 4, 4]. ✓',
          tests: [
            {
              label: 'list1 = [1,2,4], list2 = [1,3,4]',
              run: 'return listToArray(mergeTwoLists(buildList([1,2,4]), buildList([1,3,4])))',
              expected: [1, 1, 2, 3, 4, 4],
            },
            {
              label: 'list1 = [], list2 = [0]',
              run: 'return listToArray(mergeTwoLists(buildList([]), buildList([0])))',
              expected: [0],
            },
            {
              label: 'both lists empty',
              run: 'return listToArray(mergeTwoLists(buildList([]), buildList([])))',
              expected: [],
            },
          ],
        },
        {
          id: 59,

            patternId: 'reversal-&-rewiring',
          title: "Sort a Linked List of 0's 1's and 2's",
          slug: "sort-a-ll-of-0's-1's-and-2's",
          difficulty: 'Core',
          summary:
            'The linked list contains only the values 0, 1 and 2. Sort it in place so all 0s come first, then 1s, then 2s.',
          examples: [
            { input: 'head = [1,0,2,1,0]', output: '[0,0,1,1,2]' },
            { input: 'head = [2,1,0]', output: '[0,1,2]' },
          ],
          approach:
            'First walk the list once and count how many nodes hold each of the three values. Then walk the list again and overwrite values in order: all the 0s, then all the 1s, then all the 2s. Only the val fields change, so no links are broken and no new nodes are allocated. Counting is simpler and safer than juggling three separate dummy lists.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function sortList012(head) {
  const counts = [0, 0, 0]
  let current = head

  while (current) {
    counts[current.val]++
    current = current.next
  }

  current = head

  for (let value = 0; value < 3; value++) {
    while (counts[value] > 0) {
      current.val = value
      current = current.next
      counts[value]--
    }
  }

  return head
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function sortList012(head: ListNode | null): ListNode | null {
  const counts: number[] = [0, 0, 0]
  let current: ListNode | null = head

  while (current) {
    counts[current.val]++
    current = current.next
  }

  current = head

  for (let value = 0; value < 3; value++) {
    while (counts[value] > 0) {
      current!.val = value
      current = current!.next
      counts[value]--
    }
  }

  return head
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode SortList012(ListNode head) {
  int[] counts = new int[3];
  ListNode current = head;

  while (current != null) {
    counts[current.val]++;
    current = current.next;
  }

  current = head;

  for (int value = 0; value < 3; value++) {
    while (counts[value] > 0) {
      current.val = value;
      current = current.next;
      counts[value]--;
    }
  }

  return head;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def sort_list_012(head):
    counts = [0, 0, 0]
    current = head

    while current:
        counts[current.val] += 1
        current = current.next

    current = head

    for value in range(3):
        while counts[value] > 0:
            current.val = value
            current = current.next
            counts[value] -= 1

    return head`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'When the value range is tiny, count in one pass and overwrite in the next.',
          explanation:
            'Since the linked list only contains three distinct values (0, 1, and 2), we can sort it without any complex pointer manipulation or comparison-based sorting.\n\nThe algorithm works in two passes:\n1. Counting pass: Walk through the list once, counting how many nodes have value 0, how many have value 1, and how many have value 2. Store these counts in an array of size 3.\n2. Overwriting pass: Walk through the list again. Overwrite the first counts[0] nodes with 0, the next counts[1] nodes with 1, and the remaining counts[2] nodes with 2.\n\nOnly the val field of each node changes. The next pointers are never modified, so no links are broken and no new nodes are allocated.\n\nThis is essentially counting sort applied to a linked list. O(n) time (two passes), O(1) space (the counts array has fixed size 3).\n\nExample: head = [1, 0, 2, 1, 0].\n- Counting: counts = [2, 2, 1] (two 0s, two 1s, one 2)\n- Overwriting: first 2 nodes become 0, next 2 become 1, last 1 becomes 2\n- Result: [0, 0, 1, 1, 2]. ✓',
          tests: [
            {
              label: 'head = [1,0,2,1,0]',
              run: 'return listToArray(sortList012(buildList([1,0,2,1,0])))',
              expected: [0, 0, 1, 1, 2],
            },
            {
              label: 'head = [2,1,0]',
              run: 'return listToArray(sortList012(buildList([2,1,0])))',
              expected: [0, 1, 2],
            },
            {
              label: 'head = []',
              run: 'return listToArray(sortList012(buildList([])))',
              expected: [],
            },
          ],
        },
        {
          id: 60,

            patternId: 'reversal-&-rewiring',
          title: 'Add two numbers in Linked List',
          slug: 'add-two-numbers-in-ll',
          difficulty: 'Core',
          summary:
            'Two non-empty lists store non-negative integers in reverse digit order. Add them and return the sum as a linked list in the same order.',
          examples: [
            { input: 'l1 = [2,4,3], l2 = [5,6,4]', output: '[7,0,8]' },
            { input: 'l1 = [9,9], l2 = [1]', output: '[0,0,1]' },
          ],
          approach:
            'Walk both lists from the head, which holds the least significant digit, adding matching digits plus any carry. Store sum % 10 in a new node and pass sum / 10 as the carry to the next column. A dummy tail collects the digits without special-casing the first one. Keep looping while either list or the carry remains, so a final carry creates one extra node.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0)
  let tail = dummy
  let carry = 0

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry
    carry = Math.floor(sum / 10)

    tail.next = new ListNode(sum % 10)
    tail = tail.next

    if (l1) l1 = l1.next
    if (l2) l2 = l2.next
  }

  return dummy.next
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let tail: ListNode = dummy
  let carry = 0

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry
    carry = Math.floor(sum / 10)

    tail.next = new ListNode(sum % 10)
    tail = tail.next

    if (l1) l1 = l1.next
    if (l2) l2 = l2.next
  }

  return dummy.next
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode AddTwoNumbers(ListNode l1, ListNode l2) {
  ListNode dummy = new ListNode(0);
  ListNode tail = dummy;
  int carry = 0;

  while (l1 != null || l2 != null || carry != 0) {
    int sum = (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0) + carry;
    carry = sum / 10;

    tail.next = new ListNode(sum % 10);
    tail = tail.next;

    if (l1 != null) l1 = l1.next;
    if (l2 != null) l2 = l2.next;
  }

  return dummy.next;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def add_two_numbers(l1, l2):
    dummy = ListNode(0)
    tail = dummy
    carry = 0

    while l1 or l2 or carry:
        sum_val = (l1.val if l1 else 0) + (l2.val if l2 else 0) + carry
        carry = sum_val // 10

        tail.next = ListNode(sum_val % 10)
        tail = tail.next

        if l1:
            l1 = l1.next
        if l2:
            l2 = l2.next

    return dummy.next`,
              runnable: false,
            },
          ],
          time: 'O(max(n, m))',
          space: 'O(max(n, m))',
          takeaway: 'Reverse digit order is a gift — addition starts at the head just like grade school.',
          explanation:
            'The digits are stored in reverse order, so the head of each list holds the least significant digit. This means we can add column by column from the head, exactly like grade-school addition.\n\nWe walk both lists simultaneously. At each position, we add the digits from both lists (or 0 if a list has ended) plus any carry from the previous column. We store sum % 10 in a new result node and pass sum / 10 as the carry to the next column.\n\nA dummy node serves as the anchor for the result list, and a tail pointer tracks where to append the next digit. This avoids special-casing the first node.\n\nWe continue looping while either list still has nodes or there is a nonzero carry. This ensures that a final carry (like 99 + 1 = 100) creates an extra node.\n\nO(max(n, m)) time and space, where n and m are the lengths of the two lists.\n\nExample: l1 = [2, 4, 3], l2 = [5, 6, 4] (representing 342 + 465).\n- Column 1: 2 + 5 + 0 = 7, digit 7, carry 0\n- Column 2: 4 + 6 + 0 = 10, digit 0, carry 1\n- Column 3: 3 + 4 + 1 = 8, digit 8, carry 0\n- Result: [7, 0, 8] (representing 807). ✓',
          tests: [
            {
              label: 'l1 = [2,4,3], l2 = [5,6,4]',
              run: 'return listToArray(addTwoNumbers(buildList([2,4,3]), buildList([5,6,4])))',
              expected: [7, 0, 8],
            },
            {
              label: 'l1 = [9,9], l2 = [1] creates a final carry',
              run: 'return listToArray(addTwoNumbers(buildList([9,9]), buildList([1])))',
              expected: [0, 0, 1],
            },
            {
              label: 'l1 = [0], l2 = [0]',
              run: 'return listToArray(addTwoNumbers(buildList([0]), buildList([0])))',
              expected: [0],
            },
          ],
        },
        {
          id: 61,

            patternId: 'reversal-&-rewiring',
          title: 'Rotate a LL',
          slug: 'rotate-a-ll',
          difficulty: 'Core',
          summary:
            'Rotate the linked list to the right by k places and return the new head. Every node shifts right, and nodes leaving the end reappear at the front.',
          examples: [
            { input: 'head = [1,2,3,4,5], k = 2', output: '[4,5,1,2,3]' },
            { input: 'head = [0,1,2], k = 4', output: '[2,0,1]' },
          ],
          approach:
            'Measure the length while finding the tail, then reduce k modulo the length because full turns change nothing. Close the list into a ring by pointing the tail at the head. The new tail is length - k steps from the old head, so walk there and cut the ring just after it. The node after the cut becomes the new head.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function rotateRight(head, k) {
  if (!head || !head.next) return head

  let length = 1
  let tail = head

  while (tail.next) {
    tail = tail.next
    length++
  }

  k %= length
  if (k === 0) return head

  tail.next = head

  const steps = length - k
  let newTail = head

  for (let i = 1; i < steps; i++) {
    newTail = newTail.next
  }

  const newHead = newTail.next
  newTail.next = null

  return newHead
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function rotateRight(head: ListNode | null, k: number): ListNode | null {
  if (!head || !head.next) return head

  let length = 1
  let tail: ListNode | null = head

  while (tail.next) {
    tail = tail.next
    length++
  }

  k %= length
  if (k === 0) return head

  tail.next = head

  const steps = length - k
  let newTail: ListNode | null = head

  for (let i = 1; i < steps; i++) {
    newTail = newTail!.next
  }

  const newHead = newTail!.next
  newTail!.next = null

  return newHead
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode RotateRight(ListNode head, int k) {
  if (head == null || head.next == null) return head;

  int length = 1;
  ListNode tail = head;

  while (tail.next != null) {
    tail = tail.next;
    length++;
  }

  k %= length;
  if (k == 0) return head;

  tail.next = head;

  int steps = length - k;
  ListNode newTail = head;

  for (int i = 1; i < steps; i++) {
    newTail = newTail.next;
  }

  ListNode newHead = newTail.next;
  newTail.next = null;

  return newHead;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def rotate_right(head, k):
    if not head or not head.next:
        return head

    length = 1
    tail = head

    while tail.next:
        tail = tail.next
        length += 1

    k %= length
    if k == 0:
        return head

    tail.next = head

    steps = length - k
    new_tail = head

    for _ in range(1, steps):
        new_tail = new_tail.next

    new_head = new_tail.next
    new_tail.next = None

    return new_head`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(1)',
          takeaway: 'Close the ring, walk length - k steps, and cut — rotation becomes pointer bookkeeping.',
          explanation:
            'Rotating a linked list to the right by k positions means the last k nodes move to the front. Instead of moving nodes one by one (which would be O(n*k)), we can use a clever pointer trick.\n\nThe algorithm:\n1. Find the length of the list and the tail node in one pass.\n2. Reduce k modulo length because rotating by the list length brings the list back to its original state.\n3. If k is 0 after the modulo, return the head unchanged.\n4. Close the list into a ring by setting tail.next = head.\n5. The new tail is at position length - k - 1 (0-indexed) from the head. Walk there.\n6. The new head is newTail.next. Cut the ring by setting newTail.next = null.\n\nExample: head = [1, 2, 3, 4, 5], k = 2.\n- Length = 5, tail = 5\n- k %= 5 → k = 2\n- Close ring: 5.next = 1\n- Steps = 5 - 2 = 3. Walk 2 steps from head: newTail = 3\n- newHead = 3.next = 4. Cut: 3.next = null\n- Result: [4, 5, 1, 2, 3]. ✓',
          tests: [
            {
              label: 'head = [1,2,3,4,5], k = 2',
              run: 'return listToArray(rotateRight(buildList([1,2,3,4,5]), 2))',
              expected: [4, 5, 1, 2, 3],
            },
            {
              label: 'head = [0,1,2], k = 4 wraps around',
              run: 'return listToArray(rotateRight(buildList([0,1,2]), 4))',
              expected: [2, 0, 1],
            },
            {
              label: 'head = [1], k = 5',
              run: 'return listToArray(rotateRight(buildList([1]), 5))',
              expected: [1],
            },
            {
              label: 'head = []',
              run: 'return listToArray(rotateRight(buildList([]), 3))',
              expected: [],
            },
          ],
        },
        {
          id: 62,

            patternId: 'reversal-&-rewiring',
          title: 'Sort LL',
          slug: 'sort-ll',
          difficulty: 'Core',
          summary:
            'Sort a singly linked list in ascending order in O(n log n) time and return its head.',
          examples: [
            { input: 'head = [4,2,1,3]', output: '[1,2,3,4]' },
            { input: 'head = [-1,5,3,4,0]', output: '[-1,0,3,4,5]' },
          ],
          approach:
            'Merge sort fits linked lists because splitting and merging only move pointers. Use slow and fast pointers to find the middle, cut the list into two halves, and sort each half recursively. Merge the sorted halves with a dummy tail, always taking the smaller front node. The recursion bottoms out at lists of length zero or one, which are already sorted.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function sortList(head) {
  if (!head || !head.next) return head

  let slow = head
  let fast = head.next

  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
  }

  const second = slow.next
  slow.next = null

  const left = sortList(head)
  const right = sortList(second)

  return merge(left, right)
}

function merge(a, b) {
  const dummy = new ListNode(0)
  let tail = dummy

  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a
      a = a.next
    } else {
      tail.next = b
      b = b.next
    }

    tail = tail.next
  }

  tail.next = a || b
  return dummy.next
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function sortList(head: ListNode | null): ListNode | null {
  if (!head || !head.next) return head

  let slow: ListNode | null = head
  let fast: ListNode | null = head.next

  while (fast && fast.next) {
    slow = slow!.next
    fast = fast.next.next
  }

  const second: ListNode | null = slow!.next
  slow!.next = null

  const left = sortList(head)
  const right = sortList(second)

  return merge(left, right)
}

function merge(a: ListNode | null, b: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let tail: ListNode = dummy

  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a
      a = a.next
    } else {
      tail.next = b
      b = b.next
    }

    tail = tail.next
  }

  tail.next = a || b
  return dummy.next
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode SortList(ListNode head) {
  if (head == null || head.next == null) return head;

  ListNode slow = head;
  ListNode fast = head.next;

  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  ListNode second = slow.next;
  slow.next = null;

  ListNode left = SortList(head);
  ListNode right = SortList(second);

  return Merge(left, right);
}

public ListNode Merge(ListNode a, ListNode b) {
  ListNode dummy = new ListNode(0);
  ListNode tail = dummy;

  while (a != null && b != null) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }

    tail = tail.next;
  }

  tail.next = a ?? b;
  return dummy.next;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def sort_list(head):
    if not head or not head.next:
        return head

    slow = head
    fast = head.next

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    second = slow.next
    slow.next = None

    left = sort_list(head)
    right = sort_list(second)

    return merge(left, right)

def merge(a, b):
    dummy = ListNode(0)
    tail = dummy

    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next

        tail = tail.next

    tail.next = a or b
    return dummy.next`,
              runnable: false,
            },
          ],
          time: 'O(n log n)',
          space: 'O(log n)',
          takeaway: 'Linked lists prefer merge sort: no random access is needed, only pointer splicing.',
          explanation:
            'Merge sort is ideal for linked lists because:\n1. Splitting a linked list into two halves only requires pointer manipulation (no random access needed).\n2. Merging two sorted linked lists only requires pointer rewiring (no extra array allocation).\n\nThe algorithm:\n1. Base case: if the list has 0 or 1 node, it is already sorted.\n2. Find the middle using slow and fast pointers.\n3. Cut the list into two halves at the middle.\n4. Recursively sort each half.\n5. Merge the two sorted halves using a dummy tail.\n\nThe merge step compares the front nodes of both halves and attaches the smaller one, advancing that half\u2019s pointer. When one half is exhausted, the remaining nodes of the other half are attached in one step.\n\nThe recursion depth is O(log n), so the call stack uses O(log n) space. Each level processes all n nodes, so total time is O(n log n).\n\nExample: head = [4, 2, 1, 3].\n- Split: [4, 2] and [1, 3]\n- Sort [4, 2]: split [4] and [2], merge → [2, 4]\n- Sort [1, 3]: split [1] and [3], merge → [1, 3]\n- Merge [2, 4] and [1, 3]: → [1, 2, 3, 4]. ✓',
          tests: [
            {
              label: 'head = [4,2,1,3]',
              run: 'return listToArray(sortList(buildList([4,2,1,3])))',
              expected: [1, 2, 3, 4],
            },
            {
              label: 'head = [-1,5,3,4,0]',
              run: 'return listToArray(sortList(buildList([-1,5,3,4,0])))',
              expected: [-1, 0, 3, 4, 5],
            },
            {
              label: 'head = []',
              run: 'return listToArray(sortList(buildList([])))',
              expected: [],
            },
            {
              label: 'head = [2,1] two nodes',
              run: 'return listToArray(sortList(buildList([2,1])))',
              expected: [1, 2],
            },
          ],
        },
        {
          id: 63,

            patternId: 'reversal-&-rewiring',
          title: 'Clone a LL with random and next pointer',
          slug: 'clone-a-ll-with-random-and-next-pointer',
          difficulty: 'Pro',
          summary:
            'Each node has a next pointer and a random pointer that may point to any node or null. Return a deep copy of the entire list.',
          examples: [
            {
              input: 'head = [[7,null],[13,0],[11,4],[10,2],[1,0]]',
              output: '[[7,null],[13,0],[11,4],[10,2],[1,0]]',
            },
            { input: 'head = []', output: '[]' },
          ],
          approach:
            'First pass: create a copy of every node and store the mapping old node to new node in a Map. Second pass: use that Map to connect each copy\u2019s next and random pointers, translating old neighbors into their copies. A missing neighbor maps to null. The Map is what lets random pointers jump backwards or forwards without searching the list.',
          code: `class ListNode {
  constructor(val = 0, next = null, random = null) {
    this.val = val
    this.next = next
    this.random = random
  }
}

function copyRandomList(head) {
  if (!head) return null

  const copies = new Map()
  let current = head

  while (current) {
    copies.set(current, new ListNode(current.val))
    current = current.next
  }

  current = head

  while (current) {
    const copy = copies.get(current)
    copy.next = current.next ? copies.get(current.next) : null
    copy.random = current.random ? copies.get(current.random) : null
    current = current.next
  }

  return copies.get(head)
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  random: ListNode | null
  constructor(val = 0, next: ListNode | null = null, random: ListNode | null = null) {
    this.val = val
    this.next = next
    this.random = random
  }
}

function copyRandomList(head: ListNode | null): ListNode | null {
  if (!head) return null

  const copies = new Map<ListNode, ListNode>()
  let current: ListNode | null = head

  while (current) {
    copies.set(current, new ListNode(current.val))
    current = current.next
  }

  current = head

  while (current) {
    const copy = copies.get(current)!
    copy.next = current.next ? copies.get(current.next)! : null
    copy.random = current.random ? copies.get(current.random)! : null
    current = current.next
  }

  return copies.get(head)!
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode random;
  public ListNode(int val = 0, ListNode next = null, ListNode random = null) {
    this.val = val;
    this.next = next;
    this.random = random;
  }
}

public ListNode CopyRandomList(ListNode head) {
  if (head == null) return null;

  var copies = new Dictionary<ListNode, ListNode>();
  ListNode current = head;

  while (current != null) {
    copies[current] = new ListNode(current.val);
    current = current.next;
  }

  current = head;

  while (current != null) {
    ListNode copy = copies[current];
    copy.next = current.next != null ? copies[current.next] : null;
    copy.random = current.random != null ? copies[current.random] : null;
    current = current.next;
  }

  return copies[head];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None, random=None):
        self.val = val
        self.next = next
        self.random = random

def copy_random_list(head):
    if not head:
        return None

    copies = {}
    current = head

    while current:
        copies[current] = ListNode(current.val)
        current = current.next

    current = head

    while current:
        copy = copies[current]
        copy.next = copies.get(current.next)
        copy.random = copies.get(current.random)
        current = current.next

    return copies[head]`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'A Map from old node to new node turns every pointer, including random, into a lookup.',
          explanation:
            'Cloning a linked list with random pointers is challenging because the random pointer can point to any node in the list — forwards, backwards, or to itself. We cannot simply traverse and copy because we might reference a node we have not created yet.\n\nThe two-pass Map-based approach solves this:\n\nPass 1: Create a copy of every node and store the mapping from original node to copy node in a hash map. At this point, the copies have their val set but their next and random pointers are null.\n\nPass 2: Walk the original list again. For each original node, look up its copy in the map. Then set the copy\u2019s next pointer to the copy of the original\u2019s next node (looked up in the map), and similarly for random. If the original\u2019s next or random is null, the copy\u2019s corresponding pointer is also null.\n\nThe Map is essential because it lets us resolve any pointer (next or random) to its corresponding copy in O(1) time, regardless of direction.\n\nO(n) time (two passes), O(n) space (the map stores n entries).\n\nExample: head = [[7,null],[13,0],[11,4],[10,2],[1,0]] where the second value in each pair is the random pointer\u2019s target index.\n- Pass 1: Create 5 copy nodes, map each original to its copy.\n- Pass 2: Connect next and random pointers using the map.\n- Return the copy of the head node.',
          tests: [
            {
              label: 'random pointers are copied faithfully',
              run: 'var head = buildList([7,13,11]); head.random = head.next.next; head.next.random = head; head.next.next.random = head.next; var copy = copyRandomList(head); return [listToArray(copy), copy.random ? copy.random.val : null, copy.next.random ? copy.next.random.val : null, copy.next.next.random ? copy.next.next.random.val : null]',
              expected: [[7, 13, 11], 11, 7, 13],
            },
            {
              label: 'copy is deep, not a shared list',
              run: 'var head = buildList([1,2]); head.random = head; var copy = copyRandomList(head); return copy !== head && copy.next !== head.next && copy.random === copy',
              expected: true,
            },
            {
              label: 'head = []',
              run: 'return copyRandomList(null)',
              expected: null,
            },
          ],
        },
        {
          id: 64,

            patternId: 'reversal-&-rewiring',
          title: 'Reverse LL in group of given size K',
          slug: 'reverse-ll-in-group-of-given-size-k',
          difficulty: 'Pro',
          summary:
            'Reverse the nodes of the list k at a time and return the modified list. If fewer than k nodes remain at the end, leave that tail in its original order.',
          examples: [
            { input: 'head = [1,2,3,4,5], k = 2', output: '[2,1,4,3,5]' },
            { input: 'head = [1,2,3,4,5], k = 3', output: '[3,2,1,4,5]' },
          ],
          approach:
            'First count k nodes ahead; if the group is short, return that part untouched. Reverse exactly k nodes with prev / current / next, which leaves prev as the group\u2019s new head and the original head as its tail. Recursively reverse the next group and attach it to the tail. Stacking the groups this way keeps all the connections correct.',
          code: `class ListNode {
  constructor(val = 0, next = null) {
    this.val = val
    this.next = next
  }
}

function reverseKGroup(head, k) {
  let count = 0
  let node = head

  while (node && count < k) {
    node = node.next
    count++
  }

  if (count < k) return head

  let prev = null
  let current = head

  for (let i = 0; i < k; i++) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }

  head.next = reverseKGroup(current, k)
  return prev
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
  let count = 0
  let node: ListNode | null = head

  while (node && count < k) {
    node = node.next
    count++
  }

  if (count < k) return head

  let prev: ListNode | null = null
  let current: ListNode | null = head

  for (let i = 0; i < k; i++) {
    const next = current!.next
    current!.next = prev
    prev = current
    current = next
  }

  head!.next = reverseKGroup(current, k)
  return prev
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode(int val = 0, ListNode next = null) {
    this.val = val;
    this.next = next;
  }
}

public ListNode ReverseKGroup(ListNode head, int k) {
  int count = 0;
  ListNode node = head;

  while (node != null && count < k) {
    node = node.next;
    count++;
  }

  if (count < k) return head;

  ListNode prev = null;
  ListNode current = head;

  for (int i = 0; i < k; i++) {
    ListNode next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }

  head.next = ReverseKGroup(current, k);
  return prev;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_k_group(head, k):
    count = 0
    node = head

    while node and count < k:
        node = node.next
        count += 1

    if count < k:
        return head

    prev = None
    current = head

    for _ in range(k):
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node

    head.next = reverse_k_group(current, k)
    return prev`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n / k)',
          takeaway: 'Check for a full group before reversing, then stitch the reversed groups together.',
          explanation:
            'Reversing a linked list in groups of k requires us to:\n1. Check if there are at least k nodes remaining. If not, leave them as-is.\n2. Reverse exactly k nodes.\n3. Connect the reversed group to the recursively processed remainder.\n\nWe first walk k nodes to verify the group is complete. If we reach the end before counting k nodes, we return the head unchanged (the short tail stays in original order).\n\nIf the group is complete, we reverse the k nodes using the standard three-pointer technique. After reversal, prev points to the new head of the reversed group, and the original head of the group is now its tail.\n\nWe then recursively reverse the remaining list starting from current (the node after the group), and attach the result to the original head\u2019s next pointer (which is now the tail of the reversed group).\n\nO(n) time: each node is visited once for the count check and once for the reversal. O(n/k) space for the recursion depth (one frame per group).\n\nExample: head = [1, 2, 3, 4, 5], k = 2.\n- Group 1: [1, 2] → reverse → [2, 1]. Recursively process [3, 4, 5].\n- Group 2: [3, 4] → reverse → [4, 3]. Recursively process [5].\n- Group 3: [5] → count < k, return [5] unchanged.\n- Stitch: 1.next = [5]. Result: [2, 1, 4, 3, 5]. ✓',
          tests: [
            {
              label: 'head = [1,2,3,4,5], k = 2',
              run: 'return listToArray(reverseKGroup(buildList([1,2,3,4,5]), 2))',
              expected: [2, 1, 4, 3, 5],
            },
            {
              label: 'head = [1,2,3,4,5], k = 3',
              run: 'return listToArray(reverseKGroup(buildList([1,2,3,4,5]), 3))',
              expected: [3, 2, 1, 4, 5],
            },
            {
              label: 'head = [1,2], k = 3 leaves the short group alone',
              run: 'return listToArray(reverseKGroup(buildList([1,2]), 3))',
              expected: [1, 2],
            },
          ],
        },
        {
          id: 65,

            patternId: 'reversal-&-rewiring',
          title: 'Flattening of LL',
          slug: 'flattening-of-ll',
          difficulty: 'Pro',
          summary:
            'A doubly linked list has next and prev pointers, and some nodes also have a child list. Flatten it so every child list is spliced into the main next chain, in depth-first order.',
          examples: [
            {
              input: 'head = [1,2,3,4,5,6], node 3 has child [7,8]',
              output: '[1,2,3,7,8,4,5,6]',
            },
            {
              input: 'head = [1,2], node 1 has child [3], node 3 has child [4]',
              output: '[1,3,4,2]',
            },
          ],
          approach:
            'Walk the main chain and look at each node\u2019s child pointer. When a child exists, push the current next node onto a stack, splice the child in as the new next, fix its prev, and clear the child pointer. When the walk reaches the end of a branch, pop the saved node and attach it so the interrupted main chain continues. The stack reproduces depth-first order without recursion.',
          code: `class ListNode {
  constructor(val = 0, next = null, prev = null, child = null) {
    this.val = val
    this.next = next
    this.prev = prev
    this.child = child
  }
}

function flatten(head) {
  if (!head) return head

  const stack = []
  let current = head

  while (current) {
    if (current.child) {
      if (current.next) stack.push(current.next)

      current.next = current.child
      current.next.prev = current
      current.child = null
    }

    if (!current.next && stack.length > 0) {
      const next = stack.pop()
      current.next = next
      next.prev = current
    }

    current = current.next
  }

  return head
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class ListNode {
  val: number
  next: ListNode | null
  prev: ListNode | null
  child: ListNode | null
  constructor(val = 0, next: ListNode | null = null, prev: ListNode | null = null, child: ListNode | null = null) {
    this.val = val
    this.next = next
    this.prev = prev
    this.child = child
  }
}

function flatten(head: ListNode | null): ListNode | null {
  if (!head) return head

  const stack: ListNode[] = []
  let current: ListNode | null = head

  while (current) {
    if (current.child) {
      if (current.next) stack.push(current.next)

      current.next = current.child
      current.next.prev = current
      current.child = null
    }

    if (!current.next && stack.length > 0) {
      const next = stack.pop()!
      current.next = next
      next.prev = current
    }

    current = current.next
  }

  return head
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class ListNode {
  public int val;
  public ListNode next;
  public ListNode prev;
  public ListNode child;
  public ListNode(int val = 0, ListNode next = null, ListNode prev = null, ListNode child = null) {
    this.val = val;
    this.next = next;
    this.prev = prev;
    this.child = child;
  }
}

public ListNode Flatten(ListNode head) {
  if (head == null) return head;

  var stack = new Stack<ListNode>();
  ListNode current = head;

  while (current != null) {
    if (current.child != null) {
      if (current.next != null) stack.Push(current.next);

      current.next = current.child;
      current.next.prev = current;
      current.child = null;
    }

    if (current.next == null && stack.Count > 0) {
      ListNode next = stack.Pop();
      current.next = next;
      next.prev = current;
    }

    current = current.next;
  }

  return head;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class ListNode:
    def __init__(self, val=0, next=None, prev=None, child=None):
        self.val = val
        self.next = next
        self.prev = prev
        self.child = child

def flatten(head):
    if not head:
        return head

    stack = []
    current = head

    while current:
        if current.child:
            if current.next:
                stack.append(current.next)

            current.next = current.child
            current.next.prev = current
            current.child = None

        if not current.next and stack:
            next_node = stack.pop()
            current.next = next_node
            next_node.prev = current

        current = current.next

    return head`,
              runnable: false,
            },
          ],
          time: 'O(n)',
          space: 'O(n)',
          takeaway: 'A stack remembers where the main chain paused while you dive into each child list.',
          explanation:
            'A doubly linked list with child pointers is essentially a tree where each node can have a next sibling and a first child. Flattening it means traversing in depth-first order and splicing child lists into the main next chain.\n\nWe use a stack to simulate the call stack of a recursive depth-first traversal:\n1. Walk the main chain (following next pointers).\n2. When we find a node with a child, we need to insert the child list between the current node and its next node. We save the current next node on the stack (so we can return to it later), then splice the child in.\n3. When we reach the end of a branch (current.next is null), we pop the saved next node from the stack and attach it, continuing the main chain.\n4. We clear the child pointer after splicing to avoid cycles.\n\nThe stack ensures depth-first order: when we encounter a child, we dive into it immediately, and the saved next nodes wait on the stack until the branch is exhausted.\n\nO(n) time: each node is visited once. O(n) space: the stack can hold up to O(n) nodes in the worst case.\n\nExample: [1, 2, 3, 4, 5, 6] with node 3 having child [7, 8].\n- Walk 1, 2, 3. At 3, child exists. Push 4 (3.next) onto stack. Splice 7 as 3.next.\n- Walk 7, 8. At 8 (end of child branch), next is null. Pop 4 from stack. Attach 4 as 8.next.\n- Walk 4, 5, 6. Done.\n- Result: [1, 2, 3, 7, 8, 4, 5, 6]. ✓',
          tests: [
            {
              label: 'head = [1,2,3,4,5,6], node 3 has child [7,8]',
              run: 'var nodes = []; for (var i = 1; i <= 6; i++) nodes.push(new ListNode(i)); for (var j = 0; j < 5; j++) { nodes[j].next = nodes[j + 1]; nodes[j + 1].prev = nodes[j] } var child = [new ListNode(7), new ListNode(8)]; child[0].next = child[1]; child[1].prev = child[0]; nodes[2].child = child[0]; return listToArray(flatten(nodes[0]))',
              expected: [1, 2, 3, 7, 8, 4, 5, 6],
            },
            {
              label: 'nested children: [1,2], node 1 has child [3], node 3 has child [4]',
              run: 'var one = new ListNode(1); var two = new ListNode(2); one.next = two; two.prev = one; var three = new ListNode(3); one.child = three; var four = new ListNode(4); three.child = four; return listToArray(flatten(one))',
              expected: [1, 3, 4, 2],
            },
            {
              label: 'head = [1,2,3] with no children',
              run: 'return listToArray(flatten(buildList([1,2,3])))',
              expected: [1, 2, 3],
            },
            {
              label: 'prev pointers stay consistent after flatten',
              run: 'var nodes = []; for (var i = 1; i <= 4; i++) nodes.push(new ListNode(i)); for (var j = 0; j < 3; j++) { nodes[j].next = nodes[j + 1]; nodes[j + 1].prev = nodes[j] } var child = new ListNode(9); nodes[1].child = child; var flat = flatten(nodes[0]); var ok = true; var node = flat; while (node.next) { if (node.next.prev !== node) ok = false; node = node.next } return ok',
              expected: true,
            },
          ],
        },
      ],
    },
  ],
}

export default linkedList
