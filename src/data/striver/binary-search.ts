import type { StriverModule } from '../../types'

const binarySearch: StriverModule = {
  id: 'binary-search',
  name: 'Binary Search',
  emoji: '🎯',
  blurb: 'Halve the search space — on arrays and on the answer itself.',
  patterns: [
    {
      name: 'Binary Search',
        description: "Binary search repeatedly halves a sorted search space. Compare the middle element to the target and discard the half that cannot contain the answer. O(log n) time instead of O(n).",
        keyConcepts: ["Sorted input","Divide and conquer","Low/high/mid indices","O(log n) time","Search on answer"],
      problems: [
        {
          id: 18,
          title: 'Find peak element',
          slug: 'find-peak-element',
          difficulty: 'Core',
          summary:
            'Given an array nums where every pair of neighbours differs, return the index of any peak element — one that is strictly greater than its neighbours.',
          examples: [
            { input: 'nums = [1,2,3,1]', output: '2' },
            { input: 'nums = [1,2,1,3,5,6,4]', output: '5' },
          ],
          approach:
            'Walk a binary search over indices. Compare nums[mid] with nums[mid + 1]: if the values are rising, a peak must exist somewhere to the right, so move low up; if they are falling, a peak exists at or to the left of mid, so move high down. The array edges count as negative infinity, which guarantees at least one peak, and each step safely discards a half that cannot hold the answer.',
          code: `function findPeakElement(nums) {
  let low = 0
  let high = nums.length - 1

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] < nums[mid + 1]) low = mid + 1
    else high = mid
  }

  return low
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findPeakElement(nums: number[]): number {
  let low = 0
  let high = nums.length - 1

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] < nums[mid + 1]) low = mid + 1
    else high = mid
  }

  return low
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindPeakElement(int[] nums) {
  int low = 0;
  int high = nums.Length - 1;

  while (low < high) {
    int mid = (low + high) / 2;

    if (nums[mid] < nums[mid + 1]) low = mid + 1;
    else high = mid;
  }

  return low;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_peak_element(nums):
    low = 0
    high = len(nums) - 1

    while low < high:
        mid = (low + high) // 2

        if nums[mid] < nums[mid + 1]:
            low = mid + 1
        else:
            high = mid

    return low`,
              runnable: false,
            },
          ],
          time: 'O(log n)',
          space: 'O(1)',
          takeaway: 'Follow the slope: rising means the peak is to the right, falling means it is here or left.',
          pitfall: 'Do NOT use high = mid - 1 when nums[mid] >= nums[mid + 1] — mid itself could be the peak, so keep it alive with high = mid.',
          explanation:
            'A peak element is simply one that is larger than both of its neighbours. If you look at any spot in the array and the values are still rising as you move right, then a peak must exist somewhere to your right — because even if the values keep rising all the way to the end, the last element counts as a peak (its right neighbour is treated as negative infinity).\n\nThat is the whole idea: binary search over indices. Look at the middle element and compare it with its right neighbour. If `nums[mid] < nums[mid + 1]`, the slope is still going up, so discard everything at mid and to the left — a peak cannot be hiding there. Move `low` to `mid + 1`.\n\nIf instead `nums[mid] >= nums[mid + 1]`, the slope is flattening or falling right at mid, so a peak exists at mid or somewhere to its left. Keep mid alive by moving `high` to `mid` (not `mid - 1`).\n\nRepeat until `low` and `high` meet. That meeting point is guaranteed to be a peak. Each loop halves the search space, so the runtime is O(log n) and only two integer variables are needed — O(1) space.',
          tests: [
            {
              label: 'nums = [1,2,3,1]',
              run: 'var a = [1,2,3,1]; var i = findPeakElement(a); return a[i] >= (a[i - 1] ?? -Infinity) && a[i] >= (a[i + 1] ?? -Infinity)',
              expected: true,
            },
            {
              label: 'nums = [1,2,1,3,5,6,4]',
              run: 'var a = [1,2,1,3,5,6,4]; var i = findPeakElement(a); return a[i] >= (a[i - 1] ?? -Infinity) && a[i] >= (a[i + 1] ?? -Infinity)',
              expected: true,
            },
            {
              label: 'single element edge case',
              run: 'var a = [5]; var i = findPeakElement(a); return a[i] >= (a[i - 1] ?? -Infinity) && a[i] >= (a[i + 1] ?? -Infinity)',
              expected: true,
            },
          ],
          animation: {
            title: 'Find peak element — follow the slope',
            steps: [
              {
                array: [1, 2, 3, 1],
                low: 0,
                high: 3,
                mid: 1,
                active: [1, 2],
                message: 'nums[mid]=2 < nums[mid+1]=3 — slope is rising, peak is to the right. Move low to mid+1.',
              },
              {
                array: [1, 2, 3, 1],
                low: 2,
                high: 3,
                mid: 2,
                active: [2, 3],
                message: 'nums[mid]=3 > nums[mid+1]=1 — slope is falling, peak is here or left. Move high to mid.',
              },
              {
                array: [1, 2, 3, 1],
                low: 2,
                high: 2,
                mid: 2,
                active: [2],
                message: 'low == high — peak found at index 2 with value 3.',
              },
            ],
          },
        },
        {
          id: 19,
          title: 'Find minimum in Rotated Sorted Array',
          slug: 'find-minimum-in-rotated-sorted-array',
          difficulty: 'Core',
          summary:
            'The sorted array was rotated at some pivot, so it now looks like two sorted runs. Return the smallest value in the array.',
          examples: [
            { input: 'nums = [3,4,5,1,2]', output: '1' },
            { input: 'nums = [4,5,6,7,0,1,2]', output: '0' },
          ],
          approach:
            'Binary search on the rotation using the right end as a reference. If nums[mid] > nums[high], the minimum lies strictly to the right of mid; otherwise it lies at mid or to the left. This works because the rotated array is two sorted runs, so the side that wraps around holds the smaller values. Setting high = mid keeps the candidate alive instead of skipping it.',
          code: `function findMin(nums) {
  let low = 0
  let high = nums.length - 1

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] > nums[high]) low = mid + 1
    else high = mid
  }

  return nums[low]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findMin(nums: number[]): number {
  let low = 0
  let high = nums.length - 1

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (nums[mid] > nums[high]) low = mid + 1
    else high = mid
  }

  return nums[low]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindMin(int[] nums) {
  int low = 0;
  int high = nums.Length - 1;

  while (low < high) {
    int mid = (low + high) / 2;

    if (nums[mid] > nums[high]) low = mid + 1;
    else high = mid;
  }

  return nums[low];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_min(nums):
    low = 0
    high = len(nums) - 1

    while low < high:
        mid = (low + high) // 2

        if nums[mid] > nums[high]:
            low = mid + 1
        else:
            high = mid

    return nums[low]`,
              runnable: false,
            },
          ],
          time: 'O(log n)',
          space: 'O(1)',
          takeaway: 'Compare the middle with the right end — the drop tells you which side wraps around.',
          explanation:
            'A rotated sorted array is really just two sorted pieces glued together. For example, `[4,5,6,7,0,1,2]` is `[4,5,6,7]` followed by `[0,1,2]`. The minimum value is the first element of the second piece — the place where the values "drop".\n\nBinary search finds that drop by comparing the middle element with the rightmost element. If `nums[mid] > nums[high]`, the middle is in the left (larger) sorted run, so the drop — and therefore the minimum — must be somewhere to the right of mid. Move `low` to `mid + 1`.\n\nIf `nums[mid] <= nums[high]`, the middle is already in the right (smaller) run or is the smallest element itself. The minimum is at mid or somewhere to its left, so keep mid as a candidate by setting `high = mid`. Never use `high = mid - 1`, because mid itself could be the answer.\n\nThe loop ends when `low == high`, pointing at the smallest value. O(log n) time, O(1) space.',
          tests: [
            {
              label: 'nums = [3,4,5,1,2]',
              run: 'return findMin([3,4,5,1,2])',
              expected: 1,
            },
            {
              label: 'nums = [4,5,6,7,0,1,2]',
              run: 'return findMin([4,5,6,7,0,1,2])',
              expected: 0,
            },
            {
              label: 'two element wrap',
              run: 'return findMin([2,1])',
              expected: 1,
            },
          ],
          animation: {
            title: 'Find minimum in rotated sorted array',
            steps: [
              {
                array: [3, 4, 5, 1, 2],
                low: 0,
                high: 4,
                mid: 2,
                active: [2, 4],
                message: 'nums[mid]=5 > nums[high]=2 — the drop is to the right. Move low to mid+1.',
              },
              {
                array: [3, 4, 5, 1, 2],
                low: 3,
                high: 4,
                mid: 3,
                active: [3, 4],
                message: 'nums[mid]=1 <= nums[high]=2 — the minimum is at mid or left. Move high to mid.',
              },
              {
                array: [3, 4, 5, 1, 2],
                low: 3,
                high: 3,
                mid: 3,
                active: [3],
                message: 'low == high — minimum found at index 3 with value 1.',
              },
            ],
          },
        },
        {
          id: 20,
          title: 'Search in rotated sorted array-II',
          slug: 'search-in-rotated-sorted-array-2',
          difficulty: 'Core',
          summary:
            'The sorted array was rotated and may contain duplicates. Given nums and a target, return true if the target appears in the array.',
          examples: [
            { input: 'nums = [2,5,6,0,0,1,2], target = 0', output: 'true' },
            { input: 'nums = [2,5,6,0,0,1,2], target = 3', output: 'false' },
          ],
          approach:
            'A rotated sorted array is still two sorted runs, so binary search works once you know which half is ordered. Compare nums[low], nums[mid] and nums[high]: when all three are equal, duplicates hide the orientation, so trim both ends by one. Otherwise identify the sorted half and check whether the target falls inside it, then discard the other half.',
          code: `function search(nums, target) {
  let low = 0
  let high = nums.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    if (nums[mid] === target) return true

    if (nums[low] === nums[mid] && nums[mid] === nums[high]) {
      low++
      high--
    } else if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) high = mid - 1
      else low = mid + 1
    } else {
      if (nums[mid] < target && target <= nums[high]) low = mid + 1
      else high = mid - 1
    }
  }

  return false
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function search(nums: number[], target: number): boolean {
  let low = 0
  let high = nums.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    if (nums[mid] === target) return true

    if (nums[low] === nums[mid] && nums[mid] === nums[high]) {
      low++
      high--
    } else if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) high = mid - 1
      else low = mid + 1
    } else {
      if (nums[mid] < target && target <= nums[high]) low = mid + 1
      else high = mid - 1
    }
  }

  return false
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public bool Search(int[] nums, int target) {
  int low = 0;
  int high = nums.Length - 1;

  while (low <= high) {
    int mid = (low + high) / 2;
    if (nums[mid] == target) return true;

    if (nums[low] == nums[mid] && nums[mid] == nums[high]) {
      low++;
      high--;
    } else if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) high = mid - 1;
      else low = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[high]) low = mid + 1;
      else high = mid - 1;
    }
  }

  return false;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def search(nums, target):
    low = 0
    high = len(nums) - 1

    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return True

        if nums[low] == nums[mid] == nums[high]:
            low += 1
            high -= 1
        elif nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1

    return False`,
              runnable: false,
            },
          ],
          time: 'O(log n) average, O(n) worst',
          space: 'O(1)',
          takeaway: 'Duplicates break the orientation, so trim both ends until the halves disagree.',
          explanation:
            'Without duplicates, a rotated sorted array lets you tell which half is sorted just by comparing the ends. With duplicates, that signal breaks: if `nums[low] == nums[mid] == nums[high]`, you cannot tell whether the rotation point is on the left, right, or hidden among the equal values.\n\nThe fix is simple but costs time in the worst case: when all three are equal, trim one element from each end (`low++` and `high--`) and try again. You are not skipping the target — if either end was the target, you would have already returned true when checking `nums[mid]` (or earlier steps).\n\nWhen the ends are not all equal, at least one half is guaranteed to be sorted. Check whether the target lies inside that sorted half using ordinary range comparisons. If it does, discard the other half; otherwise discard the sorted half and keep searching the rotated one.\n\nIn the average case this is O(log n), but if the array is full of duplicates you may trim one element at a time, giving O(n) worst case.',
          tests: [
            {
              label: 'nums = [2,5,6,0,0,1,2], target = 0',
              run: 'return search([2,5,6,0,0,1,2], 0)',
              expected: true,
            },
            {
              label: 'nums = [2,5,6,0,0,1,2], target = 3',
              run: 'return search([2,5,6,0,0,1,2], 3)',
              expected: false,
            },
            {
              label: 'duplicates hide the orientation',
              run: 'return search([1,3,1,1,1], 3)',
              expected: true,
            },
          ],
        },
        {
          id: 21,
          title: 'Single element in sorted array',
          slug: 'single-element-in-sorted-array',
          difficulty: 'Core',
          summary:
            'Every element in this sorted array appears exactly twice except one, which appears once. Return that single element.',
          examples: [
            { input: 'nums = [1,1,2,3,3,4,4,8,8]', output: '2' },
            { input: 'nums = [3,3,7,7,10,11,11]', output: '10' },
          ],
          approach:
            'Before the single element, equal pairs start at even indices; after it, pairs start at odd indices. Binary search on an even index mid: if nums[mid] === nums[mid + 1], the pair is intact and the single element is further right, so move low past the pair. Otherwise the break is at mid or to the left, so move high to mid.',
          code: `function singleNonDuplicate(nums) {
  let low = 0
  let high = nums.length - 1

  while (low < high) {
    let mid = Math.floor((low + high) / 2)
    if (mid % 2 === 1) mid--

    if (nums[mid] === nums[mid + 1]) low = mid + 2
    else high = mid
  }

  return nums[low]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function singleNonDuplicate(nums: number[]): number {
  let low = 0
  let high = nums.length - 1

  while (low < high) {
    let mid = Math.floor((low + high) / 2)
    if (mid % 2 === 1) mid--

    if (nums[mid] === nums[mid + 1]) low = mid + 2
    else high = mid
  }

  return nums[low]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int SingleNonDuplicate(int[] nums) {
  int low = 0;
  int high = nums.Length - 1;

  while (low < high) {
    int mid = (low + high) / 2;
    if (mid % 2 == 1) mid--;

    if (nums[mid] == nums[mid + 1]) low = mid + 2;
    else high = mid;
  }

  return nums[low];
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def single_non_duplicate(nums):
    low = 0
    high = len(nums) - 1

    while low < high:
        mid = (low + high) // 2
        if mid % 2 == 1:
            mid -= 1

        if nums[mid] == nums[mid + 1]:
            low = mid + 2
        else:
            high = mid

    return nums[low]`,
              runnable: false,
            },
          ],
          time: 'O(log n)',
          space: 'O(1)',
          takeaway: 'The parity of pair indices is the only signal you need — the single element flips it.',
          explanation:
            'Because every value except one appears exactly twice, the array has a predictable rhythm before the odd one out: pairs begin at even indices (0, 1), (2, 3), (4, 5) and so on. After the single element, everything shifts by one, so pairs begin at odd indices instead.\n\nBinary search homes in on where that rhythm breaks. Always look at an even index `mid` (if `mid` is odd, step back one). Compare `nums[mid]` with `nums[mid + 1]`.\n\nIf they are equal, the pair is intact, so the single element has not happened yet — it is to the right of this pair. Move `low` past both elements (`mid + 2`).\n\nIf they are not equal, the break is at or before `mid`, so the single element is at `mid` or somewhere to its left. Keep `mid` as a candidate by setting `high = mid`.\n\nWhen `low == high`, you are standing on the single element. O(log n) time, O(1) space.',
          tests: [
            {
              label: 'nums = [1,1,2,3,3,4,4,8,8]',
              run: 'return singleNonDuplicate([1,1,2,3,3,4,4,8,8])',
              expected: 2,
            },
            {
              label: 'nums = [3,3,7,7,10,11,11]',
              run: 'return singleNonDuplicate([3,3,7,7,10,11,11])',
              expected: 10,
            },
            {
              label: 'single element edge case',
              run: 'return singleNonDuplicate([1])',
              expected: 1,
            },
          ],
        },
        {
          id: 22,
          title: 'Search in 2D matrix - II',
          slug: 'search-in-2d-matrix-ii',
          difficulty: 'Core',
          summary:
            'Each row of the matrix is sorted left to right and each column is sorted top to bottom. Return true if target exists in the matrix.',
          examples: [
            {
              input:
                'matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5',
              output: 'true',
            },
            {
              input:
                'matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 20',
              output: 'false',
            },
          ],
          approach:
            'Start at the top-right corner. Every value to the left is smaller and every value below is larger, so one comparison eliminates a whole row or column. Move left when the current value is too large and down when it is too small. This staircase walk reaches the answer in at most rows + cols steps.',
          code: `function searchMatrix(matrix, target) {
  const rows = matrix.length
  const cols = matrix[0].length
  let row = 0
  let col = cols - 1

  while (row < rows && col >= 0) {
    if (matrix[row][col] === target) return true
    if (matrix[row][col] > target) col--
    else row++
  }

  return false
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function searchMatrix(matrix: number[][], target: number): boolean {
  const rows = matrix.length
  const cols = matrix[0].length
  let row = 0
  let col = cols - 1

  while (row < rows && col >= 0) {
    if (matrix[row][col] === target) return true
    if (matrix[row][col] > target) col--
    else row++
  }

  return false
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public bool SearchMatrix(int[][] matrix, int target) {
  int rows = matrix.Length;
  int cols = matrix[0].Length;
  int row = 0;
  int col = cols - 1;

  while (row < rows && col >= 0) {
    if (matrix[row][col] == target) return true;
    if (matrix[row][col] > target) col--;
    else row++;
  }

  return false;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def search_matrix(matrix, target):
    rows = len(matrix)
    cols = len(matrix[0])
    row = 0
    col = cols - 1

    while row < rows and col >= 0:
        if matrix[row][col] == target:
            return True
        if matrix[row][col] > target:
            col -= 1
        else:
            row += 1

    return False`,
              runnable: false,
            },
          ],
          time: 'O(n + m)',
          space: 'O(1)',
          takeaway: 'From the top-right corner, every comparison throws away one row or one column.',
          explanation:
            'This matrix has a special property: rows increase left to right, and columns increase top to bottom. That means the top-right corner is a peculiar spot — everything to its left is smaller, and everything below it is larger.\n\nStart there. Compare the current cell with the target:\n- If they are equal, you found it.\n- If the cell is larger than the target, the target cannot be anywhere in this column (everything below is even larger), so eliminate the whole column by moving left.\n- If the cell is smaller than the target, the target cannot be anywhere in this row (everything to the left is even smaller), so eliminate the whole row by moving down.\n\nEach step throws away an entire row or column, so after at most `rows + cols` steps you either find the target or run off the edge. O(n + m) time, O(1) space — no extra memory needed.',
          tests: [
            {
              label: 'target = 5 exists',
              run: 'return searchMatrix([[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], 5)',
              expected: true,
            },
            {
              label: 'target = 20 missing',
              run: 'return searchMatrix([[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], 20)',
              expected: false,
            },
            {
              label: 'single cell matrix',
              run: 'return searchMatrix([[5]], 5)',
              expected: true,
            },
          ],
        },
        {
          id: 23,
          title: 'Find Peak Element - II',
          slug: 'find-peak-element-ii',
          difficulty: 'Core',
          summary:
            'A peak in a 2D grid is a cell strictly greater than its four orthogonal neighbours. Return the position [row, col] of any peak.',
          examples: [
            { input: 'mat = [[1,4],[3,2]]', output: '[1,0]' },
            { input: 'mat = [[10,20,15],[21,30,14],[7,16,32]]', output: '[1,1]' },
          ],
          approach:
            'Binary search over columns. For the middle column, find its maximum element — that cell can only be beaten vertically, since it is already the largest in its column. Compare it with its left and right neighbours: if a horizontal neighbour is larger, a peak must exist in that direction, so discard the other half. Otherwise the cell is a valid peak.',
          code: `function findPeakGrid(mat) {
  const rows = mat.length
  const cols = mat[0].length
  let low = 0
  let high = cols - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    let maxRow = 0

    for (let r = 1; r < rows; r++) {
      if (mat[r][mid] > mat[maxRow][mid]) maxRow = r
    }

    const value = mat[maxRow][mid]
    const left = mid > 0 ? mat[maxRow][mid - 1] : -1
    const right = mid < cols - 1 ? mat[maxRow][mid + 1] : -1

    if (value > left && value > right) return [maxRow, mid]
    if (right > value) low = mid + 1
    else high = mid - 1
  }

  return [0, 0]
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findPeakGrid(mat: number[][]): number[] {
  const rows = mat.length
  const cols = mat[0].length
  let low = 0
  let high = cols - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    let maxRow = 0

    for (let r = 1; r < rows; r++) {
      if (mat[r][mid] > mat[maxRow][mid]) maxRow = r
    }

    const value = mat[maxRow][mid]
    const left = mid > 0 ? mat[maxRow][mid - 1] : -1
    const right = mid < cols - 1 ? mat[maxRow][mid + 1] : -1

    if (value > left && value > right) return [maxRow, mid]
    if (right > value) low = mid + 1
    else high = mid - 1
  }

  return [0, 0]
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int[] FindPeakGrid(int[][] mat) {
  int rows = mat.Length;
  int cols = mat[0].Length;
  int low = 0;
  int high = cols - 1;

  while (low <= high) {
    int mid = (low + high) / 2;
    int maxRow = 0;

    for (int r = 1; r < rows; r++) {
      if (mat[r][mid] > mat[maxRow][mid]) maxRow = r;
    }

    int value = mat[maxRow][mid];
    int left = mid > 0 ? mat[maxRow][mid - 1] : -1;
    int right = mid < cols - 1 ? mat[maxRow][mid + 1] : -1;

    if (value > left && value > right) return new int[] { maxRow, mid };
    if (right > value) low = mid + 1;
    else high = mid - 1;
  }

  return new int[] { 0, 0 };
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_peak_grid(mat):
    rows = len(mat)
    cols = len(mat[0])
    low = 0
    high = cols - 1

    while low <= high:
        mid = (low + high) // 2
        max_row = 0

        for r in range(1, rows):
            if mat[r][mid] > mat[max_row][mid]:
                max_row = r

        value = mat[max_row][mid]
        left = mat[max_row][mid - 1] if mid > 0 else -1
        right = mat[max_row][mid + 1] if mid < cols - 1 else -1

        if value > left and value > right:
            return [max_row, mid]
        if right > value:
            low = mid + 1
        else:
            high = mid - 1

    return [0, 0]`,
              runnable: false,
            },
          ],
          time: 'O(n log m)',
          space: 'O(1)',
          takeaway: 'The tallest cell in a column only needs a left and right check — then walk toward the taller side.',
          explanation:
            'Finding a peak in a 2D grid naively means checking every cell — O(n × m). Binary search cuts this down dramatically by working one column at a time.\n\nPick the middle column. Scan down it to find the largest value in that column — call its cell the "column champion". The champion is already larger than everything above and below it in its own column, so the only way it is not a peak is if its left or right neighbour is bigger.\n\nCompare the champion with its left and right neighbours:\n- If the champion beats both, it is a peak — done.\n- If the right neighbour is bigger, then a peak must exist somewhere in the right half of the grid. Why? Because starting from that bigger neighbour and always moving to a larger adjacent cell, you must eventually hit a peak (you cannot keep increasing forever in a finite grid). So discard the left half and search the right.\n- If the left neighbour is bigger, do the mirror: discard the right half.\n\nEach iteration halves the columns, and scanning one column is O(n), giving O(n log m) time and O(1) space.',
          tests: [
            {
              label: 'mat = [[1,4],[3,2]]',
              run: 'var mat = [[1,4],[3,2]]; var p = findPeakGrid(mat); var r = p[0]; var c = p[1]; var v = mat[r][c]; return v > (r > 0 ? mat[r - 1][c] : -Infinity) && v > (r < mat.length - 1 ? mat[r + 1][c] : -Infinity) && v > (c > 0 ? mat[r][c - 1] : -Infinity) && v > (c < mat[0].length - 1 ? mat[r][c + 1] : -Infinity)',
              expected: true,
            },
            {
              label: 'mat = [[10,20,15],[21,30,14],[7,16,32]]',
              run: 'var mat = [[10,20,15],[21,30,14],[7,16,32]]; var p = findPeakGrid(mat); var r = p[0]; var c = p[1]; var v = mat[r][c]; return v > (r > 0 ? mat[r - 1][c] : -Infinity) && v > (r < mat.length - 1 ? mat[r + 1][c] : -Infinity) && v > (c > 0 ? mat[r][c - 1] : -Infinity) && v > (c < mat[0].length - 1 ? mat[r][c + 1] : -Infinity)',
              expected: true,
            },
            {
              label: 'single cell grid',
              run: 'var mat = [[7]]; var p = findPeakGrid(mat); var r = p[0]; var c = p[1]; var v = mat[r][c]; return v > (r > 0 ? mat[r - 1][c] : -Infinity) && v > (r < mat.length - 1 ? mat[r + 1][c] : -Infinity) && v > (c > 0 ? mat[r][c - 1] : -Infinity) && v > (c < mat[0].length - 1 ? mat[r][c + 1] : -Infinity)',
              expected: true,
            },
          ],
        },
      ],
    },
    {
      name: 'Search on Answer',
      problems: [
        {
          id: 24,

            patternId: 'search-on-answer',
          title: 'Find Nth root of a number',
          slug: 'find-nth-root-of-a-number',
          difficulty: 'Core',
          summary:
            'Given two integers n and m, find the integer floor of the nth root of m — the largest integer x such that x^n <= m.',
          examples: [
            { input: 'n = 3, m = 27', output: '3' },
            { input: 'n = 4, m = 69', output: '2' },
          ],
          approach:
            'Binary search the answer space from 0 to m. The predicate x^n <= m is true for every x up to the answer and false afterwards, which is exactly the monotonic shape binary search needs. Compute powers with repeated multiplication and stop as soon as the product exceeds m to avoid overflow. The last true value is the integer floor of the root.',
          code: `function nthRoot(n, m) {
  function power(base, exp, limit) {
    let result = 1

    for (let i = 0; i < exp; i++) {
      result *= base
      if (result > limit) return result
    }

    return result
  }

  let low = 0
  let high = m
  let answer = 0

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    if (power(mid, n, m) <= m) {
      answer = mid
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return answer
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function nthRoot(n: number, m: number): number {
  function power(base: number, exp: number, limit: number): number {
    let result = 1

    for (let i = 0; i < exp; i++) {
      result *= base
      if (result > limit) return result
    }

    return result
  }

  let low = 0
  let high = m
  let answer = 0

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)

    if (power(mid, n, m) <= m) {
      answer = mid
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return answer
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int NthRoot(int n, int m) {
  long Power(long @base, int exp, long limit) {
    long result = 1;

    for (int i = 0; i < exp; i++) {
      result *= @base;
      if (result > limit) return result;
    }

    return result;
  }

  int low = 0;
  int high = m;
  int answer = 0;

  while (low <= high) {
    int mid = (low + high) / 2;

    if (Power(mid, n, m) <= m) {
      answer = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return answer;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def nth_root(n, m):
    def power(base, exp, limit):
        result = 1

        for _ in range(exp):
            result *= base
            if result > limit:
                return result

        return result

    low = 0
    high = m
    answer = 0

    while low <= high:
        mid = (low + high) // 2

        if power(mid, n, m) <= m:
            answer = mid
            low = mid + 1
        else:
            high = mid - 1

    return answer`,
              runnable: false,
            },
          ],
          time: 'O(n log m)',
          space: 'O(1)',
          takeaway: 'If the predicate is true up to the answer and false after, binary search the answer.',
          explanation:
            'Instead of searching an array, binary search the answer itself. The answer is an integer between 0 and m. The key insight is monotonicity: if `x^n <= m` is true for some x, then it is also true for every smaller integer. Conversely, once `x^n > m`, it stays false for every larger integer. That true-then-false pattern is exactly what binary search needs.\n\nSet `low = 0` and `high = m`. Pick `mid` in the middle and compute `mid^n`. To avoid huge numbers overflowing, stop multiplying as soon as the running product passes `m` — you only need to know whether it is over or under.\n\nIf `mid^n <= m`, then mid is a valid candidate, but maybe a larger one also works. Record mid as the current best answer and search right (`low = mid + 1`).\n\nIf `mid^n > m`, mid is too big — search left (`high = mid - 1`).\n\nWhen the loop ends, the last recorded candidate is the largest x whose nth power does not exceed m — the integer floor of the nth root. O(n log m) time (n multiplications per power check, log m checks), O(1) space.',
          tests: [
            {
              label: 'n = 3, m = 27',
              run: 'return nthRoot(3, 27)',
              expected: 3,
            },
            {
              label: 'n = 4, m = 69',
              run: 'return nthRoot(4, 69)',
              expected: 2,
            },
            {
              label: 'n = 3, m = 26 (floor of a non-perfect cube)',
              run: 'return nthRoot(3, 26)',
              expected: 2,
            },
          ],
        },
        {
          id: 25,

            patternId: 'search-on-answer',
          title: 'Koko eating bananas',
          slug: 'koko-eating-bananas',
          difficulty: 'Pro',
          summary:
            'Koko has piles of bananas and h hours before the guards return. Return the smallest eating speed k, in bananas per hour, that lets her finish every pile in time.',
          examples: [
            { input: 'piles = [3,6,7,11], h = 8', output: '4' },
            { input: 'piles = [30,11,23,4,20], h = 5', output: '30' },
          ],
          approach:
            'Binary search the eating speed between 1 and the largest pile. A speed is feasible when the total hours, the sum of ceil(pile / speed), is at most h. Faster speeds only reduce the hours, so feasibility is monotonic: once a speed works, every larger speed works too. We want the smallest feasible speed.',
          code: `function minEatingSpeed(piles, h) {
  function hoursNeeded(speed) {
    let hours = 0

    for (const pile of piles) {
      hours += Math.ceil(pile / speed)
    }

    return hours
  }

  let low = 1
  let high = Math.max(...piles)

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (hoursNeeded(mid) <= h) high = mid
    else low = mid + 1
  }

  return low
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function minEatingSpeed(piles: number[], h: number): number {
  function hoursNeeded(speed: number): number {
    let hours = 0

    for (const pile of piles) {
      hours += Math.ceil(pile / speed)
    }

    return hours
  }

  let low = 1
  let high = Math.max(...piles)

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (hoursNeeded(mid) <= h) high = mid
    else low = mid + 1
  }

  return low
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int MinEatingSpeed(int[] piles, int h) {
  int HoursNeeded(int speed) {
    int hours = 0;

    foreach (int pile in piles) {
      hours += (int)Math.Ceiling((double)pile / speed);
    }

    return hours;
  }

  int low = 1;
  int high = piles[0];

  foreach (int pile in piles) {
    if (pile > high) high = pile;
  }

  while (low < high) {
    int mid = (low + high) / 2;

    if (HoursNeeded(mid) <= h) high = mid;
    else low = mid + 1;
  }

  return low;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `import math

def min_eating_speed(piles, h):
    def hours_needed(speed):
        hours = 0

        for pile in piles:
            hours += math.ceil(pile / speed)

        return hours

    low = 1
    high = max(piles)

    while low < high:
        mid = (low + high) // 2

        if hours_needed(mid) <= h:
            high = mid
        else:
            low = mid + 1

    return low`,
              runnable: false,
            },
          ],
          time: 'O(n log max(piles))',
          space: 'O(1)',
          takeaway: 'Binary search the speed, not the hours — feasibility only gets easier as k grows.',
          explanation:
            'Koko chooses one eating speed k and uses it for every pile. For a pile of size p, she needs `ceil(p / k)` hours — she cannot split one hour across two piles, so any partial hour counts as a full hour.\n\nThe question is: what is the smallest k such that the total hours across all piles is at most h?\n\nNotice the monotonic pattern: if Koko can finish at speed k, she can also finish at any faster speed k+1, k+2, etc., because faster eating only reduces (or keeps) the hours. So feasibility goes false-false-...-true-true-...-true as k increases. Binary search finds the boundary.\n\nSearch k from 1 to the largest pile (eating faster than the largest pile never helps — each pile still takes at least one hour). For each candidate speed, sum `ceil(pile / speed)` across all piles. If the total is within h, the speed works and you try smaller speeds (`high = mid`). Otherwise you need more speed (`low = mid + 1`).\n\nO(n log max(piles)) time, O(1) space.',
          tests: [
            {
              label: 'piles = [3,6,7,11], h = 8',
              run: 'return minEatingSpeed([3,6,7,11], 8)',
              expected: 4,
            },
            {
              label: 'piles = [30,11,23,4,20], h = 5',
              run: 'return minEatingSpeed([30,11,23,4,20], 5)',
              expected: 30,
            },
            {
              label: 'one banana per hour is enough',
              run: 'return minEatingSpeed([1,1,1,1], 4)',
              expected: 1,
            },
          ],
        },
        {
          id: 26,

            patternId: 'search-on-answer',
          title: 'Aggressive Cows',
          slug: 'aggressive-cows',
          difficulty: 'Pro',
          summary:
            'Place k cows in stalls at the given positions so the minimum distance between any two cows is as large as possible. Return that largest minimum distance.',
          examples: [
            { input: 'stalls = [1,2,4,8,9], k = 3', output: '3' },
            { input: 'stalls = [10,1,2,7,5], k = 3', output: '4' },
          ],
          approach:
            'Sort the stalls, then binary search the answer — the minimum gap between cows. To test a gap d, place the first cow in the first stall and greedily put each next cow in the first stall at least d away. If all k cows fit, d is achievable, and because a smaller gap is always easier, feasibility is monotonic. Binary search finds the largest achievable gap.',
          code: `function aggressiveCows(stalls, k) {
  stalls.sort((a, b) => a - b)

  function canPlace(gap) {
    let cows = 1
    let last = stalls[0]

    for (let i = 1; i < stalls.length; i++) {
      if (stalls[i] - last >= gap) {
        cows++
        last = stalls[i]
      }
    }

    return cows >= k
  }

  let low = 1
  let high = stalls[stalls.length - 1] - stalls[0]

  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2)

    if (canPlace(mid)) low = mid
    else high = mid - 1
  }

  return low
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function aggressiveCows(stalls: number[], k: number): number {
  stalls.sort((a, b) => a - b)

  function canPlace(gap: number): boolean {
    let cows = 1
    let last = stalls[0]

    for (let i = 1; i < stalls.length; i++) {
      if (stalls[i] - last >= gap) {
        cows++
        last = stalls[i]
      }
    }

    return cows >= k
  }

  let low = 1
  let high = stalls[stalls.length - 1] - stalls[0]

  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2)

    if (canPlace(mid)) low = mid
    else high = mid - 1
  }

  return low
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int AggressiveCows(int[] stalls, int k) {
  Array.Sort(stalls);

  bool CanPlace(int gap) {
    int cows = 1;
    int last = stalls[0];

    for (int i = 1; i < stalls.Length; i++) {
      if (stalls[i] - last >= gap) {
        cows++;
        last = stalls[i];
      }
    }

    return cows >= k;
  }

  int low = 1;
  int high = stalls[stalls.Length - 1] - stalls[0];

  while (low < high) {
    int mid = (low + high + 1) / 2;

    if (CanPlace(mid)) low = mid;
    else high = mid - 1;
  }

  return low;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def aggressive_cows(stalls, k):
    stalls.sort()

    def can_place(gap):
        cows = 1
        last = stalls[0]

        for i in range(1, len(stalls)):
            if stalls[i] - last >= gap:
                cows += 1
                last = stalls[i]

        return cows >= k

    low = 1
    high = stalls[-1] - stalls[0]

    while low < high:
        mid = (low + high + 1) // 2

        if can_place(mid):
            low = mid
        else:
            high = mid - 1

    return low`,
              runnable: false,
            },
          ],
          time: 'O(n log n + n log d)',
          space: 'O(1)',
          takeaway: 'Greedy checks a gap; binary search finds the largest gap the greedy check accepts.',
          explanation:
            'You want to spread k cows as far apart as possible among sorted stall positions. The answer is a distance — the smallest gap between any two adjacent cows in the best arrangement.\n\nBinary search over that distance. For a candidate gap d, ask: "Can I place all k cows so every adjacent pair is at least d apart?"\n\nCheck greedily: put the first cow in the first stall. For each subsequent stall, if it is at least d away from the last placed cow, put a cow there. If you manage to place all k cows, d is achievable.\n\nFeasibility is monotonic: if gap d works, any smaller gap also works (easier to fit cows). If d fails, any larger gap also fails. So binary search finds the largest d that passes.\n\nUse `(low + high + 1) / 2` (rounding up) because you are searching for the maximum and use `low = mid` when feasible — the `+1` prevents an infinite loop when low and high are adjacent.\n\nO(n log n) to sort plus O(n log d) for the binary search with greedy checks, O(1) extra space.',
          tests: [
            {
              label: 'stalls = [1,2,4,8,9], k = 3',
              run: 'return aggressiveCows([1,2,4,8,9], 3)',
              expected: 3,
            },
            {
              label: 'stalls = [10,1,2,7,5], k = 3',
              run: 'return aggressiveCows([10,1,2,7,5], 3)',
              expected: 4,
            },
            {
              label: 'three stalls, two cows',
              run: 'return aggressiveCows([1,2,3], 2)',
              expected: 2,
            },
          ],
        },
        {
          id: 27,

            patternId: 'search-on-answer',
          title: 'Book Allocation Problem',
          slug: 'book-allocation-problem',
          difficulty: 'Pro',
          summary:
            'Given the pages in each book and a number of students, split the books contiguously so the student with the most pages gets as few as possible. Return that minimum maximum, or -1 if students outnumber books.',
          examples: [
            { input: 'pages = [12,34,67,90], students = 2', output: '113' },
            { input: 'pages = [25,46,28,49,24], students = 4', output: '71' },
          ],
          approach:
            'Binary search the maximum pages a single student may receive, between the largest book and the total pages. For a candidate limit, greedily fill one student’s shelf until adding the next book would exceed it, then start a new student. If the books can be split among at most the given students, the limit is feasible. Smaller limits are harder, so the predicate is monotonic.',
          code: `function allocateBooks(pages, students) {
  if (students > pages.length) return -1

  function canAllocate(limit) {
    let used = 1
    let current = 0

    for (const page of pages) {
      if (current + page > limit) {
        used++
        current = page
      } else {
        current += page
      }
    }

    return used <= students
  }

  let low = Math.max(...pages)
  let high = pages.reduce((sum, page) => sum + page, 0)

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (canAllocate(mid)) high = mid
    else low = mid + 1
  }

  return low
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function allocateBooks(pages: number[], students: number): number {
  if (students > pages.length) return -1

  function canAllocate(limit: number): boolean {
    let used = 1
    let current = 0

    for (const page of pages) {
      if (current + page > limit) {
        used++
        current = page
      } else {
        current += page
      }
    }

    return used <= students
  }

  let low = Math.max(...pages)
  let high = pages.reduce((sum, page) => sum + page, 0)

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (canAllocate(mid)) high = mid
    else low = mid + 1
  }

  return low
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int AllocateBooks(int[] pages, int students) {
  if (students > pages.Length) return -1;

  bool CanAllocate(int limit) {
    int used = 1;
    int current = 0;

    foreach (int page in pages) {
      if (current + page > limit) {
        used++;
        current = page;
      } else {
        current += page;
      }
    }

    return used <= students;
  }

  int low = pages[0];
  int high = 0;

  foreach (int page in pages) {
    if (page > low) low = page;
    high += page;
  }

  while (low < high) {
    int mid = (low + high) / 2;

    if (CanAllocate(mid)) high = mid;
    else low = mid + 1;
  }

  return low;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def allocate_books(pages, students):
    if students > len(pages):
        return -1

    def can_allocate(limit):
        used = 1
        current = 0

        for page in pages:
            if current + page > limit:
                used += 1
                current = page
            else:
                current += page

        return used <= students

    low = max(pages)
    high = sum(pages)

    while low < high:
        mid = (low + high) // 2

        if can_allocate(mid):
            high = mid
        else:
            low = mid + 1

    return low`,
              runnable: false,
            },
          ],
          time: 'O(n log(total pages))',
          space: 'O(1)',
          takeaway: 'Fewer pages per shelf is a harder limit — search the smallest limit that still works.',
          explanation:
            'Books must be handed out in order — you cannot skip a book and give it to a later student. Each student gets a contiguous shelf of books, and you want to minimize the maximum pages any single student carries.\n\nBinary search the answer: the maximum pages per student. The smallest possible limit is the largest single book (someone has to carry it). The largest possible limit is the total of all pages (one student carries everything).\n\nFor a candidate limit, greedily assign books to the first student until adding the next book would exceed the limit, then start a new student. Count how many students are needed. If you need at most the given number of students, the limit is feasible — try smaller. If you need more, the limit is too tight — try larger.\n\nFeasibility is monotonic: a generous limit is easy to satisfy, a strict limit is hard. Binary search finds the smallest limit that works. O(n log total pages) time, O(1) space.',
          tests: [
            {
              label: 'pages = [12,34,67,90], students = 2',
              run: 'return allocateBooks([12,34,67,90], 2)',
              expected: 113,
            },
            {
              label: 'pages = [25,46,28,49,24], students = 4',
              run: 'return allocateBooks([25,46,28,49,24], 4)',
              expected: 71,
            },
            {
              label: 'more students than books',
              run: 'return allocateBooks([10,20], 3)',
              expected: -1,
            },
          ],
        },
        {
          id: 28,

            patternId: 'search-on-answer',
          title: 'Matrix Median',
          slug: 'matrix-median',
          difficulty: 'Pro',
          summary:
            'Each row of the matrix is sorted and the total number of elements is odd. Return the median of the whole matrix.',
          examples: [
            { input: 'matrix = [[1,3,5],[2,6,9],[3,6,9]]', output: '5' },
          ],
          approach:
            'The median is a value, not a position, so binary search over the value range from the smallest first element to the largest last element. For a candidate x, count how many elements are <= x using an upper-bound binary search in each sorted row. The median is the smallest x whose count reaches half the elements plus one.',
          code: `function findMedian(matrix) {
  const rows = matrix.length
  const cols = matrix[0].length
  const desired = Math.floor((rows * cols) / 2) + 1

  function countAtMost(value) {
    let total = 0

    for (let r = 0; r < rows; r++) {
      let low = 0
      let high = cols - 1

      while (low <= high) {
        const mid = Math.floor((low + high) / 2)
        if (matrix[r][mid] <= value) low = mid + 1
        else high = mid - 1
      }

      total += low
    }

    return total
  }

  let low = Infinity
  let high = -Infinity

  for (let r = 0; r < rows; r++) {
    low = Math.min(low, matrix[r][0])
    high = Math.max(high, matrix[r][cols - 1])
  }

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (countAtMost(mid) < desired) low = mid + 1
    else high = mid
  }

  return low
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findMedian(matrix: number[][]): number {
  const rows = matrix.length
  const cols = matrix[0].length
  const desired = Math.floor((rows * cols) / 2) + 1

  function countAtMost(value: number): number {
    let total = 0

    for (let r = 0; r < rows; r++) {
      let low = 0
      let high = cols - 1

      while (low <= high) {
        const mid = Math.floor((low + high) / 2)
        if (matrix[r][mid] <= value) low = mid + 1
        else high = mid - 1
      }

      total += low
    }

    return total
  }

  let low = Infinity
  let high = -Infinity

  for (let r = 0; r < rows; r++) {
    low = Math.min(low, matrix[r][0])
    high = Math.max(high, matrix[r][cols - 1])
  }

  while (low < high) {
    const mid = Math.floor((low + high) / 2)

    if (countAtMost(mid) < desired) low = mid + 1
    else high = mid
  }

  return low
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int FindMedian(int[][] matrix) {
  int rows = matrix.Length;
  int cols = matrix[0].Length;
  long desired = (long)rows * cols / 2 + 1;

  int CountAtMost(int value) {
    int total = 0;

    for (int r = 0; r < rows; r++) {
      int low = 0;
      int high = cols - 1;

      while (low <= high) {
        int mid = (low + high) / 2;
        if (matrix[r][mid] <= value) low = mid + 1;
        else high = mid - 1;
      }

      total += low;
    }

    return total;
  }

  int low = int.MaxValue;
  int high = int.MinValue;

  for (int r = 0; r < rows; r++) {
    if (matrix[r][0] < low) low = matrix[r][0];
    if (matrix[r][cols - 1] > high) high = matrix[r][cols - 1];
  }

  while (low < high) {
    int mid = (low + high) / 2;

    if (CountAtMost(mid) < desired) low = mid + 1;
    else high = mid;
  }

  return low;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_median(matrix):
    rows = len(matrix)
    cols = len(matrix[0])
    desired = (rows * cols) // 2 + 1

    def count_at_most(value):
        total = 0

        for r in range(rows):
            low = 0
            high = cols - 1

            while low <= high:
                mid = (low + high) // 2
                if matrix[r][mid] <= value:
                    low = mid + 1
                else:
                    high = mid - 1

            total += low

        return total

    low = float('inf')
    high = float('-inf')

    for r in range(rows):
        low = min(low, matrix[r][0])
        high = max(high, matrix[r][cols - 1])

    while low < high:
        mid = (low + high) // 2

        if count_at_most(mid) < desired:
            low = mid + 1
        else:
            high = mid

    return low`,
              runnable: false,
            },
          ],
          time: 'O(n log m log(max value))',
          space: 'O(1)',
          takeaway: 'Count values, not indices: the median is the first value with enough elements below it.',
          explanation:
            'The median of the whole matrix is a value such that about half of all elements are at or below it. Since every row is sorted, you can count how many elements are at or below a candidate value x by doing an upper-bound binary search in each row — O(log m) per row.\n\nBut you do not know x in advance. The median must be one of the values actually in the matrix, and it lies between the smallest first element and the largest last element. So binary search over that value range.\n\nFor a candidate mid, count elements <= mid across all rows. If the count is less than half-plus-one, the median is larger — search right. Otherwise the median is at mid or smaller — search left (keep mid as a candidate with `high = mid`).\n\nWhen `low == high`, that value is the median. O(n log m log(max value)) time — n rows, log m per row-count, log(max value) for the outer search — and O(1) space.',
          tests: [
            {
              label: 'matrix = [[1,3,5],[2,6,9],[3,6,9]]',
              run: 'return findMedian([[1,3,5],[2,6,9],[3,6,9]])',
              expected: 5,
            },
            {
              label: 'matrix = [[1,5,9],[2,6,10],[3,7,11]]',
              run: 'return findMedian([[1,5,9],[2,6,10],[3,7,11]])',
              expected: 6,
            },
            {
              label: 'single element matrix',
              run: 'return findMedian([[42]])',
              expected: 42,
            },
          ],
        },
        {
          id: 29,

            patternId: 'search-on-answer',
          title: 'Kth element of 2 sorted arrays',
          slug: 'kth-element-of-2-sorted-arrays',
          difficulty: 'Pro',
          summary:
            'Given two sorted arrays and an integer k, return the kth smallest element across both arrays, counting from 1.',
          examples: [
            { input: 'a = [2,3,6,7,9], b = [1,4,8,10], k = 5', output: '6' },
            { input: 'a = [1,2,3], b = [4,5,6], k = 5', output: '5' },
          ],
          approach:
            'Binary search the split point in the smaller array. Take cutA elements from a and the remaining k - cutA from b so the left side holds exactly k elements. A split is correct when every left element is <= every right element; then the kth element is the larger of the two left edges. If leftA > rightB, shift the cut left; otherwise shift it right.',
          code: `function kthElement(a, b, k) {
  if (a.length > b.length) return kthElement(b, a, k)

  const n = a.length
  const m = b.length
  let low = Math.max(0, k - m)
  let high = Math.min(k, n)

  while (low <= high) {
    const cutA = Math.floor((low + high) / 2)
    const cutB = k - cutA

    const leftA = cutA === 0 ? -Infinity : a[cutA - 1]
    const rightA = cutA === n ? Infinity : a[cutA]
    const leftB = cutB === 0 ? -Infinity : b[cutB - 1]
    const rightB = cutB === m ? Infinity : b[cutB]

    if (leftA <= rightB && leftB <= rightA) {
      return Math.max(leftA, leftB)
    }

    if (leftA > rightB) high = cutA - 1
    else low = cutA + 1
  }

  return -1
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function kthElement(a: number[], b: number[], k: number): number {
  if (a.length > b.length) return kthElement(b, a, k)

  const n = a.length
  const m = b.length
  let low = Math.max(0, k - m)
  let high = Math.min(k, n)

  while (low <= high) {
    const cutA = Math.floor((low + high) / 2)
    const cutB = k - cutA

    const leftA = cutA === 0 ? -Infinity : a[cutA - 1]
    const rightA = cutA === n ? Infinity : a[cutA]
    const leftB = cutB === 0 ? -Infinity : b[cutB - 1]
    const rightB = cutB === m ? Infinity : b[cutB]

    if (leftA <= rightB && leftB <= rightA) {
      return Math.max(leftA, leftB)
    }

    if (leftA > rightB) high = cutA - 1
    else low = cutA + 1
  }

  return -1
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public int KthElement(int[] a, int[] b, int k) {
  if (a.Length > b.Length) return KthElement(b, a, k);

  int n = a.Length;
  int m = b.Length;
  int low = Math.Max(0, k - m);
  int high = Math.Min(k, n);

  while (low <= high) {
    int cutA = (low + high) / 2;
    int cutB = k - cutA;

    int leftA = cutA == 0 ? int.MinValue : a[cutA - 1];
    int rightA = cutA == n ? int.MaxValue : a[cutA];
    int leftB = cutB == 0 ? int.MinValue : b[cutB - 1];
    int rightB = cutB == m ? int.MaxValue : b[cutB];

    if (leftA <= rightB && leftB <= rightA) {
      return Math.Max(leftA, leftB);
    }

    if (leftA > rightB) high = cutA - 1;
    else low = cutA + 1;
  }

  return -1;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def kth_element(a, b, k):
    if len(a) > len(b):
        return kth_element(b, a, k)

    n = len(a)
    m = len(b)
    low = max(0, k - m)
    high = min(k, n)

    while low <= high:
        cut_a = (low + high) // 2
        cut_b = k - cut_a

        left_a = float('-inf') if cut_a == 0 else a[cut_a - 1]
        right_a = float('inf') if cut_a == n else a[cut_a]
        left_b = float('-inf') if cut_b == 0 else b[cut_b - 1]
        right_b = float('inf') if cut_b == m else b[cut_b]

        if left_a <= right_b and left_b <= right_a:
            return max(left_a, left_b)

        if left_a > right_b:
            high = cut_a - 1
        else:
            low = cut_a + 1

    return -1`,
              runnable: false,
            },
          ],
          time: 'O(log(min(n, m)))',
          space: 'O(1)',
          takeaway: 'A good partition has every left value on the left — then the kth is the biggest left edge.',
          explanation:
            'Merging both arrays would take O(n + m). Binary search does it in O(log min(n, m)) by never building the merged array.\n\nThe kth element sits at the boundary between the first k elements and the rest. Imagine cutting array a after `cutA` elements and array b after `cutB` elements, where `cutA + cutB = k`. The left side then holds exactly k elements. If every element on the left is <= every element on the right, this is a valid partition, and the kth element is simply the larger of the two rightmost left-side elements (`max(leftA, leftB)`).\n\nBinary search `cutA` in the smaller array (to keep the search tiny). Derive `cutB = k - cutA`. Check the boundary condition:\n- If `leftA > rightB`, too many elements from a are on the left — move the cut left (`high = cutA - 1`).\n- Otherwise (`leftB > rightA` is the only remaining failure), move the cut right (`low = cutA + 1`).\n\nEdge cuts (cut = 0 or cut = array length) use `-Infinity` / `+Infinity` so the boundary checks still work. O(log min(n, m)) time, O(1) space.',
          tests: [
            {
              label: 'a = [2,3,6,7,9], b = [1,4,8,10], k = 5',
              run: 'return kthElement([2,3,6,7,9], [1,4,8,10], 5)',
              expected: 6,
            },
            {
              label: 'a = [1,2,3], b = [4,5,6], k = 5',
              run: 'return kthElement([1,2,3], [4,5,6], 5)',
              expected: 5,
            },
            {
              label: 'kth is the last element of an empty-first array',
              run: 'return kthElement([], [1,2], 2)',
              expected: 2,
            },
          ],
        },
        {
          id: 30,

            patternId: 'search-on-answer',
          title: 'Median of 2 sorted arrays',
          slug: 'median-of-2-sorted-arrays',
          difficulty: 'Pro',
          summary:
            'Given two sorted arrays, return the median of the combined sorted array as a number.',
          examples: [
            { input: 'a = [1,3], b = [2]', output: '2' },
            { input: 'a = [1,2], b = [3,4]', output: '2.5' },
          ],
          approach:
            'Partition both arrays into a left half and a right half of equal size, with one extra element on the left when the total is odd. Binary search the cut in the smaller array, deriving the cut in the larger one. A valid cut has max(left) <= min(right), which makes the median either the largest left value or the average of the two middle values. Searching the smaller array keeps the cost at O(log(min(n, m))).',
          code: `function findMedianSortedArrays(a, b) {
  if (a.length > b.length) return findMedianSortedArrays(b, a)

  const n = a.length
  const m = b.length
  const half = Math.floor((n + m + 1) / 2)
  let low = 0
  let high = n

  while (low <= high) {
    const cutA = Math.floor((low + high) / 2)
    const cutB = half - cutA

    const leftA = cutA === 0 ? -Infinity : a[cutA - 1]
    const rightA = cutA === n ? Infinity : a[cutA]
    const leftB = cutB === 0 ? -Infinity : b[cutB - 1]
    const rightB = cutB === m ? Infinity : b[cutB]

    if (leftA <= rightB && leftB <= rightA) {
      if ((n + m) % 2 === 0) {
        return (Math.max(leftA, leftB) + Math.min(rightA, rightB)) / 2
      }
      return Math.max(leftA, leftB)
    }

    if (leftA > rightB) high = cutA - 1
    else low = cutA + 1
  }

  return 0
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function findMedianSortedArrays(a: number[], b: number[]): number {
  if (a.length > b.length) return findMedianSortedArrays(b, a)

  const n = a.length
  const m = b.length
  const half = Math.floor((n + m + 1) / 2)
  let low = 0
  let high = n

  while (low <= high) {
    const cutA = Math.floor((low + high) / 2)
    const cutB = half - cutA

    const leftA = cutA === 0 ? -Infinity : a[cutA - 1]
    const rightA = cutA === n ? Infinity : a[cutA]
    const leftB = cutB === 0 ? -Infinity : b[cutB - 1]
    const rightB = cutB === m ? Infinity : b[cutB]

    if (leftA <= rightB && leftB <= rightA) {
      if ((n + m) % 2 === 0) {
        return (Math.max(leftA, leftB) + Math.min(rightA, rightB)) / 2
      }
      return Math.max(leftA, leftB)
    }

    if (leftA > rightB) high = cutA - 1
    else low = cutA + 1
  }

  return 0
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `public double FindMedianSortedArrays(int[] a, int[] b) {
  if (a.Length > b.Length) return FindMedianSortedArrays(b, a);

  int n = a.Length;
  int m = b.Length;
  int half = (n + m + 1) / 2;
  int low = 0;
  int high = n;

  while (low <= high) {
    int cutA = (low + high) / 2;
    int cutB = half - cutA;

    int leftA = cutA == 0 ? int.MinValue : a[cutA - 1];
    int rightA = cutA == n ? int.MaxValue : a[cutA];
    int leftB = cutB == 0 ? int.MinValue : b[cutB - 1];
    int rightB = cutB == m ? int.MaxValue : b[cutB];

    if (leftA <= rightB && leftB <= rightA) {
      if ((n + m) % 2 == 0) {
        return (Math.Max(leftA, leftB) + Math.Min(rightA, rightB)) / 2.0;
      }
      return Math.Max(leftA, leftB);
    }

    if (leftA > rightB) high = cutA - 1;
    else low = cutA + 1;
  }

  return 0;
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def find_median_sorted_arrays(a, b):
    if len(a) > len(b):
        return find_median_sorted_arrays(b, a)

    n = len(a)
    m = len(b)
    half = (n + m + 1) // 2
    low = 0
    high = n

    while low <= high:
        cut_a = (low + high) // 2
        cut_b = half - cut_a

        left_a = float('-inf') if cut_a == 0 else a[cut_a - 1]
        right_a = float('inf') if cut_a == n else a[cut_a]
        left_b = float('-inf') if cut_b == 0 else b[cut_b - 1]
        right_b = float('inf') if cut_b == m else b[cut_b]

        if left_a <= right_b and left_b <= right_a:
            if (n + m) % 2 == 0:
                return (max(left_a, left_b) + min(right_a, right_b)) / 2
            return max(left_a, left_b)

        if left_a > right_b:
            high = cut_a - 1
        else:
            low = cut_a + 1

    return 0`,
              runnable: false,
            },
          ],
          time: 'O(log(min(n, m)))',
          space: 'O(1)',
          takeaway: 'Split both arrays in half, and the median falls out of the two boundary pairs.',
          explanation:
            'The median of the combined sorted array is the middle element (or average of the two middle elements). Merging would take O(n + m), but you can find it without merging.\n\nPartition both arrays so the left side holds exactly half (rounded up) of all elements. If the total count is odd, the left side has one extra element and the median is the largest value on the left. If even, the median is the average of the largest left value and the smallest right value.\n\nBinary search the cut position in the smaller array. Derive the cut in the larger array so the left sides together hold `half = (n + m + 1) / 2` elements. A cut is valid when `max(leftA, leftB) <= min(rightA, rightB)` — everything on the left is <= everything on the right.\n\nIf `leftA > rightB`, the cut in a is too far right — move it left. Otherwise move it right. When the condition holds, compute the median from the two boundary pairs.\n\nO(log min(n, m)) time, O(1) space.',
          tests: [
            {
              label: 'a = [1,3], b = [2]',
              run: 'return findMedianSortedArrays([1,3], [2])',
              expected: 2,
            },
            {
              label: 'a = [1,2], b = [3,4]',
              run: 'return findMedianSortedArrays([1,2], [3,4])',
              expected: 2.5,
            },
            {
              label: 'empty first array',
              run: 'return findMedianSortedArrays([], [1])',
              expected: 1,
            },
          ],
        },
      ],
    },
  ],
}

export default binarySearch
