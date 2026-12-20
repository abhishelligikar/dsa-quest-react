const fs = require('fs');
const readFileSync = fs.readFileSync;
const writeFileSync = fs.writeFileSync;

const MODULE_FILES = [
  'arrays', 'hashing', 'binary-search', 'sliding-window', 'recursion-backtracking',
  'linked-list', 'stack-queue', 'greedy', 'heaps', 'binary-trees', 'bst', 'graphs',
  'dp', 'tries', 'strings', 'bit-manipulation', 'mathematics'
];

const PATTERN_IDS = {
  'Linear Scan': 'linear-scan',
  'Two Pointers': 'two-pointers',
  'Hashing & Prefix Sums': 'hashing',
  'Binary Search': 'binary-search',
  'Sliding Window': 'sliding-window',
  'Subsets & Combinations': 'recursion-backtracking',
  'Fast & Slow Pointers': 'linked-list',
  'Monotonic Stack / Queue': 'stack-queue',
  'Greedy': 'greedy',
  'Heap / Priority Queue': 'heaps',
  'BFS': 'binary-trees',
  'Insertion': 'bst',
  'BFS / DFS': 'graphs',
  'State Transition DP': 'dp',
  'Trie': 'tries',
  'String Matching': 'strings',
  'Bit Manipulation': 'bit-manipulation',
  'Number Theory': 'mathematics'
};

for (const moduleId of MODULE_FILES) {
  const filePath = `src/data/striver/${moduleId}.ts`;
  let source = readFileSync(filePath, 'utf8');

  const patternRegex = /name: '([^']*)',\n\s*problems: \[/g;
  let match;
  const matches = [];

  while ((m = patternRegex.exec(source)) !== null) {
    matches.push({
      patternName: m[1],
      patternId: PATTERN_IDS[m[1]] || m[1].toLowerCase().replace(/\s+/g, '-'),
      start: m.index
    });
  }

  for (let i = 0; i < matches.length; i++) {
    matches[i].end = i + 1 < matches.length ? matches[i + 1].start : source.length;
  }

  let modified = false;
  let newSource = source;

  for (let i = matches.length - 1; i >= 0; i--) {
    const { patternId, start, end } = matches[i];
    const patternSection = source.slice(start, end);

    const newPatternSection = patternSection.replace(
      /(\n\s*)id: (\d+),/g,
      (match, prefix, problemId) => {
        const afterId = patternSection.slice(match.index + match[0].length, match.index + match[0].length + 60);
        if (afterId.includes('patternId')) return match;
        return `${prefix}id: ${problemId},\n${prefix}  patternId: '${patternId}',`;
      }
    );

    if (newPatternSection !== patternSection) {
      modified = true;
      newSource = newSource.slice(0, start) + newPatternSection + newSource.slice(end);
    }
  }

  if (modified) {
    writeFileSync(filePath, newSource);
    console.log(`Updated ${moduleId}.ts`);
  } else {
    console.log(`No changes needed for ${moduleId}.ts`);
  }
}

console.log('\nDone adding patternId to all problems!');
