import type { StriverModule } from '../../types'

const tries: StriverModule = {
  id: 'tries',
  name: 'Tries',
  emoji: '🌳',
  blurb: 'Prefix trees for fast lookups, distinct substrings and maximum XOR.',
  patterns: [
    {
      name: 'Trie',
        description: "A trie (prefix tree) stores strings character by character. Each node has children for possible next characters and a flag marking word endings. Insert, search, and prefix search all run in O(L) where L is the word length — independent of the number of stored words.",
        keyConcepts: ["Prefix tree nodes","Child map (character → node)","Word end flag","O(L) per operation","Prefix-based queries"],
      problems: [
        {
          id: 166,
          title: 'Trie Implementation and Advanced Operations',
          slug: 'trie-implementation-and-advanced-operations',
          difficulty: 'Core',
          summary:
            'Build a trie that supports inserting words, searching for words and prefixes, counting equal words, counting words with a prefix, and erasing a word.',
          examples: [
            {
              input: "insert('apple'); insert('apple'); insert('app')",
              output:
                "search('apple') = true; countWordsEqualTo('apple') = 2; countWordsStartingWith('app') = 3",
            },
            { input: "erase('apple'); countWordsEqualTo('apple')", output: '1' },
          ],
          approach:
            'Each node holds a map of child characters, a word count for words ending there, and a prefix count for words passing through. Insert increments the prefix count on every node along the path and the word count on the final node. Search and startsWith simply follow the characters; the two count methods read the stored counters at the final node. Erase decrements along the path and prunes a branch as soon as its prefix count drops to zero.',
          code: `class TrieNode {
  constructor() {
    this.children = new Map()
    this.wordCount = 0
    this.prefixCount = 0
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode()
  }

  insert(word) {
    let node = this.root

    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode())
      }
      node = node.children.get(char)
      node.prefixCount++
    }

    node.wordCount++
  }

  find(word) {
    let node = this.root

    for (const char of word) {
      if (!node.children.has(char)) return null
      node = node.children.get(char)
    }

    return node
  }

  search(word) {
    const node = this.find(word)
    return node !== null && node.wordCount > 0
  }

  startsWith(prefix) {
    return this.find(prefix) !== null
  }

  countWordsEqualTo(word) {
    const node = this.find(word)
    return node ? node.wordCount : 0
  }

  countWordsStartingWith(prefix) {
    const node = this.find(prefix)
    return node ? node.prefixCount : 0
  }

  erase(word) {
    if (!this.search(word)) return

    let node = this.root

    for (const char of word) {
      const child = node.children.get(char)
      child.prefixCount--

      if (child.prefixCount === 0) {
        node.children.delete(char)
        return
      }

      node = child
    }

    node.wordCount--
  }
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TrieNode {
  children: Map<string, TrieNode> = new Map()
  wordCount = 0
  prefixCount = 0
}

class Trie {
  root: TrieNode

  constructor() {
    this.root = new TrieNode()
  }

  insert(word: string): void {
    let node = this.root

    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode())
      }
      node = node.children.get(char)!
      node.prefixCount++
    }

    node.wordCount++
  }

  find(word: string): TrieNode | null {
    let node: TrieNode | null = this.root

    for (const char of word) {
      if (!node.children.has(char)) return null
      node = node.children.get(char)!
    }

    return node
  }

  search(word: string): boolean {
    const node = this.find(word)
    return node !== null && node.wordCount > 0
  }

  startsWith(prefix: string): boolean {
    return this.find(prefix) !== null
  }

  countWordsEqualTo(word: string): number {
    const node = this.find(word)
    return node ? node.wordCount : 0
  }

  countWordsStartingWith(prefix: string): number {
    const node = this.find(prefix)
    return node ? node.prefixCount : 0
  }

  erase(word: string): void {
    if (!this.search(word)) return

    let node: TrieNode = this.root

    for (const char of word) {
      const child = node.children.get(char)!
      child.prefixCount--

      if (child.prefixCount === 0) {
        node.children.delete(char)
        return
      }

      node = child
    }

    node.wordCount--
  }
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TrieNode {
  public Dictionary<char, TrieNode> Children = new();
  public int WordCount = 0;
  public int PrefixCount = 0;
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
      node.PrefixCount++;
    }

    node.WordCount++;
  }

  private TrieNode? Find(string word) {
    var node = Root;

    foreach (char ch in word) {
      if (!node.Children.ContainsKey(ch)) return null;
      node = node.Children[ch];
    }

    return node;
  }

  public bool Search(string word) {
    var node = Find(word);
    return node != null && node.WordCount > 0;
  }

  public bool StartsWith(string prefix) {
    return Find(prefix) != null;
  }

  public int CountWordsEqualTo(string word) {
    var node = Find(word);
    return node?.WordCount ?? 0;
  }

  public int CountWordsStartingWith(string prefix) {
    var node = Find(prefix);
    return node?.PrefixCount ?? 0;
  }

  public void Erase(string word) {
    if (!Search(word)) return;

    var node = Root;

    foreach (char ch in word) {
      var child = node.Children[ch];
      child.PrefixCount--;

      if (child.PrefixCount == 0) {
        node.Children.Remove(ch);
        return;
      }

      node = child;
    }

    node.WordCount--;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.word_count = 0
        self.prefix_count = 0

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
            node.prefix_count += 1

        node.word_count += 1

    def find(self, word: str):
        node = self.root

        for char in word:
            if char not in node.children:
                return None
            node = node.children[char]

        return node

    def search(self, word: str) -> bool:
        node = self.find(word)
        return node is not None and node.word_count > 0

    def starts_with(self, prefix: str) -> bool:
        return self.find(prefix) is not None

    def count_words_equal_to(self, word: str) -> int:
        node = self.find(word)
        return node.word_count if node else 0

    def count_words_starting_with(self, prefix: str) -> int:
        node = self.find(prefix)
        return node.prefix_count if node else 0

    def erase(self, word: str) -> None:
        if not self.search(word):
            return

        node = self.root

        for char in word:
            child = node.children[char]
            child.prefix_count -= 1

            if child.prefix_count == 0:
                del node.children[char]
                return

            node = child

        node.word_count -= 1`,
              runnable: false,
            },
          ],
          time: 'O(L) per operation, where L is the word length',
          space: 'O(total characters inserted)',
          takeaway: 'Two counters — end-of-word and prefix — answer both equality and prefix queries.',
          tests: [
            {
              label: 'insert apple twice and app, then read both counters',
              run: 'const t = new Trie(); t.insert("apple"); t.insert("apple"); t.insert("app"); return [t.search("apple"), t.search("app"), t.startsWith("ap"), t.countWordsEqualTo("apple"), t.countWordsStartingWith("app")]',
              expected: [true, true, true, 2, 3],
            },
            {
              label: 'erase one copy of apple and keep app intact',
              run: 'const t = new Trie(); t.insert("apple"); t.insert("apple"); t.insert("app"); t.erase("apple"); return [t.countWordsEqualTo("apple"), t.countWordsStartingWith("app"), t.search("app"), t.countWordsEqualTo("app")]',
              expected: [1, 2, true, 1],
            },
            {
              label: 'erasing a missing word is a no-op and erasing the last word prunes the branch',
              run: 'const t = new Trie(); t.insert("cat"); t.erase("dog"); t.erase("cat"); return [t.search("cat"), t.startsWith("ca"), t.countWordsStartingWith("c"), t.countWordsEqualTo("cat")]',
              expected: [false, false, 0, 0],
            },
          ],
        },
        {
          id: 167,
          title: 'Longest Word with All Prefixes',
          slug: 'longest-word-with-all-prefixes',
          difficulty: 'Core',
          summary:
            'Given a list of words, return the longest word whose every prefix is also in the list. Break ties by choosing the lexicographically smallest word.',
          examples: [
            { input: 'words = ["w","wo","wor","worl","world"]', output: '"world"' },
            {
              input: 'words = ["a","banana","app","appl","ap","apply","apple"]',
              output: '"apple"',
            },
          ],
          approach:
            'Insert every word into a trie and mark the node where each word ends. For a word to qualify, every node along its path must also be marked as a word ending, which means every prefix exists in the list. Check all input words this way and keep the best length, preferring the lexicographically smaller word on a tie. The trie makes each prefix check a short walk instead of a repeated list search.',
          code: `class TrieNode {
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

    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode())
      }
      node = node.children.get(char)
    }

    node.isWord = true
  }

  hasAllPrefixes(word) {
    let node = this.root

    for (const char of word) {
      node = node.children.get(char)

      if (!node || !node.isWord) return false
    }

    return true
  }
}

function longestWord(words) {
  const trie = new Trie()

  for (const word of words) {
    trie.insert(word)
  }

  let best = ''

  for (const word of words) {
    if (!trie.hasAllPrefixes(word)) continue

    const isLonger = word.length > best.length
    const isSmallerTie = word.length === best.length && word < best

    if (isLonger || isSmallerTie) best = word
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TrieNode {
  val: string
  children: Map<string, TrieNode> = new Map()
  isWord = false

  constructor(val: string) {
    this.val = val
  }
}

class Trie {
  root: TrieNode

  constructor() {
    this.root = new TrieNode('')
  }

  insert(word: string): void {
    let node: TrieNode = this.root

    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode(char))
      }
      node = node.children.get(char)!
    }

    node.isWord = true
  }

  hasAllPrefixes(word: string): boolean {
    let node: TrieNode = this.root

    for (const char of word) {
      node = node.children.get(char)!

      if (!node || !node.isWord) return false
    }

    return true
  }
}

function longestWord(words: string[]): string {
  const trie: Trie = new Trie()

  for (const word of words) {
    trie.insert(word)
  }

  let best: string = ''

  for (const word of words) {
    if (!trie.hasAllPrefixes(word)) continue

    const isLonger: boolean = word.length > best.length
    const isSmallerTie: boolean = word.length === best.length && word < best

    if (isLonger || isSmallerTie) best = word
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TrieNode {
  public char Val { get; }
  public Dictionary<char, TrieNode> Children = new();
  public bool IsWord = false;

  public TrieNode(char val) {
    Val = val;
  }
}

public class Trie {
  private readonly TrieNode Root;

  public Trie() {
    Root = new TrieNode('\\0');
  }

  public void Insert(string word) {
    TrieNode node = Root;

    foreach (char ch in word) {
      if (!node.Children.ContainsKey(ch)) {
        node.Children[ch] = new TrieNode(ch);
      }
      node = node.Children[ch];
    }

    node.IsWord = true;
  }

  public bool HasAllPrefixes(string word) {
    TrieNode node = Root;

    foreach (char ch in word) {
      if (!node.Children.ContainsKey(ch)) return false;
      node = node.Children[ch];

      if (!node.IsWord) return false;
    }

    return true;
  }
}

public string LongestWord(string[] words) {
  Trie trie = new Trie();

  foreach (string word in words) {
    trie.Insert(word);
  }

  string best = "";

  foreach (string word in words) {
    if (!trie.HasAllPrefixes(word)) continue;

    bool isLonger = word.Length > best.Length;
    bool isSmallerTie = word.Length == best.Length && string.Compare(word, best) < 0;

    if (isLonger || isSmallerTie) best = word;
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TrieNode:
    def __init__(self, val: str = ""):
        self.val = val
        self.children = {}
        self.is_word = False

class Trie:
    def __init__(self):
        self.root = TrieNode("")

    def insert(self, word: str) -> None:
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode(char)
            node = node.children[char]

        node.is_word = True

    def has_all_prefixes(self, word: str) -> bool:
        node = self.root

        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]

            if not node.is_word:
                return False

        return True

def longest_word(words: list[str]) -> str:
    trie = Trie()

    for word in words:
        trie.insert(word)

    best = ""

    for word in words:
        if not trie.has_all_prefixes(word):
            continue

        is_longer = len(word) > len(best)
        is_smaller_tie = len(word) == len(best) and word < best

        if is_longer or is_smaller_tie:
            best = word

    return best`,
              runnable: false,
            },
          ],
          time: 'O(total characters)',
          space: 'O(total characters)',
          takeaway: 'A word is buildable only when every node on its trie path is also a word end.',
          tests: [
            {
              label: 'chain of prefixes builds world',
              run: 'return longestWord(["w","wo","wor","worl","world"])',
              expected: 'world',
            },
            {
              label: 'longest buildable word wins, ties broken lexicographically',
              run: 'return longestWord(["a","banana","app","appl","ap","apply","apple"])',
              expected: 'apple',
            },
            {
              label: 'a gap in the prefix chain disqualifies longer words',
              run: 'return longestWord(["b","ba","ban","band","banana"])',
              expected: 'band',
            },
          ],
        },
        {
          id: 168,
          title: 'Number of distinct substrings in a string',
          slug: 'number-of-distinct-substrings-in-a-string',
          difficulty: 'Pro',
          summary:
            'Given a string s, count how many different substrings it contains. Repeated occurrences of the same text count only once.',
          examples: [
            { input: "s = 'ababa'", output: '9' },
            { input: "s = 'abc'", output: '6' },
          ],
          approach:
            'Insert every suffix of s into a trie, starting a fresh insertion at each index. A path from the root spells one substring, and shared prefixes reuse the same nodes. Every newly created node therefore represents a substring that has not appeared before, so counting new nodes counts distinct substrings. This avoids storing every substring in a Set and comparing them one by one.',
          code: `class TrieNode {
  constructor() {
    this.children = new Map()
  }
}

function countDistinctSubstrings(s) {
  const root = new TrieNode()
  let count = 0

  for (let start = 0; start < s.length; start++) {
    let node = root

    for (let end = start; end < s.length; end++) {
      const char = s[end]

      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode())
        count++
      }

      node = node.children.get(char)
    }
  }

  return count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TrieNode {
  children: Map<string, TrieNode> = new Map()
}

function countDistinctSubstrings(s: string): number {
  const root: TrieNode = new TrieNode()
  let count = 0

  for (let start = 0; start < s.length; start++) {
    let node: TrieNode = root

    for (let end = start; end < s.length; end++) {
      const char: string = s[end]

      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode())
        count++
      }

      node = node.children.get(char)!
    }
  }

  return count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TrieNode {
  public Dictionary<char, TrieNode> Children = new();
}

public int CountDistinctSubstrings(string s) {
  var root = new TrieNode();
  int count = 0;

  for (int start = 0; start < s.Length; start++) {
    TrieNode node = root;

    for (int end = start; end < s.Length; end++) {
      char ch = s[end];

      if (!node.Children.ContainsKey(ch)) {
        node.Children[ch] = new TrieNode();
        count++;
      }

      node = node.Children[ch];
    }
  }

  return count;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TrieNode:
    def __init__(self):
        self.children = {}

def count_distinct_substrings(s: str) -> int:
    root = TrieNode()
    count = 0

    for start in range(len(s)):
        node = root

        for end in range(start, len(s)):
            ch = s[end]

            if ch not in node.children:
                node.children[ch] = TrieNode()
                count += 1

            node = node.children[ch]

    return count`,
              runnable: false,
            },
          ],
          time: 'O(n²)',
          space: 'O(n²)',
          takeaway: 'Each new trie node is one new substring — count nodes, not occurrences.',
          tests: [
            {
              label: 'ababa has nine distinct substrings',
              run: 'return countDistinctSubstrings("ababa")',
              expected: 9,
            },
            {
              label: 'abc has six distinct substrings',
              run: 'return countDistinctSubstrings("abc")',
              expected: 6,
            },
            {
              label: 'aaaa has four distinct substrings',
              run: 'return countDistinctSubstrings("aaaa")',
              expected: 4,
            },
          ],
        },
        {
          id: 169,
          title: 'Maximum XOR of two numbers in an array',
          slug: 'maximum-xor-of-two-numbers-in-an-array',
          difficulty: 'Pro',
          summary:
            'Given an array of non-negative integers, return the largest XOR value produced by any two elements.',
          examples: [
            { input: 'nums = [3,10,5,25,2,8]', output: '28' },
            { input: 'nums = [0]', output: '0' },
          ],
          approach:
            'Store every number in a binary trie, one bit per level from the most significant bit down. To maximize XOR for a number, greedily take the opposite bit whenever that branch exists, because a 1 in the current bit beats anything the lower bits can offer. If the opposite branch is missing, follow the same bit instead. Taking the best result across all numbers gives the maximum XOR pair.',
          code: `class TrieNode {
  constructor() {
    this.children = [null, null]
  }
}

function findMaximumXOR(nums) {
  const root = new TrieNode()

  for (const num of nums) {
    let node = root

    for (let bit = 30; bit >= 0; bit--) {
      const value = (num >> bit) & 1

      if (!node.children[value]) {
        node.children[value] = new TrieNode()
      }

      node = node.children[value]
    }
  }

  let best = 0

  for (const num of nums) {
    let node = root
    let current = 0

    for (let bit = 30; bit >= 0; bit--) {
      const value = (num >> bit) & 1
      const wanted = 1 - value

      if (node.children[wanted]) {
        current |= 1 << bit
        node = node.children[wanted]
      } else {
        node = node.children[value]
      }
    }

    best = Math.max(best, current)
  }

  return best
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TrieNode {
  children: [TrieNode | null, TrieNode | null] = [null, null]
}

function findMaximumXOR(nums: number[]): number {
  const root: TrieNode = new TrieNode()

  for (const num of nums) {
    let node: TrieNode = root

    for (let bit = 30; bit >= 0; bit--) {
      const value: number = (num >> bit) & 1

      if (!node.children[value]) {
        node.children[value] = new TrieNode()
      }

      node = node.children[value]!
    }
  }

  let best = 0

  for (const num of nums) {
    let node: TrieNode = root
    let current = 0

    for (let bit = 30; bit >= 0; bit--) {
      const value: number = (num >> bit) & 1
      const wanted: number = 1 - value

      if (node.children[wanted]) {
        current |= 1 << bit
        node = node.children[wanted]!
      } else {
        node = node.children[value]!
      }
    }

    best = Math.max(best, current)
  }

  return best
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public class TrieNode {
  public TrieNode[] Children = new TrieNode[2];
}

public int FindMaximumXOR(int[] nums) {
  TrieNode root = new TrieNode();

  foreach (int num in nums) {
    TrieNode node = root;

    for (int bit = 30; bit >= 0; bit--) {
      int value = (num >> bit) & 1;

      if (node.Children[value] == null) {
        node.Children[value] = new TrieNode();
      }

      node = node.Children[value];
    }
  }

  int best = 0;

  foreach (int num in nums) {
    TrieNode node = root;
    int current = 0;

    for (int bit = 30; bit >= 0; bit--) {
      int value = (num >> bit) & 1;
      int wanted = 1 - value;

      if (node.Children[wanted] != null) {
        current |= 1 << bit;
        node = node.Children[wanted];
      } else {
        node = node.Children[value];
      }
    }

    best = Math.Max(best, current);
  }

  return best;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TrieNode:
    def __init__(self):
        self.children = [None, None]

def find_maximum_xor(nums: list[int]) -> int:
    root = TrieNode()

    for num in nums:
        node = root

        for bit in range(30, -1, -1):
            value = (num >> bit) & 1

            if node.children[value] is None:
                node.children[value] = TrieNode()

            node = node.children[value]

    best = 0

    for num in nums:
        node = root
        current = 0

        for bit in range(30, -1, -1):
            value = (num >> bit) & 1
            wanted = 1 - value

            if node.children[wanted] is not None:
                current |= 1 << bit
                node = node.children[wanted]
            else:
                node = node.children[value]

        best = max(best, current)

    return best`,
              runnable: false,
            },
          ],
          time: 'O(31n)',
          space: 'O(31n)',
          takeaway: 'Greedily choosing the opposite bit at each level maximizes XOR from the top down.',
          tests: [
            {
              label: 'maximum XOR in a mixed array',
              run: 'return findMaximumXOR([3,10,5,25,2,8])',
              expected: 28,
            },
            {
              label: 'single element can only XOR with itself',
              run: 'return findMaximumXOR([0])',
              expected: 0,
            },
            {
              label: 'two values that differ in every bit',
              run: 'return findMaximumXOR([2,4])',
              expected: 6,
            },
          ],
        },
        {
          id: 170,
          title: 'Maximum Xor with an element from an array',
          slug: 'maximum-xor-with-an-element-from-an-array',
          difficulty: 'Pro',
          summary:
            'Each query is a pair [x, limit]. For every query, return the maximum x XOR nums[j] among values no larger than limit, or -1 if no value qualifies.',
          examples: [
            {
              input:
                'nums = [0,1,2,3,4], queries = [[3,1],[1,3],[5,6]]',
              output: '[3,3,7]',
            },
            { input: 'nums = [1,2,3], queries = [[10,0]]', output: '[-1]' },
          ],
          approach:
            'Sort the queries by their limit and sort a copy of nums by value. Sweep the queries from smallest limit upward, inserting every number that now fits into a binary trie. For each query, greedily walk the trie taking the opposite bit whenever possible, exactly like the plain maximum XOR problem. Save the result at the query&rsquo;s original index so the reordered sweep still returns answers in input order.',
          code: `class TrieNode {
  constructor() {
    this.children = [null, null]
  }
}

function insert(root, num) {
  let node = root

  for (let bit = 30; bit >= 0; bit--) {
    const value = (num >> bit) & 1

    if (!node.children[value]) {
      node.children[value] = new TrieNode()
    }

    node = node.children[value]
  }
}

function maximizeXor(nums, queries) {
  const sortedNums = [...nums].sort((a, b) => a - b)
  const order = queries.map((_, index) => index)
  order.sort((a, b) => queries[a][1] - queries[b][1])

  const root = new TrieNode()
  const answers = new Array(queries.length).fill(-1)
  let inserted = 0

  for (const index of order) {
    const [value, limit] = queries[index]

    while (inserted < sortedNums.length && sortedNums[inserted] <= limit) {
      insert(root, sortedNums[inserted])
      inserted++
    }

    if (inserted === 0) {
      answers[index] = -1
      continue
    }

    let node = root
    let current = 0

    for (let bit = 30; bit >= 0; bit--) {
      const bitValue = (value >> bit) & 1
      const wanted = 1 - bitValue

      if (node.children[wanted]) {
        current |= 1 << bit
        node = node.children[wanted]
      } else {
        node = node.children[bitValue]
      }
    }

    answers[index] = current
  }

  return answers
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `class TrieNode {
  children: [TrieNode | null, TrieNode | null] = [null, null]
}

function insert(root: TrieNode, num: number): void {
  let node: TrieNode = root

  for (let bit = 30; bit >= 0; bit--) {
    const value: number = (num >> bit) & 1

    if (!node.children[value]) {
      node.children[value] = new TrieNode()
    }

    node = node.children[value]!
  }
}

function maximizeXor(nums: number[], queries: number[][]): number[] {
  const sortedNums: number[] = [...nums].sort((a, b) => a - b)
  const order: number[] = queries.map((_, index) => index)
  order.sort((a, b) => queries[a][1] - queries[b][1])

  const root: TrieNode = new TrieNode()
  const answers: number[] = new Array(queries.length).fill(-1)
  let inserted = 0

  for (const index of order) {
    const [value, limit] = queries[index]

    while (inserted < sortedNums.length && sortedNums[inserted] <= limit) {
      insert(root, sortedNums[inserted])
      inserted++
    }

    if (inserted === 0) {
      answers[index] = -1
      continue
    }

    let node: TrieNode = root
    let current = 0

    for (let bit = 30; bit >= 0; bit--) {
      const bitValue: number = (value >> bit) & 1
      const wanted: number = 1 - bitValue

      if (node.children[wanted]) {
        current |= 1 << bit
        node = node.children[wanted]!
      } else {
        node = node.children[bitValue]!
      }
    }

    answers[index] = current
  }

  return answers
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `using System;
using System.Linq;

public class TrieNode {
  public TrieNode[] Children = new TrieNode[2];
}

public class Solution {
  public int[] MaximizeXor(int[] nums, int[][] queries) {
    var sortedNums = nums.OrderBy(x => x).ToArray();
    var results = new int[queries.Length];
    var root = new TrieNode();

    var order = Enumerable.Range(0, queries.Length).ToArray();
    Array.Sort(order, (a, b) => queries[a][1].CompareTo(queries[b][1]));

    int inserted = 0;

    foreach (var idx in order) {
      int value = queries[idx][0];
      int limit = queries[idx][1];

      while (inserted < sortedNums.Length && sortedNums[inserted] <= limit) {
        Insert(root, sortedNums[inserted]);
        inserted++;
      }

      if (inserted == 0) {
        results[idx] = -1;
        continue;
      }

      TrieNode node = root;
      int current = 0;

      for (int bit = 30; bit >= 0; bit--) {
        int valueBit = (value >> bit) & 1;
        int wanted = 1 - valueBit;

        if (node.Children[wanted] != null) {
          current |= 1 << bit;
          node = node.Children[wanted];
        } else {
          node = node.Children[value];
        }
      }

      results[idx] = current;
    }

    return results;
  }

  private void Insert(TrieNode root, int num) {
    TrieNode node = root;

    for (int bit = 30; bit >= 0; bit--) {
      int value = (num >> bit) & 1;

      if (node.Children[value] == null) {
        node.Children[value] = new TrieNode();
      }

      node = node.Children[value];
    }
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `class TrieNode:
    def __init__(self):
        self.children = [None, None]

def insert(root, num):
    node = root

    for bit in range(30, -1, -1):
        value = (num >> bit) & 1

        if node.children[value] is None:
            node.children[value] = TrieNode()

        node = node.children[value]

def maximize_xor(nums, queries):
    sorted_nums = sorted(nums)
    order = sorted(range(len(queries)), key=lambda i: queries[i][1])

    root = TrieNode()
    answers = [-1] * len(queries)
    inserted = 0

    for idx in order:
        val, limit = queries[idx]

        while inserted < len(sorted_nums) and sorted_nums[inserted] <= limit:
            insert(root, sorted_nums[inserted])
            inserted += 1

        if inserted == 0:
            answers[idx] = -1
            continue

        node = root
        current = 0

        for bit in range(30, -1, -1):
            bit_val = (val >> bit) & 1
            wanted = 1 - bit_val

            if node.children[wanted] is not None:
                current |= 1 << bit
                node = node.children[wanted]
            else:
                node = node.children[bit_val]

        answers[idx] = current

    return answers`,
              runnable: false,
            },
          ],
          time: 'O(31n)',
          space: 'O(31n)',
          takeaway: 'Greedily choosing the opposite bit at each level maximizes XOR from the top down.',
          tests: [
            {
              label: 'maximum XOR in a mixed array',
              run: 'return maximizeXor([0,1,2,3,4], [[3,1],[1,3],[5,6]])',
              expected: [3, 3, 7],
            },
            {
              label: 'no value qualifies returns -1',
              run: 'return maximizeXor([1,2,3], [[10,0]])',
              expected: [-1],
            },
            {
              label: 'limit allows no insertion',
              run: 'return maximizeXor([5,6,7], [[1,0]])',
              expected: [-1],
            },
          ],
        },
      ],
    },
  ],
}

export default tries
