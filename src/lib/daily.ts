import { lessons } from '../data/lessons'
import { striverModules } from '../data/striver'
import type { StriverProblem } from '../types'
import { todayKey } from './progress'
import type { ProgressData } from './progress'

export type DailyKind = 'pattern' | 'complexity' | 'quiz'

export interface DailyQuestion {
  key: string
  kind: DailyKind
  prompt: string
  detail: string
  options: string[]
  answer: number
  explain: string
  link: string
  linkLabel: string
  external: boolean
}

interface Descriptor {
  key: string
  kind: DailyKind
  problem?: StriverProblem
  patternName?: string
  moduleName?: string
  lessonId?: string
  lessonTitle?: string
  quiz?: {
    id: string
    question: string
    options: string[]
    answer: number
    explain: string
  }
}

const PATTERN_NAMES = new Set<string>()
const TIME_VALUES = new Set<string>()
const DESCRIPTORS: Descriptor[] = []
const DESCRIPTOR_BY_KEY = new Map<string, Descriptor>()

for (const module of striverModules) {
  for (const pattern of module.patterns) {
    PATTERN_NAMES.add(pattern.name)
    for (const problem of pattern.problems) {
      TIME_VALUES.add(problem.time)
      const base = {
        problem,
        patternName: pattern.name,
        moduleName: module.name,
      }
      const patternDescriptor: Descriptor = {
        ...base,
        key: `pattern:${problem.id}`,
        kind: 'pattern',
      }
      const complexityDescriptor: Descriptor = {
        ...base,
        key: `complexity:${problem.id}`,
        kind: 'complexity',
      }
      DESCRIPTORS.push(patternDescriptor, complexityDescriptor)
      DESCRIPTOR_BY_KEY.set(patternDescriptor.key, patternDescriptor)
      DESCRIPTOR_BY_KEY.set(complexityDescriptor.key, complexityDescriptor)
    }
  }
}

for (const lesson of lessons) {
  for (const question of lesson.quiz) {
    const descriptor: Descriptor = {
      key: `quiz:${question.id}`,
      kind: 'quiz',
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      quiz: question,
    }
    DESCRIPTORS.push(descriptor)
    DESCRIPTOR_BY_KEY.set(descriptor.key, descriptor)
  }
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function optionsFor(correct: string, decoys: Iterable<string>): { options: string[]; answer: number } {
  const wrong = shuffle([...decoys].filter((value) => value !== correct)).slice(0, 3)
  const options = shuffle([correct, ...wrong])
  return { options, answer: options.indexOf(correct) }
}

function buildQuestion(descriptor: Descriptor): DailyQuestion {
  if (descriptor.kind === 'quiz' && descriptor.quiz) {
    const quiz = descriptor.quiz
    return {
      key: descriptor.key,
      kind: 'quiz',
      prompt: quiz.question,
      detail: `Quick quiz · ${descriptor.lessonTitle ?? 'Lesson'}`,
      options: quiz.options,
      answer: quiz.answer,
      explain: quiz.explain,
      link: `/lesson/${descriptor.lessonId}`,
      linkLabel: 'Open the lesson',
      external: false,
    }
  }

  const problem = descriptor.problem
  if (!problem) {
    throw new Error(`Missing problem for daily review card ${descriptor.key}`)
  }

  if (descriptor.kind === 'pattern') {
    const correct = descriptor.patternName ?? ''
    return {
      key: descriptor.key,
      kind: 'pattern',
      prompt: 'Which pattern would you reach for?',
      detail: problem.summary,
      ...optionsFor(correct, PATTERN_NAMES),
      explain: `This is “${problem.title}” from ${descriptor.moduleName}. ${problem.takeaway}`,
      link: `https://takeuforward.org/practice/dsa/${problem.slug}`,
      linkLabel: 'Open the problem ↗',
      external: true,
    }
  }

  return {
    key: descriptor.key,
    kind: 'complexity',
    prompt: 'What is the time complexity?',
    detail: `${problem.title} — ${problem.summary}`,
    ...optionsFor(problem.time, TIME_VALUES),
    explain: `${problem.title} runs in ${problem.time} time and ${problem.space} space. ${problem.takeaway}`,
    link: `https://takeuforward.org/practice/dsa/${problem.slug}`,
    linkLabel: 'Open the problem ↗',
    external: true,
  }
}

export function countDueReviews(progress: ProgressData): number {
  const today = todayKey()
  let due = 0
  for (const [key, state] of Object.entries(progress.reviews)) {
    if (!DESCRIPTOR_BY_KEY.has(key)) continue
    if (state.due <= today) due++
  }
  return due
}

/**
 * Builds today's five-card review session. Cards that are due with the
 * spaced-repetition scheduler come first, then fresh cards fill the gaps.
 * The mix is always 2 pattern checks, 2 complexity checks and 1 quiz.
 */
export function buildDailyQuestions(progress: ProgressData, total = 5): DailyQuestion[] {
  const today = todayKey()
  const due = DESCRIPTORS.filter((descriptor) => {
    const state = progress.reviews[descriptor.key]
    return !!state && state.due <= today
  }).sort((a, b) => {
    const left = progress.reviews[a.key]
    const right = progress.reviews[b.key]
    return (left?.due ?? '').localeCompare(right?.due ?? '') || (left?.box ?? 0) - (right?.box ?? 0)
  })
  const fresh = shuffle(
    DESCRIPTORS.filter((descriptor) => !progress.reviews[descriptor.key]),
  )

  const used = new Set<string>()
  const chosen: Descriptor[] = []
  const quotas: Record<DailyKind, number> = { pattern: 2, complexity: 2, quiz: 1 }

  const take = (list: Descriptor[], wanted: number) => {
    let remaining = wanted
    for (const descriptor of list) {
      if (remaining <= 0 || chosen.length >= total) return
      if (used.has(descriptor.key)) continue
      used.add(descriptor.key)
      chosen.push(descriptor)
      remaining--
    }
  }

  for (const kind of ['pattern', 'complexity', 'quiz'] as DailyKind[]) {
    take(
      due.filter((descriptor) => descriptor.kind === kind),
      quotas[kind],
    )
  }

  if (chosen.length < total) {
    take(due, total - chosen.length)
  }

  if (chosen.length < total) {
    for (const kind of ['pattern', 'complexity', 'quiz'] as DailyKind[]) {
      take(
        fresh.filter((descriptor) => descriptor.kind === kind),
        quotas[kind],
      )
    }
  }

  if (chosen.length < total) {
    take(fresh, total - chosen.length)
  }

  return shuffle(chosen).map(buildQuestion)
}
