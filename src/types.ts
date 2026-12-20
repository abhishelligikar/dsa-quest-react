export type UnitColor = 'grape' | 'sun' | 'mint' | 'coral' | 'sky'

export type LabSpec =
  | { kind: 'sorting'; algorithm: 'bubble' | 'selection' | 'insertion' }
  | { kind: 'bigo' }
  | { kind: 'array' }
  | { kind: 'stackqueue'; mode: 'stack' | 'queue' }
  | { kind: 'linkedlist' }
  | { kind: 'search' }
  | { kind: 'tree' }
  | { kind: 'recursion' }
  | { kind: 'hashtable' }
  | { kind: 'graph' }

export interface Callout {
  icon: string
  title: string
  text: string
  tone?: 'grape' | 'sun' | 'mint' | 'coral' | 'sky'
}

export interface LessonSection {
  heading: string
  body: string[]
  callout?: Callout
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  answer: number
  explain: string
}

export interface Lesson {
  id: string
  unitId: string
  title: string
  emoji: string
  minutes: number
  summary: string
  lab?: LabSpec
  labIntro?: string
  sections: LessonSection[]
  keyPoints: string[]
  quiz: QuizQuestion[]
}

export interface Unit {
  id: string
  title: string
  emoji: string
  blurb: string
  color: UnitColor
}

export interface CodeTest {
  label: string
  args: unknown[]
  expected: unknown
}

export interface CodeChallenge {
  functionName: string
  prompt: string
  starter: string
  hint: string
  tests: CodeTest[]
}

export interface Badge {
  id: string
  emoji: string
  title: string
  description: string
  earned: boolean
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export interface LeetCodeExample {
  input: string
  output: string
}

export interface LeetCodeProblem {
  id: number
  title: string
  slug: string
  difficulty: Difficulty
  tags: string[]
  summary: string
  examples: LeetCodeExample[]
  approach: string
  code: string
  time: string
  space: string
  takeaway: string
}

export type StriverDifficulty = 'Basic' | 'Core' | 'Pro'

export type StriverLanguage = 'javascript' | 'typescript' | 'csharp' | 'python'

export interface StriverLanguageSolution {
  language: StriverLanguage
  label: string
  code: string
  /**
   * Only `javascript` solutions are runnable in the browser sandbox.
   * TypeScript, C# and Python are shown as copyable reference solutions.
   */
  runnable: boolean
}

export interface StriverAnimationStep {
  array: number[]
  low?: number | null
  mid?: number | null
  high?: number | null
  active?: number[]
  message: string
}

export interface StriverAnimation {
  title: string
  steps: StriverAnimationStep[]
}

export interface StriverTest {
  label: string
  /**
   * JavaScript statements appended after the solution. Must end with a
   * `return` that produces the value compared against `expected`.
   */
  run: string
  expected: unknown
}

export interface StriverProblem {
  id: number
  title: string
  slug: string
  difficulty: StriverDifficulty
  summary: string
  examples: LeetCodeExample[]
  approach: string
  /**
   * JavaScript solution (runnable in the browser sandbox, tests run against it).
   */
  code: string
  /**
   * Additional language solutions (TypeScript, C#, Python) shown as
   * copyable reference code. Not runnable in-browser.
   */
  solutions?: StriverLanguageSolution[]
  time: string
  space: string
  takeaway: string
  /**
   * Detailed, beginner-friendly explanation of the problem and approach.
   */
  explanation?: string
  /**
   * Optional step-by-step animation frames for visual learners.
   */
  animation?: StriverAnimation
  /**
   * Optional tiered hints (gentle nudge → algorithm → pseudocode).
   * If omitted, generic hints are derived from the approach.
   */
  hints?: string[]
  tests?: StriverTest[]
  /**
   * Optional "watch out" pitfall callout — common mistakes beginners make
   * on this specific problem.
   */
  pitfall?: string
  /**
   * The pattern ID this problem belongs to (for pattern mapping).
   */
  patternId?: string
}

export interface StriverPattern {
  name: string
  problems: StriverProblem[]
  /**
   * Beginner-friendly explanation of what this pattern is and when to use it.
   */
  description?: string
  /**
   * Key concepts covered by this pattern (e.g., "Two pointers", "Sliding window").
   */
  keyConcepts?: string[]
  /**
   * Mini quiz questions (3-5) to check understanding after reading the pattern.
   */
  quiz?: QuizQuestion[]
}

export interface StriverModule {
  id: string
  name: string
  emoji: string
  blurb: string
  patterns: StriverPattern[]
}
