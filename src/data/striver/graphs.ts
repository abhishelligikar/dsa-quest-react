import type { StriverModule } from '../../types'

const graphs: StriverModule = {
  id: 'graphs',
  name: 'Graphs',
  emoji: '🕸️',
  blurb: 'Traversals, topological order, shortest paths and disjoint sets.',
  patterns: [
    {
      name: 'BFS / DFS',
        description: "Graph traversal visits every reachable node. BFS uses a queue and explores layer by layer (shortest path on unweighted graphs). DFS uses a stack or recursion and explores as deep as possible before backtracking. Both mark visited nodes to avoid cycles.",
        keyConcepts: ["Adjacency list / matrix","Visited set","Queue for BFS, stack/recursion for DFS","O(V + E) time","Cycle detection"],
      problems: [
        {
          id: 118,
          title: 'Flood fill algorithm',
          slug: 'flood-fill-algorithm',
          difficulty: 'Core',
          summary:
            'You are given a grid of colours and a starting cell. Repaint the start cell and every cell connected to it through the same original colour, then return the grid.',
          examples: [
            {
              input:
                'image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2',
              output: '[[2,2,2],[2,2,0],[2,0,1]]',
            },
          ],
          approach:
            'Treat each cell as a graph node connected to its four neighbours. Record the original colour, then run a stack-based DFS that repaints a cell and pushes its neighbours. Skipping cells that no longer match the original colour keeps the walk inside one region. If the new colour equals the old one, return immediately so the walk cannot loop forever.',
          code: `function floodFill(image, sr, sc, color) {
  const original = image[sr][sc]
  if (original === color) return image

  const rows = image.length
  const cols = image[0].length
  const stack = [[sr, sc]]
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  while (stack.length > 0) {
    const [r, c] = stack.pop()

    if (r < 0 || r >= rows || c < 0 || c >= cols) continue
    if (image[r][c] !== original) continue

    image[r][c] = color

    for (const [dr, dc] of directions) {
      stack.push([r + dr, c + dc])
    }
  }

  return image
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {
  const original = image[sr][sc]
  if (original === color) return image

  const rows = image.length
  const cols = image[0].length
  const stack: [number, number][] = [[sr, sc]]
  const directions: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  while (stack.length > 0) {
    const [r, c] = stack.pop()

    if (r < 0 || r >= rows || c < 0 || c >= cols) continue
    if (image[r][c] !== original) continue

    image[r][c] = color

    for (const [dr, dc] of directions) {
      stack.push([r + dr, c + dc])
    }
  }

  return image
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[][] FloodFill(int[][] image, int sr, int sc, int color) {
  int original = image[sr][sc];
  if (original == color) return image;

  int rows = image.Length;
  int cols = image[0].Length;
  var stack = new Stack<(int, int)>();
  stack.Push((sr, sc));

  int[] dr = { 1, -1, 0, 0 };
  int[] dc = { 0, 0, 1, -1 };

  while (stack.Count > 0) {
    var (r, c) = stack.Pop();

    if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
    if (image[r][c] != original) continue;

    image[r][c] = color;

    stack.Push((r + dr[0], c + dc[0]));
    stack.Push((r + dr[1], c + dc[1]));
    stack.Push((r + dr[2], c + dc[2]));
    stack.Push((r + dr[3], c + dc[3]));
  }

  return image;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def flood_fill(image, sr, sc, color):
    original = image[sr][sc]
    if original == color:
        return image

    rows = len(image)
    cols = len(image[0])
    stack = [(sr, sc)]
    directions = [(1, 0), (-1, 0), (0, 1), (0, -1)]

    while stack:
        r, c = stack.pop()

        if r < 0 or r >= rows or c < 0 or c >= cols:
            continue
        if image[r][c] != original:
            continue

        image[r][c] = color

        for dr, dc in directions:
            stack.append((r + dr, c + dc))

    return image`,
              runnable: false,
            },
          ],
          time: 'O(nm)',
          space: 'O(nm)',
          takeaway: 'Flood fill is just DFS on a grid — repaint a cell so you never enter it twice.',
          explanation:
            'Treat each cell as a graph node connected to its four neighbours. Record the original colour, then run a stack-based DFS that repaints a cell and pushes its neighbours. Skipping cells that no longer match the original colour keeps the walk inside one region. If the new colour equals the old one, return immediately so the walk cannot loop forever.\n\nExample: image = [[1,1,1],[1,1,0],[1,0,1]], start at (1,1), colour = 2.\n- Push (1,1). Pop (1,1): colour 1 == 2? No, recolour to 2. Push neighbours (0,1),(2,1),(1,0),(1,2).\n- ...continue until stack empty.\n- Result: [[2,2,2],[2,2,0],[2,0,1]]. ✓',
          tests: [
            {
              label: 'grid = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2',
              run: 'var grid = [[1,1,1],[1,1,0],[1,0,1]]; floodFill(grid, 1, 1, 2); return grid',
              expected: [[2,2,2],[2,2,0],[2,0,1]],
            },
            {
              label: 'new colour equals the original colour leaves the grid unchanged',
              run: 'var grid = [[1,1],[1,0]]; floodFill(grid, 0, 0, 1); return grid',
              expected: [[1,1],[1,0]],
            },
            {
              label: 'isolated start cell is repainted on its own',
              run: 'var grid = [[0,0,0],[0,1,0],[0,0,0]]; floodFill(grid, 1, 1, 5); return grid',
              expected: [[0,0,0],[0,5,0],[0,0,0]],
            },
          ],
        },
        {
          id: 119,
          title: 'Number of islands',
          slug: 'number-of-islands',
          difficulty: 'Core',
          summary:
            'Given a grid of "1" (land) and "0" (water), count how many separate islands of 4-directionally connected land it contains.',
          examples: [
            {
              input:
                'grid = [["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]',
              output: '3',
            },
          ],
          approach:
            'Scan every cell; each unvisited "1" starts a new island. Run DFS from that cell and sink the whole island by writing "0" into each visited land cell. Because the flood fills all connected land, later scans only find genuinely new islands. Four-directional moves match the definition of connectivity in the problem.',
          code: `function numIslands(grid) {
  const rows = grid.length
  const cols = grid[0].length
  let count = 0

  function sink(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return
    if (grid[r][c] !== '1') return

    grid[r][c] = '0'

    sink(r + 1, c)
    sink(r - 1, c)
    sink(r, c + 1)
    sink(r, c - 1)
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++
        sink(r, c)
      }
    }
  }

  return count
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function numIslands(grid: string[][]): number {
  const rows = grid.length
  const cols = grid[0].length
  let count = 0

  function sink(r: number, c: number): void {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return
    if (grid[r][c] !== '1') return

    grid[r][c] = '0'

    sink(r + 1, c)
    sink(r - 1, c)
    sink(r, c + 1)
    sink(r, c - 1)
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++
        sink(r, c)
      }
    }
  }

  return count
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int NumIslands(char[][] grid) {
  int rows = grid.Length;
  int cols = grid[0].Length;
  int count = 0;

  void Sink(int r, int c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (grid[r][c] != '1') return;

    grid[r][c] = '0';

    Sink(r + 1, c);
    Sink(r - 1, c);
    Sink(r, c + 1);
    Sink(r, c - 1);
  }

  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      if (grid[r][c] == '1') {
        count++;
        Sink(r, c);
      }
    }
  }

  return count;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def num_islands(grid):
    rows = len(grid)
    cols = len(grid[0])
    count = 0

    def sink(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols:
            return
        if grid[r][c] != '1':
            return

        grid[r][c] = '0'

        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                sink(r, c)

    return count`,
              runnable: false,
            },
          ],
          time: 'O(nm)',
          space: 'O(nm)',
          takeaway: 'Sink each island as you count it — every cell is visited only once.',
          explanation:
            'Scan every cell; each unvisited "1" starts a new island. Run DFS from that cell and sink the whole island by writing "0" into each visited land cell. Because the flood fills all connected land, later scans only find genuinely new islands.\n\nO(rows × cols) time: each cell is visited once. O(rows × cols) space: recursion depth in the worst case.\n\nExample: grid = [["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]].\n- (0,0) is "1": count = 1, sink the whole top-left 2×2 block.\n- (0,2) is "0": skip.\n- (0,3) is "0": skip.\n- (1,0) is now "0": skip.\n- ...\n- (2,2) is "1": count = 2, sink it.\n- (3,3) is "1": count = 3, sink it.\n- Result: 3. ✓',
          tests: [
            {
              label: 'grid = [["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]',
              run: 'return numIslands([["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]])',
              expected: 3,
            },
            {
              label: 'all water has no islands',
              run: 'return numIslands([["0","0"],["0","0"]])',
              expected: 0,
            },
            {
              label: 'a single row of connected land is one island',
              run: 'return numIslands([["1","1","1"]])',
              expected: 1,
            },
          ],
        },
        {
          id: 120,
          title: 'Rotten Oranges',
          slug: 'rotten-oranges',
          difficulty: 'Core',
          summary:
            'Each cell is empty (0), a fresh orange (1) or a rotten orange (2). Every minute a rotten orange rots its four neighbours; return the minutes until no fresh orange remains, or -1 if some never rot.',
          examples: [
            {
              input:
                'grid = [[2,1,1],[1,1,0],[0,1,1]]',
              output: '4',
            },
            {
              input:
                'grid = [[2,1,1],[0,1,1],[1,0,1]]',
              output: '-1',
            },
          ],
          approach:
            'This is multi-source BFS: all rotten oranges start in the queue at minute 0. Process the queue level by level, where one level is one minute, and rot fresh neighbours as you expand. Rotten cells are marked immediately so they never enter the queue twice. If fresh oranges remain after the queue empties, they were unreachable, so return -1.',
          code: `function orangesRotting(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const queue = []
  let fresh = 0

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c])
      else if (grid[r][c] === 1) fresh++
    }
  }

  if (fresh === 0) return 0

  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  let minutes = 0
  let head = 0

  while (head < queue.length) {
    const levelSize = queue.length - head
    let rotted = false

    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++]

      for (const [dr, dc] of directions) {
        const nr = r + dr
        const nc = c + dc

        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
        if (grid[nr][nc] !== 1) continue

        grid[nr][nc] = 2
        fresh--
        rotted = true
        queue.push([nr, nc])
      }
    }

    if (rotted) minutes++
  }

  return fresh === 0 ? minutes : -1
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function orangesRotting(grid: number[][]): number {
  const rows = grid.length
  const cols = grid[0].length
  const queue: [number, number][] = []
  let fresh = 0

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c])
      else if (grid[r][c] === 1) fresh++
    }
  }

  if (fresh === 0) return 0

  const directions: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  let minutes = 0
  let head = 0

  while (head < queue.length) {
    const levelSize = queue.length - head
    let rotted = false

    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++]

      for (const [dr, dc] of directions) {
        const nr = r + dr
        const nc = c + dc

        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
        if (grid[nr][nc] !== 1) continue

        grid[nr][nc] = 2
        fresh--
        rotted = true
        queue.push([nr, nc])
      }
    }

    if (rotted) minutes++
  }

  return fresh === 0 ? minutes : -1
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int OrangesRotting(int[][] grid) {
  int rows = grid.Length;
  int cols = grid[0].Length;
  var queue = new Queue<(int, int)>();
  int fresh = 0;

  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      if (grid[r][c] == 2) queue.Enqueue((r, c));
      else if (grid[r][c] == 1) fresh++;
    }
  }

  if (fresh == 0) return 0;

  int[] dr = { 1, -1, 0, 0 };
  int[] dc = { 0, 0, 1, -1 };
  int minutes = 0;
  int head = 0;

  while (head < queue.Count) {
    int levelSize = queue.Count - head;
    bool rotted = false;

    for (int i = 0; i < levelSize; i++) {
      var (r, c) = queue[head++];

      for (int d = 0; d < 4; d++) {
        int nr = r + dr[d];
        int nc = c + dc[d];

        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        if (grid[nr][nc] != 1) continue;

        grid[nr][nc] = 2;
        fresh--;
        rotted = true;
        queue.Enqueue((nr, nc));
      }
    }

    if (rotted) minutes++;
  }

  return fresh == 0 ? minutes : -1;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `from collections import deque

def oranges_rotting(grid):
    rows = len(grid)
    cols = len(grid[0])
    queue = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    if fresh == 0:
        return 0

    directions = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    minutes = 0
    head = 0

    while head < len(queue):
        level_size = len(queue) - head
        rotted = False

        for _ in range(level_size):
            r, c = queue[head]
            head += 1

            for dr, dc in directions:
                nr, nc = r + dr, c + dc

                if nr < 0 or nr >= rows or nc < 0 or nc >= cols:
                    continue
                if grid[nr][nc] != 1:
                    continue

                grid[nr][nc] = 2
                fresh -= 1
                rotted = True
                queue.append((nr, nc))

        if rotted:
            minutes += 1

    return minutes if fresh == 0 else -1`,
              runnable: false,
            },
          ],
          time: 'O(nm)',
          space: 'O(nm)',
          takeaway: 'Start BFS from every rotten orange at once — each level is exactly one minute.',
          explanation:
            'Multi-source BFS: all rotten oranges start in the queue at minute 0. Each level of BFS represents one minute passing. Each level of BFS represents one minute passing.\n\nEach step:\n- Pop all cells currently in the queue (these are the currently rotten oranges).\n- For each, rot all fresh neighbours (value 1) and add them to the queue.\n- If any fresh orange rotted, increment minutes.\n\nWhen the queue is empty, if any fresh oranges remain they were unreachable, return -1.\n\nExample: grid = [[2,1,1],[1,1,0],[0,1,1]].\n- Queue: [(0,0)]. fresh = 5.\n- Minute 0: rot (0,1) and (1,0). Queue = [(0,1), (1,0)]. fresh = 3. minutes = 1.\n- Minute 1: rot (0,2) from (0,1) and (1,1) from (1,0). Queue = [(0,2), (1,1)]. fresh = 1. minutes = 2.\n- Minute 2: rot (1,2) from (0,2) and (2,1) from (1,1). Queue = [(1,2), (2,1)]. fresh = 0. minutes = 3.\n- Minute 3: rot (2,2) from (1,2). Queue = [(2,2)]. fresh = 0. minutes = 4.\n- Minute 4: nothing new. minutes = 4. ✓',
          tests: [
            {
              label: 'grid = [[2,1,1],[1,1,0],[0,1,1]]',
              run: 'return orangesRotting([[2,1,1],[1,1,0],[0,1,1]])',
              expected: 4,
            },
            {
              label: 'grid = [[2,1,1],[0,1,1],[1,0,1]] has an unreachable orange',
              run: 'return orangesRotting([[2,1,1],[0,1,1],[1,0,1]])',
              expected: -1,
            },
            {
              label: 'no fresh oranges means zero minutes',
              run: 'return orangesRotting([[0,2]])',
              expected: 0,
            },
          ],
        },
        {
          id: 121,
          title: 'Distance of nearest cell having one',
          slug: 'distance-of-nearest-cell-having-one',
          difficulty: 'Pro',
          summary:
            'Given a binary matrix, return a matrix where each cell holds its distance to the nearest 1. Distance is measured in four-directional steps.',
          examples: [
            {
              input:
                'grid = [[0,0,0],[0,1,0],[0,0,0]]',
              output: '[[2,1,2],[1,0,1],[2,1,2]]',
            },
            {
              input: 'grid = [[0,1,1],[1,1,0],[0,1,0]]',
              output: '[[1,0,0],[0,0,1],[1,0,1]]',
            },
          ],
          approach:
            'Start BFS with every cell containing 1 in the queue at distance 0. Expanding outward level by level gives shortest distances because BFS visits cells in increasing step count. Each unvisited neighbour receives the current distance plus one. The first time a cell is reached is therefore already optimal, so it never needs updating.',
          code: `function nearest(grid) {
  const rows = grid.length
  const cols = grid[0].length
  const dist = Array.from({ length: rows }, () => Array(cols).fill(-1))
  const queue = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        dist[r][c] = 0
        queue.push([r, c])
      }
    }
  }

  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  let head = 0

  while (head < queue.length) {
    const [r, c] = queue[head++]

    for (const [dr, dc] of directions) {
      const nr = r + dr
      const nc = c + dc

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      if (dist[nr][nc] !== -1) continue

      dist[nr][nc] = dist[r][c] + 1
      queue.push([nr, nc])
    }
  }

  return dist
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function nearest(grid: number[][]): number[][] {
  const rows = grid.length
  const cols = grid[0].length
  const dist: number[][] = Array.from({ length: rows }, () => Array(cols).fill(-1))
  const queue: [number, number][] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        dist[r][c] = 0
        queue.push([r, c])
      }
    }
  }

  const directions: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  let head = 0

  while (head < queue.length) {
    const [r, c] = queue[head++]

    for (const [dr, dc] of directions) {
      const nr = r + dr
      const nc = c + dc

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      if (dist[nr][nc] !== -1) continue

      dist[nr][nc] = dist[r][c] + 1
      queue.push([nr, nc])
    }
  }

  return dist
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[][] Nearest(int[][] matrix) {
  int rows = matrix.Length;
  int cols = matrix[0].Length;
  int[][] dist = new int[rows][];
  for (int i = 0; i < rows; i++) dist[i] = new int[cols].Select(_ => -1).ToArray();

  var queue = new Queue<(int, int)>();

  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      if (matrix[r][c] == 1) {
        dist[r][c] = 0;
        queue.Enqueue((r, c));
      }
    }
  }

  int[] dr = { 1, -1, 0, 0 };
  int[] dc = { 0, 1, 0, -1 };
  int head = 0;

  while (head < queue.Count) {
    var (r, c) = queue[head++];

    for (int d = 0; d < 4; d++) {
      int nr = r + dr[d];
      int nc = c + dc[d];

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (dist[nr][nc] != -1) continue;

      dist[nr][nc] = dist[r][c] + 1;
      queue.Enqueue((nr, nc));
    }
  }

  return dist;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `from collections import deque

def nearest(grid):
    rows = len(grid)
    cols = len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]
    queue = deque()

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                dist[r][c] = 0
                queue.append((r, c))

    directions = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    head = 0

    while head < len(queue):
        r, c = queue[head]
        head += 1

        for dr, dc in directions:
            nr, nc = r + dr, c + dc

            if nr < 0 or nr >= rows or nc < 0 or nc >= cols:
                continue
            if dist[nr][nc] != -1:
                continue

            dist[nr][nc] = dist[r][c] + 1
            queue.append((nr, nc))

    return dist`,
              runnable: false,
            },
          ],
          time: 'O(nm)',
          space: 'O(nm)',
          takeaway: 'Seed BFS with all sources at distance zero to get every nearest distance in one pass.',
          explanation:
            'Multi-source BFS: all cells containing 1 start in the queue at distance 0. Each level of BFS represents one step of distance. We expand outward layer by layer, assigning each newly reached cell the current distance + 1.\n\nBecause BFS explores in order of distance, the first time we reach a cell is guaranteed to be its shortest distance. We never need to update it again.\n\nO(nm) time: each cell is enqueued and dequeued once. O(nm) space for the distance matrix and queue.\n\nExample: grid = [[0,1,1],[1,1,0],[0,1,0]].\n- Queue starts with all 1s at distance 0: (0,1),(0,2),(1,0),(1,1),(2,1).\n- Expand (0,1): neighbours (0,0)=1,(0,2) already 0,(1,1) already 0.\n- ...\n- Result: [[1,0,0],[0,0,1],[1,0,1]]. ✓',
          tests: [
            {
              label: 'grid = [[0,0,0],[0,1,0],[0,0,0]]',
              run: 'return nearest([[0,0,0],[0,1,0],[0,0,0]])',
              expected: [[2,1,2],[1,0,1],[2,1,2]],
            },
            {
              label: 'grid = [[0,1,1],[1,1,0],[0,1,0]]',
              run: 'return nearest([[0,1,1],[1,1,0],[0,1,0]])',
              expected: [[1,0,0],[0,0,1],[1,0,1]],
            },
            {
              label: 'a grid of all ones is all zeros',
              run: 'return nearest([[1,1],[1,1]])',
              expected: [[0,0],[0,0]],
            },
          ],
        },
      ],
    },
  ],
}

export default graphs
