import type { Lesson } from '../types'

export const lessons: Lesson[] = [
  {
    id: 'algorithms',
    unitId: 'first-steps',
    title: 'What is an Algorithm?',
    emoji: '🧭',
    minutes: 4,
    summary: 'A recipe for computers — and why the order of steps matters.',
    sections: [
      {
        heading: 'A recipe for computers',
        body: [
          `An algorithm is simply a list of steps for solving a problem. That is the whole idea. A pancake recipe is an algorithm, and so are the directions your maps app gives you.`,
          `Computers are brilliant at following steps, but they cannot guess what you mean. If you tell a computer "make a sandwich", it will just stare at you. You have to say: get the bread, open the jar, spread the peanut butter, put the slices together — in the right order.`,
        ],
        callout: {
          icon: '🥪',
          title: 'Try this',
          text: `Write down the steps to make a sandwich, then swap two of them. Does it still work? That is why order matters in an algorithm.`,
          tone: 'sun',
        },
      },
      {
        heading: 'Every algorithm needs three things',
        body: [
          `1. Clear steps that leave no room for confusion. 2. A stopping point, so it does not run forever. 3. A correct result at the end.`,
          `When all three are true, we say the algorithm solves the problem. There can be many correct algorithms for the same problem — the fun part is choosing the best one.`,
        ],
      },
      {
        heading: 'Same problem, many recipes',
        body: [
          `Imagine sorting a hand of playing cards. You could pick the smallest card and put it first, over and over. Or you could pick up cards one at a time and slide each one into its place. Both are algorithms. They use different ideas and finish at different speeds.`,
          `In this course you will collect these recipes. Each data structure gives you new tools, and each algorithm is a new way to use them.`,
        ],
      },
    ],
    keyPoints: [
      'An algorithm is a step-by-step plan for solving a problem.',
      'Steps must be clear and in the right order.',
      'Every algorithm needs a stopping point and a correct result.',
      'One problem can have many different algorithms.',
    ],
    quiz: [
      {
        id: 'algo-q1',
        question: 'What is an algorithm?',
        options: [
          'A programming language',
          'A step-by-step plan for solving a problem',
          'A type of computer',
          'A fancy name for a website',
        ],
        answer: 1,
        explain: 'An algorithm is any clear, ordered set of steps that solves a problem. It does not have to be code — a recipe counts too!',
      },
      {
        id: 'algo-q2',
        question: 'Which of these is NOT needed for a good algorithm?',
        options: [
          'Clear steps',
          'A stopping point',
          'A correct result',
          'Expensive hardware',
        ],
        answer: 3,
        explain: 'Expensive hardware is not part of an algorithm. An algorithm is the plan, not the machine that runs it.',
      },
      {
        id: 'algo-q3',
        question: 'Why does the order of steps matter?',
        options: [
          'Computers like surprises',
          'Wrong order can give a wrong result',
          'It makes code longer',
          'It does not matter at all',
        ],
        answer: 1,
        explain: 'Spread peanut butter before opening the jar and you will make a mess. Order changes the result — and sometimes the whole plan fails.',
      },
    ],
  },
  {
    id: 'big-o',
    unitId: 'first-steps',
    title: 'Big-O Made Simple',
    emoji: '⏱️',
    minutes: 5,
    summary: 'Measure how an algorithm slows down as its input grows.',
    lab: { kind: 'bigo' },
    labIntro: 'Drag the slider and watch how fast the work grows. O(1) stays flat while O(n²) explodes.',
    sections: [
      {
        heading: 'Speed is not measured in seconds',
        body: [
          `Your laptop and your friend's laptop run at different speeds, so "it took 2 seconds" is not a fair measure. Instead, we count how the number of steps grows as the input gets bigger. We call the input size n.`,
          `Think about finding a name in a phone book. If you flip through one page at a time, the work grows in step with the number of pages. If you open the book in the middle and keep halving, you barely do any work at all — even in a giant book.`,
        ],
      },
      {
        heading: 'The three shapes you will see most',
        body: [
          `O(1) — constant time. The work stays the same no matter how big the input is. Example: grabbing the first item in an array.`,
          `O(n) — linear time. Double the input, roughly double the work. Example: checking every item in a list once.`,
          `O(n²) — quadratic time. Double the input and the work roughly quadruples. Example: comparing every pair of items, like many simple sorting algorithms do.`,
        ],
        callout: {
          icon: '📈',
          title: 'Big-O is about growth',
          text: `Big-O ignores small details and asks: when n gets huge, how bad does it get? An O(n²) algorithm can feel fine on 10 items and hopeless on 10,000.`,
          tone: 'grape',
        },
      },
      {
        heading: 'Why should you care?',
        body: [
          `Because the difference is dramatic. For one million items, an O(n) algorithm does about a million steps. A good O(log n) algorithm might do only 20. An O(n²) algorithm would do a trillion — enough to keep your computer busy for a very long time.`,
          `When you learn a new algorithm, always ask: what is its Big-O? It tells you when the recipe is a good choice and when you should reach for something better.`,
        ],
      },
    ],
    keyPoints: [
      'Big-O describes how work grows as the input size n grows.',
      'O(1) is constant — the same work for any input size.',
      'O(n) grows with the input; O(n²) grows much faster.',
      'For huge inputs, a better Big-O matters far more than a faster computer.',
    ],
    quiz: [
      {
        id: 'bigo-q1',
        question: 'In Big-O, what does n usually represent?',
        options: [
          'The number of computers',
          'The size of the input',
          'The speed of the CPU',
          'The number of lines of code',
        ],
        answer: 1,
        explain: 'n is the size of the input — the number of items, pages, players, and so on. Big-O tells us how the work grows as n grows.',
      },
      {
        id: 'bigo-q2',
        question: 'An algorithm that checks every item in a list exactly once is…',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 2,
        explain: 'One pass over n items is O(n): double the items, double the checks.',
      },
      {
        id: 'bigo-q3',
        question: 'If the input doubles, roughly how much more work does an O(n²) algorithm do?',
        options: ['The same', 'Twice as much', 'Four times as much', 'Half as much'],
        answer: 2,
        explain: 'If n becomes 2n, then n² becomes (2n)² = 4n². That is four times the work. This is why quadratic algorithms struggle with big data.',
      },
    ],
  },
  {
    id: 'arrays',
    unitId: 'first-steps',
    title: 'Arrays: A Row of Lockers',
    emoji: '🗄️',
    minutes: 5,
    summary: 'Numbered slots that let you jump straight to any item.',
    lab: { kind: 'array' },
    labIntro: 'Click a locker to look inside, then try inserting and removing to feel the cost of shifting.',
    sections: [
      {
        heading: 'A row of numbered lockers',
        body: [
          `An array is a row of slots, side by side in memory. Each slot holds one value, and each slot has a number called an index. That is it — simple and incredibly useful.`,
          `Because the slots are the same size and sit next to each other, the computer can calculate exactly where any slot lives. That means grabbing arr[3] takes the same tiny amount of time no matter how long the array is. We call this O(1) access.`,
        ],
        callout: {
          icon: '0️⃣',
          title: 'Zero-based indexing',
          text: `The first slot is index 0, not 1. So in [10, 20, 30], the 10 is at index 0 and the 30 is at index 2. It feels odd at first, but you get used to it quickly.`,
          tone: 'mint',
        },
      },
      {
        heading: 'Why index 0?',
        body: [
          `The index is really an offset: how far to move from the start of the array. The first slot is 0 steps away from the start. The second is 1 step away. The computer does start + index × slotSize, and zero makes that math clean.`,
        ],
      },
      {
        heading: 'Adding and removing has a cost',
        body: [
          `Changing a value at an index is fast. But inserting in the middle is not: every item to the right has to shift over to make room. Removing from the middle causes the same shifting in reverse. In the worst case that is O(n) work.`,
          `Adding to the end is usually cheap (O(1)), which is why arrays are great when you mainly read and append.`,
        ],
        callout: {
          icon: '🚚',
          title: 'Think of a row of chairs',
          text: `If someone squeezes into the middle of a row, everyone to their right must shuffle over. That shuffle is the hidden cost of inserting into an array.`,
          tone: 'coral',
        },
      },
    ],
    keyPoints: [
      'An array stores items in numbered slots called indices.',
      'The first index is 0.',
      'Reading or writing by index is O(1) — super fast.',
      'Inserting or removing in the middle is O(n) because items must shift.',
    ],
    quiz: [
      {
        id: 'arrays-q1',
        question: 'What is the index of the first item in an array?',
        options: ['1', '0', '-1', 'It depends on the language'],
        answer: 1,
        explain: 'Arrays are zero-indexed: the first slot is index 0, the second is 1, and so on.',
      },
      {
        id: 'arrays-q2',
        question: 'Why is reading arr[5] so fast?',
        options: [
          'The computer searches one by one',
          'It calculates the exact memory location instantly',
          'It keeps a copy of every value',
          'It asks the operating system nicely',
        ],
        answer: 1,
        explain: 'Because slots are contiguous and equal-sized, the computer computes the address directly — no searching needed. That is O(1).',
      },
      {
        id: 'arrays-q3',
        question: 'Why is inserting at the front of an array slow?',
        options: [
          'Arrays cannot grow',
          'Every other item must shift right',
          'The computer must sort it again',
          'It is actually very fast',
        ],
        answer: 1,
        explain: 'Making room at index 0 means shifting every existing item one slot to the right — O(n) work in the worst case.',
      },
    ],
  },
  {
    id: 'bubble-sort',
    unitId: 'sorting',
    title: 'Bubble Sort',
    emoji: '🫧',
    minutes: 5,
    summary: 'Compare neighbours and swap until the biggest values float to the end.',
    lab: { kind: 'sorting', algorithm: 'bubble' },
    labIntro: 'Press play, then step through it yourself. Watch the biggest number bubble to the right on each pass.',
    sections: [
      {
        heading: 'Swap your way to the top',
        body: [
          `Bubble sort walks along the list comparing each pair of neighbours. If the left one is bigger, it swaps them. By the time it reaches the end, the biggest value has "bubbled" all the way to the last slot.`,
          `Then it goes back to the start and does it again — but this time it can stop one slot earlier, because the last slot is already sorted. Each pass leaves the biggest remaining value in place.`,
        ],
      },
      {
        heading: 'A tiny walk-through',
        body: [
          `Start with [4, 2, 7, 1]. Compare 4 and 2: swap → [2, 4, 7, 1]. Compare 4 and 7: already in order. Compare 7 and 1: swap → [2, 4, 1, 7]. One pass done, and 7 is locked in at the end.`,
          `The next pass handles [2, 4, 1], then [2, 1], and finally [1, 2]. Sorted! Notice how the work shrinks on every pass.`,
        ],
        callout: {
          icon: '🫧',
          title: 'Why the name?',
          text: `Big values rise to the end of the list just like bubbles rise to the top of a glass. Each pass carries the biggest value all the way up.`,
          tone: 'grape',
        },
      },
      {
        heading: 'When should you use it?',
        body: [
          `Honestly? Rarely for real work. Bubble sort is O(n²), so it gets slow quickly: 10,000 items could mean around 100 million comparisons. It is brilliant for learning, and fine for tiny lists or nearly sorted lists when you add an early-exit check.`,
          `Its charm is that it is easy to understand and needs almost no extra memory. But if you need speed, better sorting recipes are waiting in the next lessons.`,
        ],
      },
    ],
    keyPoints: [
      'Compare each pair of neighbours and swap if they are out of order.',
      'After each pass, the largest remaining value is in its final place.',
      'Worst-case time is O(n²), so it is slow for large lists.',
      'It is simple and uses almost no extra memory.',
    ],
    quiz: [
      {
        id: 'bubble-q1',
        question: 'After one full pass of bubble sort, where is the largest value?',
        options: [
          'At the start',
          'In the middle',
          'At the end',
          'It is deleted',
        ],
        answer: 2,
        explain: 'The largest value gets compared and swapped all the way to the right, so it ends up at the end of the list.',
      },
      {
        id: 'bubble-q2',
        question: 'What is bubble sort’s worst-case time complexity?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 3,
        explain: 'It makes roughly n passes, each with up to n comparisons — that is about n² operations, written O(n²).',
      },
      {
        id: 'bubble-q3',
        question: 'What does bubble sort do when two neighbours are already in order?',
        options: [
          'Swaps them anyway',
          'Leaves them and moves on',
          'Restarts from the beginning',
          'Stops sorting',
        ],
        answer: 1,
        explain: 'It only swaps when the left value is bigger than the right one. If they are in order, it simply moves to the next pair.',
      },
    ],
  },
  {
    id: 'selection-sort',
    unitId: 'sorting',
    title: 'Selection Sort',
    emoji: '🔎',
    minutes: 4,
    summary: 'Find the smallest value, put it first, and repeat.',
    lab: { kind: 'sorting', algorithm: 'selection' },
    labIntro: 'Watch the sorted section grow from the left, one smallest value at a time.',
    sections: [
      {
        heading: 'Find the smallest, lock it in',
        body: [
          `Selection sort scans the unsorted part of the list to find the smallest value. Then it swaps that value into the first unsorted slot. Now the sorted section is one item bigger, and it repeats with the rest.`,
          `Think of lining up kids by height. You look across the whole group, pick the shortest, and put them at the front. Then you scan again for the next shortest, and so on.`,
        ],
      },
      {
        heading: 'Fewer swaps, same comparisons',
        body: [
          `Selection sort makes only about one swap per pass, while bubble sort might swap many times. That can matter when moving items is expensive.`,
          `But finding the smallest value still means scanning the rest of the list every time. That is O(n²) comparisons, even if the list is already sorted. It never gets to skip work the way bubble sort can with an early exit.`,
        ],
        callout: {
          icon: '🔁',
          title: 'Small but mighty',
          text: `Selection sort is a great first sorting algorithm to code yourself: two loops, one swap, done.`,
          tone: 'sun',
        },
      },
      {
        heading: 'When is it a good pick?',
        body: [
          `For small lists, or when swaps are costly and comparisons are cheap, selection sort is a reasonable choice. For large lists, algorithms like merge sort or quicksort leave it far behind.`,
        ],
      },
    ],
    keyPoints: [
      'Each pass finds the smallest remaining value.',
      'That value is swapped into the next sorted position.',
      'It always does about n² comparisons — even on sorted input.',
      'It performs very few swaps compared with bubble sort.',
    ],
    quiz: [
      {
        id: 'selection-q1',
        question: 'What does each pass of selection sort do?',
        options: [
          'Swaps every pair it sees',
          'Puts the next smallest value in place',
          'Splits the list in half',
          'Moves the largest value to the end',
        ],
        answer: 1,
        explain: 'It scans for the smallest remaining value and swaps it into the next slot of the sorted section.',
      },
      {
        id: 'selection-q2',
        question: 'How many comparisons does selection sort make on an already sorted list?',
        options: [
          'None',
          'About n',
          'About n²',
          'About log n',
        ],
        answer: 2,
        explain: 'It still scans the whole unsorted part every pass, so it does about n² comparisons even when everything is already in order.',
      },
      {
        id: 'selection-q3',
        question: 'What is selection sort’s main advantage over bubble sort?',
        options: [
          'It is O(n)',
          'It makes very few swaps',
          'It works without comparisons',
          'It sorts in reverse',
        ],
        answer: 1,
        explain: 'It typically swaps once per pass, while bubble sort can swap many times in a single pass.',
      },
    ],
  },
  {
    id: 'insertion-sort',
    unitId: 'sorting',
    title: 'Insertion Sort',
    emoji: '🃏',
    minutes: 4,
    summary: 'Sort cards in your hand by sliding each new card into place.',
    lab: { kind: 'sorting', algorithm: 'insertion' },
    labIntro: 'Watch the sorted hand grow on the left while each new card slides into its spot.',
    sections: [
      {
        heading: 'Sort like a card player',
        body: [
          `Hold a few cards in your hand, already sorted. Pick up a new card and slide it left until it fits between the right two cards. That is insertion sort!`,
          `The algorithm treats the left part of the list as your sorted hand. It takes the next item and shifts bigger items to the right until there is a gap in the right place, then drops the item in.`,
        ],
      },
      {
        heading: 'Great when things are almost sorted',
        body: [
          `If a list is nearly sorted, each item only slides a little, so insertion sort is close to O(n) — very fast. On a fully reversed list it shifts everything, giving O(n²).`,
          `This makes it a favourite for small lists and as a helper inside bigger algorithms. Many real-world sorts switch to insertion sort when a chunk gets small enough.`,
        ],
        callout: {
          icon: '💡',
          title: 'Best case vs worst case',
          text: `Nearly sorted → about n moves (O(n)). Completely reversed → about n² moves (O(n²)). Same algorithm, very different days.`,
          tone: 'mint',
        },
      },
      {
        heading: 'The catch',
        body: [
          `Like bubble and selection sort, it is quadratic in the worst case, so it is not the tool for a million items. But it is stable (equal items keep their order), simple, and excellent on small or nearly sorted data.`,
        ],
      },
    ],
    keyPoints: [
      'Insertion sort grows a sorted section from the left.',
      'Each new item slides left until it fits in order.',
      'Nearly sorted input makes it close to O(n).',
      'Worst case is O(n²), but it is great for small lists.',
    ],
    quiz: [
      {
        id: 'insertion-q1',
        question: 'How does insertion sort place each new item?',
        options: [
          'It swaps every neighbour to the end',
          'It slides it left until it fits in order',
          'It picks a random slot',
          'It splits the list in half',
        ],
        answer: 1,
        explain: 'It shifts bigger items right and drops the new item into the gap, just like arranging cards in your hand.',
      },
      {
        id: 'insertion-q2',
        question: 'What is insertion sort’s best-case time?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 2,
        explain: 'On a nearly sorted (or already sorted) list, each item barely moves, so the total work is about n — O(n).',
      },
      {
        id: 'insertion-q3',
        question: 'Which algorithm is usually best for a tiny, nearly sorted list?',
        options: ['Bubble sort', 'Selection sort', 'Insertion sort', 'None of them'],
        answer: 2,
        explain: 'Insertion sort shines here: few shifts, simple code, and close to O(n) performance.',
      },
    ],
  },
  {
    id: 'stacks',
    unitId: 'stacks-queues',
    title: 'Stacks: The Plate Pile',
    emoji: '🥞',
    minutes: 4,
    summary: 'Last in, first out — like a pile of plates.',
    lab: { kind: 'stackqueue', mode: 'stack' },
    labIntro: 'Push items onto the pile and pop them off. Notice that the newest item always leaves first.',
    sections: [
      {
        heading: 'A pile of plates',
        body: [
          `A stack works like a pile of plates in a cafeteria. You add a plate on top, and when you take one, you take it from the top too. The last plate you put on is the first one you take off.`,
          `We call this LIFO: Last In, First Out. In code, adding is called push, removing is called pop, and looking at the top without removing it is called peek.`,
        ],
        callout: {
          icon: '🤔',
          title: 'Can I grab the middle?',
          text: `Nope! A stack only lets you touch the top. That seems limiting, but it is exactly what makes stacks perfect for undo buttons and nested tasks.`,
          tone: 'mint',
        },
      },
      {
        heading: 'Where you already meet stacks',
        body: [
          `The undo button in an editor: every action is pushed onto a stack, and undo pops the latest one. The browser back button works the same way.`,
          `Your computer also uses a call stack to run functions. When a function calls another, the new call is pushed on top. When it finishes, it is popped off and the previous function continues.`,
        ],
      },
      {
        heading: 'The three moves',
        body: [
          `Push adds to the top. Pop removes the top. Peek reads the top. Every one of these is O(1) — instant — because you never need to search through the stack.`,
        ],
      },
    ],
    keyPoints: [
      'A stack is Last In, First Out (LIFO).',
      'Push adds to the top; pop removes from the top.',
      'Peek looks at the top without removing it.',
      'Push, pop, and peek are all O(1).',
    ],
    quiz: [
      {
        id: 'stacks-q1',
        question: 'Which order does a stack follow?',
        options: [
          'First In, First Out',
          'Last In, First Out',
          'Smallest In, First Out',
          'Random order',
        ],
        answer: 1,
        explain: 'A stack is LIFO — the last item pushed is the first one popped, just like plates on a pile.',
      },
      {
        id: 'stacks-q2',
        question: 'You push A, then B, then C. What does the first pop return?',
        options: ['A', 'B', 'C', 'Nothing'],
        answer: 2,
        explain: 'C was pushed last, so it sits on top and comes off first.',
      },
      {
        id: 'stacks-q3',
        question: 'Which feature is a natural fit for a stack?',
        options: [
          'A printer job queue',
          'The browser back button',
          'Sorting a list',
          'Searching a phone book',
        ],
        answer: 1,
        explain: 'Back and undo need the most recent action first, which is exactly LIFO — a stack.',
      },
    ],
  },
  {
    id: 'queues',
    unitId: 'stacks-queues',
    title: 'Queues: The Snack Line',
    emoji: '🍦',
    minutes: 4,
    summary: 'First in, first out — like a line at the snack bar.',
    lab: { kind: 'stackqueue', mode: 'queue' },
    labIntro: 'Add people to the back of the line and serve from the front. The first one in is the first one out.',
    sections: [
      {
        heading: 'The fairest line in the world',
        body: [
          `A queue is a line, just like the one at the snack bar. New people join at the back, and the person at the front gets served first. First In, First Out — FIFO.`,
          `We use enqueue to add at the back, dequeue to remove from the front, and front to peek at who is next. All of these are O(1).`,
        ],
        callout: {
          icon: '🎟️',
          title: 'Stack vs queue',
          text: `A stack is a pile of plates (newest first). A queue is a line at the snack bar (oldest first). Same idea, opposite rules.`,
          tone: 'grape',
        },
      },
      {
        heading: 'Queues are everywhere',
        body: [
          `Printer jobs are a queue: documents print in the order they were sent. Support tickets, delivery orders, and download lists are queues too.`,
          `Queues are also the secret ingredient in breadth-first search, where we explore a graph level by level. You will meet that idea again with trees.`,
        ],
      },
      {
        heading: 'Keep it fair',
        body: [
          `Queues guarantee that nobody gets skipped. That fairness is why they show up whenever order matters: task schedulers, message systems, and call centres all rely on them.`,
        ],
      },
    ],
    keyPoints: [
      'A queue is First In, First Out (FIFO).',
      'Enqueue adds at the back; dequeue removes from the front.',
      'Peeking at the front shows who is next.',
      'Enqueue, dequeue, and front are all O(1).',
    ],
    quiz: [
      {
        id: 'queues-q1',
        question: 'Which order does a queue follow?',
        options: [
          'Last In, First Out',
          'First In, First Out',
          'Biggest In, First Out',
          'Random order',
        ],
        answer: 1,
        explain: 'A queue is FIFO — the first item to arrive is the first one served, like a fair line.',
      },
      {
        id: 'queues-q2',
        question: 'You enqueue A, then B, then C. What does the first dequeue return?',
        options: ['A', 'B', 'C', 'Nothing'],
        answer: 0,
        explain: 'A joined the queue first, so A is at the front and leaves first.',
      },
      {
        id: 'queues-q3',
        question: 'Which of these is a queue in real life?',
        options: [
          'A pile of dirty dishes',
          'Printer jobs waiting to print',
          'The undo history in an editor',
          'A stack of books',
        ],
        answer: 1,
        explain: 'Print jobs are handled in the order they were sent, which is FIFO — a queue.',
      },
    ],
  },
  {
    id: 'linked-lists',
    unitId: 'linked-lists',
    title: 'Linked Lists: Follow the Clues',
    emoji: '🔗',
    minutes: 5,
    summary: 'A chain of nodes where each one points to the next.',
    lab: { kind: 'linkedlist' },
    labIntro: 'Build a chain, add and remove nodes, then walk it from the head to the end.',
    sections: [
      {
        heading: 'A treasure hunt, not a row',
        body: [
          `An array is a row of lockers. A linked list is a treasure hunt. Each clue (we call it a node) holds a value and a pointer to the next clue. Follow the pointers and you reach the end, where the final pointer says null — nothing left.`,
          `The first node is called the head. The last is the tail. You always start at the head and walk forward.`,
        ],
        callout: {
          icon: '🧭',
          title: 'No jumping',
          text: `You cannot jump straight to the 5th node. You must start at the head and follow four pointers. That makes lookup O(n), unlike an array’s O(1).`,
          tone: 'coral',
        },
      },
      {
        heading: 'Trading places with arrays',
        body: [
          `Linked lists win at the edges. Adding a new node at the head is O(1): create it, point it at the old head, update the head. No shifting needed. Removing the head is just as fast.`,
          `Arrays win at random access. Need item 437? arr[437] is instant. In a linked list you would walk 438 nodes. Arrays also use memory more compactly.`,
        ],
        callout: {
          icon: '⚖️',
          title: 'Pick the right tool',
          text: `Lots of adding and removing at the ends? A linked list can shine. Lots of jumping to items by position? Use an array.`,
          tone: 'grape',
        },
      },
      {
        heading: 'Why bother?',
        body: [
          `Linked lists teach one of the biggest ideas in data structures: how you arrange things in memory changes what is fast and what is slow. They also power more advanced structures, like the chains inside hash tables and the adjacency lists used for graphs.`,
        ],
      },
    ],
    keyPoints: [
      'Each node stores a value and a pointer to the next node.',
      'The head is the start; the tail points to null.',
      'You must walk from the head to reach a position — O(n).',
      'Adding or removing at the head is O(1).',
    ],
    quiz: [
      {
        id: 'linked-q1',
        question: 'What does the last node in a linked list point to?',
        options: ['The head', 'Itself', 'null (nothing)', 'The value 0'],
        answer: 2,
        explain: 'The final node’s next pointer is null, marking the end of the chain.',
      },
      {
        id: 'linked-q2',
        question: 'How do you reach the 3rd node in a linked list?',
        options: [
          'Jump straight to index 3',
          'Start at the head and follow two pointers',
          'Sort the list first',
          'Use the tail pointer',
        ],
        answer: 1,
        explain: 'Start at the head (node 1) and follow next twice to reach node 3. There is no direct jump.',
      },
      {
        id: 'linked-q3',
        question: 'Why is adding a node at the head fast?',
        options: [
          'It scans the whole list',
          'It only updates a couple of pointers',
          'It copies the entire list',
          'It sorts the nodes first',
        ],
        answer: 1,
        explain: 'You create a node, point it at the current head, and move the head — a constant number of steps, O(1).',
      },
    ],
  },
  {
    id: 'searching',
    unitId: 'search-trees',
    title: 'Searching: Linear vs Binary',
    emoji: '🔍',
    minutes: 5,
    summary: 'Check one by one, or split the search space in half.',
    lab: { kind: 'search' },
    labIntro: 'Start the race and watch binary search skip past linear search. Try picking a new target first.',
    sections: [
      {
        heading: 'Page by page, or split the book',
        body: [
          `Looking for a word in a dictionary? You could start at page one and check every page. That is linear search: look at each item until you find it. Simple, and O(n).`,
          `Or you could open the book in the middle and ask: is my word before or after this page? Then jump to the middle of the remaining half, and repeat. That is binary search, and it is O(log n) — dramatically faster on large inputs.`,
        ],
        callout: {
          icon: '⚠️',
          title: 'One big rule',
          text: `Binary search only works when the list is sorted. If the items are scrambled, "before or after the middle" tells you nothing.`,
          tone: 'coral',
        },
      },
      {
        heading: 'How fast is halving?',
        body: [
          `Every check throws away half of what is left. From 16 items you go to 8, then 4, then 2, then 1 — at most about 4 checks. From one million items, it takes only about 20 checks.`,
          `Linear search on the same million items could take a million checks. That is the difference between a blink and a coffee break.`,
        ],
      },
      {
        heading: 'Which one should you use?',
        body: [
          `If the data is small, linear search is fine and needs no setup. If the data is sorted and large, binary search is the clear winner. If you will search the same data again and again, it is often worth sorting it once to unlock binary search.`,
        ],
      },
    ],
    keyPoints: [
      'Linear search checks items one by one — O(n).',
      'Binary search halves the search space each time — O(log n).',
      'Binary search requires the data to be sorted.',
      'Halving is powerful: a million items take about 20 checks.',
    ],
    quiz: [
      {
        id: 'search-q1',
        question: 'What does binary search require before it can run?',
        options: [
          'The list must be sorted',
          'The list must be empty',
          'The list must have no duplicates',
          'The list must be a linked list',
        ],
        answer: 0,
        explain: 'Binary search decides which half to keep based on order, so the data must be sorted first.',
      },
      {
        id: 'search-q2',
        question: 'Roughly how many checks does binary search need for 16 sorted items?',
        options: ['1', '4', '8', '16'],
        answer: 1,
        explain: 'Halving: 16 → 8 → 4 → 2 → 1, so about 4 checks. That is log₂(16).',
      },
      {
        id: 'search-q3',
        question: 'For a huge sorted list, which search is faster?',
        options: ['Linear search', 'Binary search', 'They are equal', 'Neither works'],
        answer: 1,
        explain: 'Binary search’s O(log n) beats linear search’s O(n) by a huge margin as the list grows.',
      },
    ],
  },
  {
    id: 'binary-trees',
    unitId: 'search-trees',
    title: 'Binary Trees',
    emoji: '🌳',
    minutes: 6,
    summary: 'An upside-down family tree where every node has at most two children.',
    lab: { kind: 'tree' },
    labIntro: 'Run each traversal and follow the glowing nodes. In a search tree, in-order visits come out sorted!',
    sections: [
      {
        heading: 'An upside-down family tree',
        body: [
          `A tree is like a family tree turned upside down. The top node is the root. Each node can have children below it, and a node with no children is called a leaf.`,
          `In a binary tree, each node has at most two children — usually called left and right. That simple rule turns out to be incredibly useful.`,
        ],
        callout: {
          icon: '🌱',
          title: 'Tree words',
          text: `Root = the top. Leaf = no children. Parent = a node above. Child = a node below. Depth = how far down you are.`,
          tone: 'sky',
        },
      },
      {
        heading: 'The binary search tree trick',
        body: [
          `In a binary search tree (BST), every value in the left subtree is smaller than the node, and every value in the right subtree is bigger. Now searching works like binary search: compare with the root, then go left or right and ignore the other half.`,
          `This is why balanced trees are so valuable: each comparison halves the possibilities, so search is O(log n) when the tree is balanced.`,
        ],
      },
      {
        heading: 'Two ways to explore',
        body: [
          `Breadth-first search (BFS) visits the tree level by level, using a queue. Depth-first search (DFS) dives all the way down a branch before backing up, using recursion or a stack.`,
          `DFS comes in three flavours. Pre-order visits a node before its children (great for copying a tree). In-order visits left, node, right — and on a BST that outputs values in sorted order. Post-order visits children before the node (great for deleting a tree).`,
        ],
      },
    ],
    keyPoints: [
      'A binary tree node has at most two children.',
      'The root is at the top; leaves have no children.',
      'In a BST, left is smaller and right is bigger.',
      'BFS explores level by level; DFS dives deep first.',
      'In-order traversal of a BST gives sorted order.',
    ],
    quiz: [
      {
        id: 'tree-q1',
        question: 'What do we call the top node of a tree?',
        options: ['The leaf', 'The root', 'The tail', 'The head'],
        answer: 1,
        explain: 'The root is the single node at the top from which all other nodes branch out.',
      },
      {
        id: 'tree-q2',
        question: 'What is special about an in-order traversal of a binary search tree?',
        options: [
          'It visits the root first',
          'It outputs values in sorted order',
          'It visits only leaves',
          'It reverses the tree',
        ],
        answer: 1,
        explain: 'In-order goes left, node, right. Because left is smaller and right is bigger, the values come out smallest to largest.',
      },
      {
        id: 'tree-q3',
        question: 'Which traversal visits the tree level by level?',
        options: ['Pre-order DFS', 'In-order DFS', 'Breadth-first search', 'Post-order DFS'],
        answer: 2,
        explain: 'BFS uses a queue to visit all nodes at one depth before moving to the next level.',
      },
    ],
  },
  {
    id: 'recursion',
    unitId: 'power-ups',
    title: 'Recursion: Functions That Repeat',
    emoji: '🌀',
    minutes: 6,
    summary: 'Solve a problem by letting a function call itself on a smaller version.',
    lab: { kind: 'recursion' },
    labIntro: 'Watch the call stack grow and then unwind as factorial(4) solves itself.',
    sections: [
      {
        heading: 'A function that calls itself',
        body: [
          `Recursion is when a function calls itself with a smaller version of the same problem. Think of Russian nesting dolls: open one, and inside is a slightly smaller doll of the same kind. Keep opening until you reach the tiniest doll that does not open at all.`,
          `Each call pauses and waits for the smaller call to finish. Nothing is duplicated — the same recipe is reused with a different input.`,
        ],
        callout: {
          icon: '🪆',
          title: 'Trust the leap',
          text: `When you write a recursive function, assume the smaller call already works. Your only job is to handle the current step and to stop at the right moment.`,
          tone: 'grape',
        },
      },
      {
        heading: 'The base case is the escape hatch',
        body: [
          `Every recursive function needs a base case: the small input where the answer is obvious and the function stops calling itself. Without one, the calls never end.`,
          `For factorial, 1! is 1. That is the base case. For any bigger n, factorial(n) is n × factorial(n − 1). So 4! = 4 × 3!, 3! = 3 × 2!, and so on down to 1.`,
        ],
        callout: {
          icon: '🛑',
          title: 'No base case? No good',
          text: `If a recursive function forgets to stop, it keeps calling itself until the computer runs out of stack space. That crash is called a stack overflow.`,
          tone: 'coral',
        },
      },
      {
        heading: 'The call stack is your friend',
        body: [
          `Each waiting call sits on a stack. factorial(4) waits for factorial(3), which waits for factorial(2), and so on. When the base case returns 1, the stack unwinds: 2! returns 2, 3! returns 6, and finally 4! returns 24.`,
          `Recursion is a natural fit for problems that are made of smaller copies of themselves — trees, folder structures, and divide-and-conquer algorithms.`,
        ],
      },
    ],
    keyPoints: [
      'Recursion is a function solving a problem by calling itself on a smaller input.',
      'A base case stops the recursion.',
      'Each call waits on the call stack, then results unwind in reverse order.',
      'Missing or unreachable base cases cause stack overflow.',
    ],
    quiz: [
      {
        id: 'recursion-q1',
        question: 'What is recursion?',
        options: [
          'A function that calls itself',
          'A loop that never ends',
          'A type of array',
          'A way to store passwords',
        ],
        answer: 0,
        explain: 'A recursive function solves a problem by calling itself with a smaller version of the same problem.',
      },
      {
        id: 'recursion-q2',
        question: 'What is a base case?',
        options: [
          'The condition that stops the recursion',
          'The first line of code in a file',
          'The largest input the function accepts',
          'A type of error message',
        ],
        answer: 0,
        explain: 'The base case is the small, simple input where the function returns an answer without calling itself again.',
      },
      {
        id: 'recursion-q3',
        question: 'What happens if a recursive function has no reachable base case?',
        options: [
          'It returns 0 immediately',
          'It keeps calling itself until the stack overflows',
          'JavaScript adds a base case automatically',
          'Nothing — it just runs once',
        ],
        answer: 1,
        explain: 'The calls keep piling up on the call stack until there is no room left, causing a stack overflow crash.',
      },
    ],
  },
  {
    id: 'hash-tables',
    unitId: 'power-ups',
    title: 'Hash Tables: The Coat Check',
    emoji: '🔑',
    minutes: 6,
    summary: 'Store keys in numbered buckets so lookups feel almost instant.',
    lab: { kind: 'hashtable' },
    labIntro: 'Type a key, see its hash, and watch collisions chain inside a bucket.',
    sections: [
      {
        heading: 'The coat-check magic trick',
        body: [
          `At a coat check, you hand over your coat and get a numbered ticket. Later you show the ticket and the attendant walks straight to your coat. No searching through piles.`,
          `A hash table works the same way. A hash function turns a key (like "cat") into a bucket number. The value is stored in that bucket. To find it again, you run the same hash function and jump straight there. On average that is O(1) — constant time.`,
        ],
        callout: {
          icon: '🎟️',
          title: 'Same key, same number',
          text: `A good hash function always gives the same bucket for the same key, and spreads different keys across buckets evenly.`,
          tone: 'mint',
        },
      },
      {
        heading: 'Collisions are normal',
        body: [
          `Two different keys can hash to the same bucket. That is called a collision, and it is completely normal — there are usually far more possible keys than buckets.`,
          `The fix is simple: each bucket holds a little chain of entries. If "cat" and "bird" share a bucket, we check both. A good hash function keeps chains short, so lookups stay fast on average.`,
        ],
        callout: {
          icon: '⚠️',
          title: 'Average vs worst case',
          text: `Hash tables are O(1) on average, but O(n) in the worst case if every key lands in one bucket. Good hashing keeps that from happening.`,
          tone: 'coral',
        },
      },
      {
        heading: 'Where you meet them',
        body: [
          `JavaScript objects and Maps, Python dictionaries, database indexes, caches, spell checkers and username lookups all rely on hash tables.`,
          `Whenever you see "look this up by key", there is a good chance a hash table is doing the work behind the scenes.`,
        ],
      },
    ],
    keyPoints: [
      'A hash function maps a key to a bucket index.',
      'Lookups, inserts and deletes are O(1) on average.',
      'A collision is when two keys hash to the same bucket; chaining stores both.',
      'In the worst case — everything in one bucket — operations become O(n).',
    ],
    quiz: [
      {
        id: 'hash-q1',
        question: 'What does a hash function do?',
        options: [
          'Turns a key into a bucket number',
          'Sorts all the keys',
          'Deletes old values',
          'Encrypts the value',
        ],
        answer: 0,
        explain: 'It converts a key into an index so the table knows exactly which bucket to use.',
      },
      {
        id: 'hash-q2',
        question: 'What is a collision?',
        options: [
          'Two different keys land in the same bucket',
          'A key with no value',
          'Two buckets with the same number',
          'A missing hash function',
        ],
        answer: 0,
        explain: 'Different keys can produce the same bucket index. Chaining (a small list per bucket) handles it.',
      },
      {
        id: 'hash-q3',
        question: 'What is the average time for a hash table lookup?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 0,
        explain: 'With a good hash function, the table jumps to the bucket directly and only checks a short chain — O(1) on average.',
      },
    ],
  },
  {
    id: 'graphs',
    unitId: 'power-ups',
    title: 'Graphs: Maps of Connection',
    emoji: '🗺️',
    minutes: 6,
    summary: 'Explore networks of nodes and edges with BFS and DFS.',
    lab: { kind: 'graph' },
    labIntro: 'Run BFS and DFS on the same map and compare the order they visit nodes.',
    sections: [
      {
        heading: 'Everything is connected',
        body: [
          `A graph is a set of nodes (also called vertices) connected by edges. Friends on a social network: nodes are people, edges are friendships. A map: nodes are cities, edges are roads.`,
          `Edges can be directed (one-way, like a follower) or undirected (two-way, like a friendship). They can also carry weights, such as distance or cost.`,
        ],
        callout: {
          icon: '📋',
          title: 'The adjacency list',
          text: `The usual way to store a graph is a list of neighbours per node: { A: ["B", "C"], B: ["A"], C: ["A"] }. Small and fast for sparse graphs.`,
          tone: 'sky',
        },
      },
      {
        heading: 'Two ways to explore',
        body: [
          `Breadth-first search (BFS) uses a queue. It visits all neighbours at the current distance before going deeper. In an unweighted graph, that means it finds the shortest path in number of edges.`,
          `Depth-first search (DFS) uses a stack or recursion. It dives as far down one path as it can before backing up. DFS is great for exploring every possibility, detecting cycles, or solving a maze.`,
        ],
        callout: {
          icon: '🧭',
          title: 'Queue or stack?',
          text: `BFS = queue (first in, first out, explore wide). DFS = stack (last in, first out, dive deep). The traversal changes completely.`,
          tone: 'grape',
        },
      },
      {
        heading: 'Graphs are everywhere',
        body: [
          `Maps and navigation, recommendation engines, dependency resolution, web crawlers, network routing and scheduling are all graph problems in disguise.`,
          `Once you can spot nodes and edges, a surprising number of real problems become "just run BFS or DFS".`,
        ],
      },
    ],
    keyPoints: [
      'Graphs are nodes (vertices) joined by edges.',
      'Edges can be directed or undirected, weighted or unweighted.',
      'BFS uses a queue and explores level by level.',
      'DFS uses a stack or recursion and dives deep first.',
      'BFS finds shortest paths in unweighted graphs.',
    ],
    quiz: [
      {
        id: 'graph-q1',
        question: 'What is another name for a graph node?',
        options: ['Vertex', 'Leaf', 'Root', 'Bucket'],
        answer: 0,
        explain: 'Nodes are also called vertices. The connections between them are edges.',
      },
      {
        id: 'graph-q2',
        question: 'Which data structure does breadth-first search use?',
        options: ['A queue', 'A stack', 'A tree', 'A hash function'],
        answer: 0,
        explain: 'BFS uses a queue so it visits the closest nodes first, level by level.',
      },
      {
        id: 'graph-q3',
        question: 'Which search is the natural choice for the shortest path in an unweighted graph?',
        options: [
          'Breadth-first search',
          'Depth-first search',
          'Selection sort',
          'Binary search',
        ],
        answer: 0,
        explain: 'BFS explores level by level, so the first time it reaches a node is via the fewest edges.',
      },
    ],
  },
]

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}

export function getLessonIndex(id: string): number {
  return lessons.findIndex((lesson) => lesson.id === id)
}

export function lessonsForUnit(unitId: string): Lesson[] {
  return lessons.filter((lesson) => lesson.unitId === unitId)
}
