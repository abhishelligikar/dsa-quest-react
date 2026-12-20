# DSA by AK 🎮

A playful, beginner-friendly way to learn data structures and algorithms. Bite-sized lessons, animated playgrounds, quizzes, XP, streaks and badges — all in the browser, with no account required.

## What's inside

- **14 lessons across 6 units** — algorithms, Big-O, arrays, bubble/selection/insertion sort, stacks, queues, linked lists, searching, binary trees, recursion, hash tables and graphs
- **13 interactive labs** — play, pause and step through sorting; race binary vs linear search; stack and queue playgrounds; a linked-list builder; binary tree traversals; a Big-O explorer; a recursion call-stack player; a hash table with real collisions; and a BFS vs DFS graph explorer
- **14 code challenges** — one per lesson, with a code editor, hints, test results and +40 XP. Student code runs in a sandboxed Web Worker with a 3-second timeout
- **30 LeetCode problems** — every lesson ends with 2–3 curated problems, each with an approach explanation, complexity notes, a copyable JavaScript solution and a direct link to LeetCode
- **179 Striver problems** — the full *Striver's 180 – Master DSA Patterns* sheet, organised into 17 module folders. Every problem includes an approach, a detailed explanation, JavaScript (runnable), TypeScript, C# and Python solutions, complexity, a practice link, per-problem solved tracking, a runnable code editor with test cases and step-by-step animations on selected problems
- **Quizzes** — instant feedback, explanations, and a saved best score
- **Daily Byte** — a five-minute spaced-repetition session (pattern, complexity and quiz cards) that brings you back every day and awards XP
- **Gamification** — XP and levels, daily streaks, 14 collectible badges, confetti celebrations
- **Progress saved locally** — lessons, challenges, best quiz scores and XP live in `localStorage` on the device

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

```bash
npm run build    # type-check and produce a production build in dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  data/
    lessons.ts        # all lesson content + quizzes (edit here to add lessons)
    challenges.ts     # one code challenge per lesson, with tests
    leetcode.ts       # curated LeetCode problems, solutions + explanations
    striver/          # Striver's 180 sheet — one file per module + index.ts
    units.ts          # the six units on the quest map
  labs/               # interactive visualizers (sorting, array, stack/queue, list, search, tree, Big-O, recursion, hash, graph)
  components/         # layout, mascot, lesson cards, quiz, code challenge, LeetCode + Striver cards, lab frame
  lib/
    progress.tsx      # XP, streak, quiz scores, challenges + localStorage
    runCode.ts        # sandboxed Web Worker code runner with timeout
    badges.ts         # badge rules
    confetti.ts       # tiny canvas confetti
  pages/              # Home, LessonPage, StriverPage, NotFound
  types.ts            # shared types
```

## Adding a lesson

1. Add a `Lesson` object to `src/data/lessons.ts` with its unit, sections, key points and quiz.
2. Optionally attach a lab via `lab: { kind: '...' }` (see the `LabSpec` type in `src/types.ts`).
3. Add a matching entry to `src/data/challenges.ts` to give the lesson a code challenge.
4. Add a matching entry to `src/data/leetcode.ts` to give the lesson LeetCode practice.
5. The quest map, lesson numbering and progress totals update automatically.

## LeetCode practice

Every lesson ends with a **LeetCode practice** section. Each card contains the problem summary, examples, a plain-English approach, complexity, a copyable JavaScript solution and a link to the real problem. Solutions are hidden until the learner chooses to reveal them.

List and tree solutions use LeetCode's built-in `ListNode` and `TreeNode` definitions, so the code can be pasted straight into LeetCode.

## Striver's 180

The **Striver's 180** page (`/striver`) contains all 179 problems from Striver's pattern-based sheet, grouped into 17 modules:

`arrays`, `hashing`, `binary-search`, `sliding-window`, `recursion-backtracking`, `linked-list`, `stack-queue`, `greedy`, `heaps`, `binary-trees`, `bst`, `graphs`, `dp`, `tries`, `strings`, `bit-manipulation`, `mathematics`.

Each module lives in its own file under `src/data/striver/` and exports a `StriverModule`. A module contains named patterns, and each pattern contains problems with:

- a summary and 1–2 examples
- a plain-English approach explanation
- a detailed, beginner-friendly explanation
- a complete JavaScript solution (runnable in the browser)
- TypeScript, C# and Python reference solutions (copyable, not runnable in-browser)
- time and space complexity
- a takeaway and a direct takeUforward practice link
- a step-by-step animation on selected problems (visual walkthrough of pointers, swaps and partitions)

The page has a module picker, search, difficulty filters and a **Mark solved** toggle per problem. Solved IDs are stored under `dsa-quest-striver-solved-v1` in `localStorage`, separately from lesson progress.

Every Striver problem card also contains a **runnable code editor** with language tabs. JavaScript is runnable — edit the code and hit ▶ Run tests to validate against the problem's test cases (3 per problem). Passing all tests awards XP and marks the problem solved automatically. TypeScript, C# and Python tabs show reference solutions you can copy and paste into your local environment. Selected problems include an animated step-by-step visualizer (play, pause, step forward/back, restart) so you can watch the algorithm work.

To add or edit a problem, edit the matching file under `src/data/striver/`. `index.ts` aggregates the modules, so a new module file only needs to be imported and added to the `striverModules` array. Each problem can optionally include a `tests` array with `label`, `run` (JS ending in `return`) and `expected` fields, plus `solutions` for additional languages and an `explanation` string.

## Daily Byte

The **Daily Byte** page (`/daily-byte`) is a five-minute spaced-repetition session built from your Striver sheet and lesson quizzes. Each day you get five cards:

- 2 pattern checks ("Which pattern would you reach for?")
- 2 complexity checks ("What is the time complexity?")
- 1 quiz review

Cards you answer correctly move further out in your review schedule (1, 3, 7, 21 and 60 days). Cards you miss come back tomorrow. Completing the first Daily Byte of the day awards +5 XP per correct card and advances your streak.

## Gamification

Solving Striver problems now counts toward your quest:

- **Basic** = +10 XP, **Core** = +20 XP, **Pro** = +30 XP (first solve only)
- Solving any Striver problem advances your daily streak
- New badges: Pattern Seeker, Module Master, Halfway Hero and Sheet Slayer
- All progress is saved in `localStorage` under `dsa-quest-progress-v1`

## Deploying

The app is a static single-page site. After `npm run build`, serve `dist/` from any static host. Because it uses client-side routing, configure the host to fall back to `index.html` for unknown paths:

- **Netlify:** add `/* /index.html 200` to a `_redirects` file in `dist/`
- **Vercel:** add a rewrite of `/(.*)` to `/index.html`
- **GitHub Pages:** deploy `dist/` and use a `404.html` copy of `index.html`, or switch to hash routing

## Notes

- Google Fonts (Fredoka + Nunito) load from the network; the app falls back to rounded system fonts offline.
- Progress is per browser. Clearing site data or clicking **Reset progress** in the footer starts over.
