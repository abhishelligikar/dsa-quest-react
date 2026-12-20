import { lessons } from '../data/lessons'
import { striverCount, striverModules } from '../data/striver'
import type { Badge } from '../types'
import type { ProgressData } from './progress'

export function getBadges(progress: ProgressData): Badge[] {
  const done = new Set(progress.completed)
  const striverDone = new Set(progress.striverSolved)
  const sorting = lessons.filter((lesson) => lesson.unitId === 'sorting')
  const strongQuizzes = Object.values(progress.quizBest).filter(
    (score) => score >= 80,
  ).length
  const completedStriverModule = striverModules.some((module) =>
    module.patterns.every((pattern) =>
      pattern.problems.every((problem) => striverDone.has(problem.id)),
    ),
  )

  return [
    {
      id: 'first-step',
      emoji: '🐣',
      title: 'First Steps',
      description: 'Finish your first lesson',
      earned: done.size >= 1,
    },
    {
      id: 'streak-3',
      emoji: '🔥',
      title: 'On Fire',
      description: 'Visit 3 days in a row',
      earned: progress.bestStreak >= 3,
    },
    {
      id: 'level-3',
      emoji: '⚡',
      title: 'On a Roll',
      description: 'Reach level 3',
      earned: progress.xp >= 400,
    },
    {
      id: 'sorting-star',
      emoji: '🎉',
      title: 'Sorting Star',
      description: 'Complete all three sorting lessons',
      earned: sorting.every((lesson) => done.has(lesson.id)),
    },
    {
      id: 'stack-club',
      emoji: '🥞',
      title: 'Club Member',
      description: 'Complete stacks and queues',
      earned: done.has('stacks') && done.has('queues'),
    },
    {
      id: 'quiz-whiz',
      emoji: '🧠',
      title: 'Quiz Whiz',
      description: 'Score 80%+ on three quizzes',
      earned: strongQuizzes >= 3,
    },
    {
      id: 'tree-explorer',
      emoji: '🌳',
      title: 'Tree Explorer',
      description: 'Complete the binary trees lesson',
      earned: done.has('binary-trees'),
    },
    {
      id: 'code-cadet',
      emoji: '💻',
      title: 'Code Cadet',
      description: 'Pass your first code challenge',
      earned: progress.challenges.length >= 1,
    },
    {
      id: 'ship-it',
      emoji: '🚀',
      title: 'Ship It',
      description: 'Pass five code challenges',
      earned: progress.challenges.length >= 5,
    },
    {
      id: 'champion',
      emoji: '🏆',
      title: 'DSA Champion',
      description: 'Complete every lesson in the quest',
      earned: done.size >= lessons.length,
    },
    {
      id: 'striver-first',
      emoji: '🧭',
      title: 'Pattern Seeker',
      description: 'Solve your first Striver problem',
      earned: striverDone.size >= 1,
    },
    {
      id: 'striver-module',
      emoji: '📦',
      title: 'Module Master',
      description: 'Finish every problem in one Striver module',
      earned: completedStriverModule,
    },
    {
      id: 'striver-half',
      emoji: '🚀',
      title: 'Halfway Hero',
      description: `Solve ${Math.ceil(striverCount / 2)} Striver problems`,
      earned: striverDone.size >= Math.ceil(striverCount / 2),
    },
    {
      id: 'striver-all',
      emoji: '👑',
      title: 'Sheet Slayer',
      description: `Solve all ${striverCount} Striver problems`,
      earned: striverDone.size >= striverCount,
    },
    // ── Tiered streak badges ───────────────────────────────────────────
    {
      id: 'streak-7',
      emoji: '🔥',
      title: 'Inferno',
      description: 'Visit 7 days in a row',
      earned: progress.bestStreak >= 7,
    },
    {
      id: 'streak-14',
      emoji: '🌋',
      title: 'Volcano',
      description: 'Visit 14 days in a row',
      earned: progress.bestStreak >= 14,
    },
    {
      id: 'streak-30',
      emoji: '🏔️',
      title: 'Eternal Flame',
      description: 'Visit 30 days in a row',
      earned: progress.bestStreak >= 30,
    },
    // ── Tiered Striver count badges ────────────────────────────────────
    {
      id: 'striver-10',
      emoji: '🎯',
      title: 'Pattern Novice',
      description: 'Solve 10 Striver problems',
      earned: striverDone.size >= 10,
    },
    {
      id: 'striver-50',
      emoji: '🎪',
      title: 'Pattern Adept',
      description: 'Solve 50 Striver problems',
      earned: striverDone.size >= 50,
    },
    {
      id: 'striver-100',
      emoji: '🎭',
      title: 'Pattern Master',
      description: 'Solve 100 Striver problems',
      earned: striverDone.size >= 100,
    },
    // ── Tiered challenge badges ────────────────────────────────────────
    {
      id: 'code-ninja',
      emoji: '🥷',
      title: 'Code Ninja',
      description: 'Pass ten code challenges',
      earned: progress.challenges.length >= 10,
    },
    {
      id: 'code-legend',
      emoji: '🦸',
      title: 'Code Legend',
      description: 'Pass twenty code challenges',
      earned: progress.challenges.length >= 20,
    },
    // ── Tiered level badges ────────────────────────────────────────────
    {
      id: 'level-10',
      emoji: '🌟',
      title: 'Rising Star',
      description: 'Reach level 10',
      earned: progress.xp >= 2000,
    },
    {
      id: 'level-20',
      emoji: '🌌',
      title: 'DSA Deity',
      description: 'Reach level 20',
      earned: progress.xp >= 4000,
    },
  ]
}
