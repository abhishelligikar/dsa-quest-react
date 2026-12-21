import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { striverProblems } from '../data/striver'
import type { Difficulty, StriverDifficulty } from '../types'
import { createExcelState } from './excelState'

const STORAGE_KEY = 'dsa-quest-progress-v1'
const LEGACY_STRIVER_KEY = 'dsa-quest-striver-solved-v1'

export const XP_PER_LESSON = 50
export const XP_PER_CORRECT = 5
export const XP_PER_CHALLENGE = 40
export const XP_PER_REVIEW = 5
export const XP_PER_LEVEL = 200

export const XP_PER_STRIVER: Record<StriverDifficulty, number> = {
  Basic: 10,
  Core: 20,
  Pro: 30,
}

export const XP_PER_NEETCODE: Record<Difficulty, number> = {
  Easy: 10,
  Medium: 20,
  Hard: 30,
}

export function neetcodeXpFor(difficulty: Difficulty): number {
  return XP_PER_NEETCODE[difficulty]
}

export const XP_MULTIPLIER_STREAK_3 = 1.5
export const XP_MULTIPLIER_FIRST_TRY = 1.5

export const HINT_COST_XP = 2

export function striverXpFor(difficulty: StriverDifficulty): number {
  return XP_PER_STRIVER[difficulty]
}

export interface ReviewCardState {
  box: number
  due: string
}

export interface DailyByteState {
  lastCompleted: string
  bestScore: number
  history: string[]
}

export interface ProgressData {
  xp: number
  completed: string[]
  quizBest: Record<string, number>
  correctQuestions: string[]
  challenges: string[]
  streak: number
  bestStreak: number
  lastActive: string
  striverSolved: number[]
  striverRewarded: number[]
  neetcodeSolved: number[]
  reviews: Record<string, ReviewCardState>
  dailyByte: DailyByteState
  wrongAttempts: Record<string, number>
  hintUsage: Record<string, number>
  firstTrySolves: string[]
  theme: 'light' | 'dark'
  soundEnabled: boolean
  bugHunterSolved: number[]
  explainBackSolved: number[]
  raceBestScore: number
  conceptUnderstanding: Record<number, number>
}

export interface LevelInfo {
  level: number
  title: string
  progress: number
  toNext: number
  totalForLevel: number
}

const LEVEL_TITLES = [
  'Curious Coder',
  'Loop Learner',
  'Array Adventurer',
  'Sorting Sage',
  'Pointer Pilot',
  'Tree Tamer',
  'Graph Guru',
  'DSA Champion',
  'Recursion Ranger',
  'DP Dynamo',
  'Heap Hero',
  'Trie Titan',
  'String Sorcerer',
  'Bit Basher',
  'Math Maven',
  'Algorithm Archmage',
  'Complexity Conqueror',
  'Grandmaster',
  'Legendary Grandmaster',
  'DSA Deity',
]

const REVIEW_INTERVALS = [1, 1, 3, 7, 21, 60]

export function todayKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function dateKeyAfter(days: number, from = new Date()): string {
  const next = new Date(from)
  next.setDate(next.getDate() + days)
  return todayKey(next)
}

function bumpStreak(data: ProgressData): ProgressData {
  const today = todayKey()
  if (data.lastActive === today) return data

  let streak = 1
  if (data.lastActive) {
    const prev = new Date(`${data.lastActive}T00:00:00`)
    const now = new Date(`${today}T00:00:00`)
    const diff = Math.round((now.getTime() - prev.getTime()) / 86_400_000)
    if (diff === 1) streak = data.streak + 1
  }

  return {
    ...data,
    streak,
    bestStreak: Math.max(data.bestStreak, streak),
    lastActive: today,
  }
}

function emptyDailyByte(): DailyByteState {
  return { lastCompleted: '', bestScore: 0, history: [] }
}

function defaults(): ProgressData {
  return {
    xp: 0,
    completed: [],
    quizBest: {},
    correctQuestions: [],
    challenges: [],
    streak: 0,
    bestStreak: 0,
    lastActive: '',
    striverSolved: [],
    striverRewarded: [],
    neetcodeSolved: [],
    reviews: {},
    dailyByte: emptyDailyByte(),
    wrongAttempts: {},
    hintUsage: {},
    firstTrySolves: [],
    theme: 'light',
    soundEnabled: true,
    bugHunterSolved: [],
    explainBackSolved: [],
    raceBestScore: 0,
    conceptUnderstanding: {},
  }
}

function uniqueNumbers(value: unknown): number[] {
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter((item): item is number => typeof item === 'number'))]
}

function normalizeReviews(value: unknown): Record<string, ReviewCardState> {
  if (!value || typeof value !== 'object') return {}
  const reviews: Record<string, ReviewCardState> = {}
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!raw || typeof raw !== 'object') continue
    const entry = raw as Partial<ReviewCardState>
    if (typeof entry.box !== 'number' || typeof entry.due !== 'string') continue
    reviews[key] = { box: Math.max(0, Math.min(5, entry.box)), due: entry.due }
  }
  return reviews
}

function normalizeDailyByte(value: unknown): DailyByteState {
  if (!value || typeof value !== 'object') return emptyDailyByte()
  const entry = value as Partial<DailyByteState>
  return {
    lastCompleted: typeof entry.lastCompleted === 'string' ? entry.lastCompleted : '',
    bestScore: typeof entry.bestScore === 'number' ? entry.bestScore : 0,
    history: Array.isArray(entry.history)
      ? entry.history.filter((item): item is string => typeof item === 'string').slice(-60)
      : [],
  }
}

function normalizeConceptUnderstanding(value: unknown): Record<number, number> {
  if (!value || typeof value !== 'object') return {}
  const result: Record<number, number> = {}
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    const id = Number(key)
    if (Number.isNaN(id)) continue
    const rating = typeof raw === 'number' ? raw : Number(raw)
    if (Number.isFinite(rating) && rating >= 1 && rating <= 5) {
      result[id] = Math.round(rating)
    }
  }
  return result
}

const STRIVER_BY_ID = new Map(striverProblems.map((problem) => [problem.id, problem]))

function migrateLegacyStriver(data: ProgressData): ProgressData {
  if (typeof window === 'undefined') return data
  let legacy: number[] = []
  try {
    const raw = window.localStorage.getItem(LEGACY_STRIVER_KEY)
    if (!raw) return data
    const parsed = JSON.parse(raw)
    legacy = uniqueNumbers(parsed)
  } catch {
    return data
  }

  const solved = new Set(data.striverSolved)
  const rewarded = new Set(data.striverRewarded)
  let xp = data.xp

  for (const id of legacy) {
    const problem = STRIVER_BY_ID.get(id)
    if (!problem) continue
    solved.add(id)
    if (!rewarded.has(id)) {
      rewarded.add(id)
      xp += striverXpFor(problem.difficulty)
    }
  }

  try {
    window.localStorage.removeItem(LEGACY_STRIVER_KEY)
  } catch {
    // Ignore storage failures; the migrated state is still returned.
  }

  return {
    ...data,
    xp,
    striverSolved: [...solved],
    striverRewarded: [...rewarded],
  }
}

function loadProgress(): ProgressData {
  const base = defaults()
  if (typeof window === 'undefined') return base
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return bumpStreak(migrateLegacyStriver(base))
    const parsed = JSON.parse(raw) as Partial<ProgressData>
    const merged: ProgressData = {
      ...base,
      ...parsed,
      striverSolved: uniqueNumbers(parsed.striverSolved),
      striverRewarded: uniqueNumbers(parsed.striverRewarded),
      neetcodeSolved: uniqueNumbers(parsed.neetcodeSolved),
      bugHunterSolved: uniqueNumbers(parsed.bugHunterSolved),
      explainBackSolved: uniqueNumbers(parsed.explainBackSolved),
      conceptUnderstanding: normalizeConceptUnderstanding(parsed.conceptUnderstanding),
      reviews: normalizeReviews(parsed.reviews),
      dailyByte: normalizeDailyByte(parsed.dailyByte),
    }
    return bumpStreak(migrateLegacyStriver(merged))
  } catch {
    return bumpStreak(base)
  }
}

export function levelFor(xp: number): LevelInfo {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1
  const progress = xp % XP_PER_LEVEL
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    progress,
    toNext: XP_PER_LEVEL - progress,
    totalForLevel: XP_PER_LEVEL,
  }
}

interface ProgressContextValue {
  data: ProgressData
  level: LevelInfo
  answerCorrect: (questionId: string) => void
  completeLesson: (lessonId: string) => void
  completeChallenge: (lessonId: string) => void
  recordQuiz: (lessonId: string, percent: number) => void
  toggleStriverSolved: (problemId: number, difficulty: StriverDifficulty) => void
  toggleNeetcodeSolved: (problemId: number, difficulty: Difficulty) => void
  recordReview: (key: string, correct: boolean) => void
  completeDailyByte: (score: number) => void
  resetProgress: () => void
  recordWrongAttempt: (problemId: string) => void
  useHint: (problemId: string) => boolean
  markFirstTrySolve: (problemId: string) => void
  toggleTheme: () => void
  toggleSound: () => void
  streakXpMultiplier: () => number
  solveBugHunter: (problemId: number, xp: number) => void
  solveExplainBack: (problemId: number, xp: number) => void
  updateRaceBest: (score: number) => void
  rateConceptUnderstanding: (problemId: number, rating: number) => void
  downloadExcel: () => void
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ProgressData>(loadProgress)

  // Initialize Excel state and auto-sync on every progress change
  const excel = createExcelState(data)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Progress still works for this session if storage is blocked.
    }
    excel.sync(data)
  }, [data, excel])

  const answerCorrect = useCallback((questionId: string) => {
    setData((prev) => {
      if (prev.correctQuestions.includes(questionId)) return prev
      return {
        ...prev,
        xp: prev.xp + XP_PER_CORRECT,
        correctQuestions: [...prev.correctQuestions, questionId],
      }
    })
  }, [])

  const completeLesson = useCallback((lessonId: string) => {
    setData((prev) => {
      if (prev.completed.includes(lessonId)) return prev
      return bumpStreak({
        ...prev,
        xp: prev.xp + XP_PER_LESSON,
        completed: [...prev.completed, lessonId],
      })
    })
  }, [])

  const completeChallenge = useCallback((lessonId: string) => {
    setData((prev) => {
      if (prev.challenges.includes(lessonId)) return prev
      return bumpStreak({
        ...prev,
        xp: prev.xp + XP_PER_CHALLENGE,
        challenges: [...prev.challenges, lessonId],
      })
    })
  }, [])

  const recordQuiz = useCallback((lessonId: string, percent: number) => {
    setData((prev) => {
      const best = Math.max(prev.quizBest[lessonId] ?? 0, percent)
      if (best === prev.quizBest[lessonId]) return prev
      return { ...prev, quizBest: { ...prev.quizBest, [lessonId]: best } }
    })
  }, [])

  const toggleStriverSolved = useCallback(
    (problemId: number, difficulty: StriverDifficulty) => {
      setData((prev) => {
        if (prev.striverSolved.includes(problemId)) {
          return {
            ...prev,
            striverSolved: prev.striverSolved.filter((id) => id !== problemId),
          }
        }

        const firstReward = !prev.striverRewarded.includes(problemId)
        return bumpStreak({
          ...prev,
          xp: firstReward ? prev.xp + striverXpFor(difficulty) : prev.xp,
          striverSolved: [...prev.striverSolved, problemId],
          striverRewarded: firstReward
            ? [...prev.striverRewarded, problemId]
            : prev.striverRewarded,
        })
      })
    },
    [],
  )

  const toggleNeetcodeSolved = useCallback(
    (problemId: number, difficulty: Difficulty) => {
      setData((prev) => {
        if (prev.neetcodeSolved.includes(problemId)) {
          return {
            ...prev,
            neetcodeSolved: prev.neetcodeSolved.filter((id) => id !== problemId),
          }
        }

        const firstReward = !prev.neetcodeSolved.includes(problemId)
        return bumpStreak({
          ...prev,
          xp: firstReward ? prev.xp + neetcodeXpFor(difficulty) : prev.xp,
          neetcodeSolved: [...prev.neetcodeSolved, problemId],
        })
      })
    },
    [],
  )

  const recordReview = useCallback((key: string, correct: boolean) => {
    setData((prev) => {
      const previous = prev.reviews[key]?.box ?? 0
      const box = correct ? Math.min(previous + 1, REVIEW_INTERVALS.length - 1) : 0
      const due = dateKeyAfter(correct ? REVIEW_INTERVALS[box] : 1)
      return {
        ...prev,
        reviews: { ...prev.reviews, [key]: { box, due } },
      }
    })
  }, [])

  const completeDailyByte = useCallback((score: number) => {
    const today = todayKey()
    setData((prev) => {
      if (prev.dailyByte.lastCompleted === today) return prev
      return bumpStreak({
        ...prev,
        xp: prev.xp + Math.max(0, score) * XP_PER_REVIEW,
        dailyByte: {
          lastCompleted: today,
          bestScore: Math.max(prev.dailyByte.bestScore, score),
          history: [...prev.dailyByte.history.slice(-29), `${today}:${score}`],
        },
      })
    })
  }, [])

  const recordWrongAttempt = useCallback((problemId: string) => {
    setData((prev) => ({
      ...prev,
      wrongAttempts: {
        ...prev.wrongAttempts,
        [problemId]: (prev.wrongAttempts[problemId] ?? 0) + 1,
      },
    }))
  }, [])

  const useHint = useCallback((problemId: string) => {
    setData((prev) => {
      if (prev.xp < HINT_COST_XP) return prev
      return {
        ...prev,
        xp: prev.xp - HINT_COST_XP,
        hintUsage: {
          ...prev.hintUsage,
          [problemId]: (prev.hintUsage[problemId] ?? 0) + 1,
        },
      }
    })
    return true
  }, [])

  const markFirstTrySolve = useCallback((problemId: string) => {
    setData((prev) => {
      if (prev.firstTrySolves.includes(problemId)) return prev
      return {
        ...prev,
        firstTrySolves: [...prev.firstTrySolves, problemId],
      }
    })
  }, [])

  const solveBugHunter = useCallback((problemId: number, xp: number) => {
    setData((prev) => {
      if (prev.bugHunterSolved.includes(problemId)) return prev
      return bumpStreak({
        ...prev,
        xp: prev.xp + xp,
        bugHunterSolved: [...prev.bugHunterSolved, problemId],
      })
    })
  }, [])

  const solveExplainBack = useCallback((problemId: number, xp: number) => {
    setData((prev) => {
      if (prev.explainBackSolved.includes(problemId)) return prev
      return bumpStreak({
        ...prev,
        xp: prev.xp + xp,
        explainBackSolved: [...prev.explainBackSolved, problemId],
      })
    })
  }, [])

  const updateRaceBest = useCallback((score: number) => {
    setData((prev) => {
      if (score <= prev.raceBestScore) return prev
      return { ...prev, raceBestScore: score }
    })
  }, [])

  const rateConceptUnderstanding = useCallback((problemId: number, rating: number) => {
    setData((prev) => ({
      ...prev,
      conceptUnderstanding: {
        ...prev.conceptUnderstanding,
        [problemId]: rating,
      },
    }))
  }, [])

  const downloadExcel = useCallback(() => {
    excel.download()
  }, [excel])

  const toggleTheme = useCallback(() => {
    setData((prev) => {
      const next: 'light' | 'dark' = prev.theme === 'light' ? 'dark' : 'light'
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', next)
      }
      return { ...prev, theme: next }
    })
  }, [])

  const toggleSound = useCallback(() => {
    setData((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
  }, [])

  const streakXpMultiplier = useCallback((): number => {
    return data.streak >= 3 ? XP_MULTIPLIER_STREAK_3 : 1
  }, [data.streak])

  const resetProgress = useCallback(() => {
    setData(bumpStreak(defaults()))
  }, [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      data,
      level: levelFor(data.xp),
      answerCorrect,
      completeLesson,
      completeChallenge,
      recordQuiz,
      toggleStriverSolved,
      toggleNeetcodeSolved,
      recordReview,
      completeDailyByte,
      recordWrongAttempt,
      useHint,
      markFirstTrySolve,
      toggleTheme,
      toggleSound,
      streakXpMultiplier,
      solveBugHunter,
      solveExplainBack,
      updateRaceBest,
      rateConceptUnderstanding,
      downloadExcel,
      resetProgress,
    }),
    [
      data,
      answerCorrect,
      completeLesson,
      completeChallenge,
      recordQuiz,
      toggleStriverSolved,
      toggleNeetcodeSolved,
      recordReview,
      completeDailyByte,
      recordWrongAttempt,
      useHint,
      markFirstTrySolve,
      toggleTheme,
      toggleSound,
      streakXpMultiplier,
      solveBugHunter,
      solveExplainBack,
      updateRaceBest,
      rateConceptUnderstanding,
      downloadExcel,
      resetProgress,
    ],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
