import * as XLSX from 'xlsx'
import { striverModules, striverProblems, moduleProblemCount } from '../data/striver'
import type { ProgressData } from './progress'

const DIFFICULTY_LABELS: Record<string, string> = {
  Basic: 'Basic',
  Core: 'Core',
  Pro: 'Pro',
}

const CONCEPT_LABELS: Record<number, string> = {
  0: 'Not rated',
  1: '1 - Just started',
  2: '2 - Learning',
  3: '3 - Comfortable',
  4: '4 - Confident',
  5: '5 - Mastered',
}

export interface ProgressRow {
  'Module': string
  'Pattern': string
  'Problem #': number
  'Problem Title': string
  'Difficulty': string
  'Status': string
  'Concept Understanding (1-5)': string
  'XP': number
  'Wrong Attempts': number
  'Hints Used': number
  'First Try Solve': string
  'Link': string
}

export function buildProgressRows(progress: ProgressData): ProgressRow[] {
  const solved = new Set(progress.striverSolved)
  const rows: ProgressRow[] = []

  for (const module of striverModules) {
    for (const pattern of module.patterns) {
      for (const problem of pattern.problems) {
        const isSolved = solved.has(problem.id)
        const rating = progress.conceptUnderstanding[problem.id] ?? 0
        const wrong = progress.wrongAttempts[`striver-${problem.id}`] ?? 0
        const hints = progress.hintUsage[`striver-${problem.id}`] ?? 0
        const firstTry = progress.firstTrySolves.includes(`striver-${problem.id}`) ? 'Yes' : 'No'

        rows.push({
          Module: `${module.emoji} ${module.name}`,
          Pattern: pattern.name,
          'Problem #': problem.id,
          'Problem Title': problem.title,
          Difficulty: DIFFICULTY_LABELS[problem.difficulty],
          Status: isSolved ? '✅ Solved' : '⏳ Not solved',
          'Concept Understanding (1-5)': CONCEPT_LABELS[rating],
          XP: isSolved ? 10 : 0,
          'Wrong Attempts': wrong,
          'Hints Used': hints,
          'First Try Solve': firstTry,
          Link: `https://takeuforward.org/practice/dsa/${problem.slug}`,
        })
      }
    }
  }

  return rows
}

export function buildSummarySheet(progress: ProgressData): Array<Record<string, string | number>> {
  const solved = new Set(progress.striverSolved)
  const total = striverProblems.length
  const solvedCount = solved.size
  const level = Math.floor(progress.xp / 200) + 1

  const moduleSummary = striverModules.map((module) => {
    const totalInModule = moduleProblemCount(module)
    const solvedInModule = module.patterns.reduce(
      (sum, p) => sum + p.problems.filter((prob) => solved.has(prob.id)).length,
      0
    )
    const pct = totalInModule === 0 ? 0 : Math.round((solvedInModule / totalInModule) * 100)

    // Average concept rating for solved problems in this module
    const ratings: number[] = []
    for (const pattern of module.patterns) {
      for (const prob of pattern.problems) {
        if (solved.has(prob.id) && progress.conceptUnderstanding[prob.id]) {
          ratings.push(progress.conceptUnderstanding[prob.id])
        }
      }
    }
    const avgRating = ratings.length > 0
      ? Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10
      : 0

    return {
      Module: `${module.emoji} ${module.name}`,
      'Total Problems': totalInModule,
      'Solved': solvedInModule,
      'Progress %': `${pct}%`,
      'Avg Concept Rating': avgRating > 0 ? avgRating : 'Not rated',
    }
  })

  const overall = {
    Module: '📊 OVERALL',
    'Total Problems': total,
    'Solved': solvedCount,
    'Progress %': `${Math.round((solvedCount / total) * 100)}%`,
    'Avg Concept Rating':
      solvedCount > 0
        ? Math.round(
            (Object.values(progress.conceptUnderstanding).reduce((a, b) => a + b, 0) /
              solvedCount) *
              10
          ) / 10
        : 'Not rated',
  }

  const stats = [
    { Metric: 'Total XP', Value: progress.xp },
    { Metric: 'Level', Value: level },
    { Metric: 'Current Streak', Value: `${progress.streak} days` },
    { Metric: 'Best Streak', Value: `${progress.bestStreak} days` },
    { Metric: 'Lessons Completed', Value: progress.completed.length },
    { Metric: 'Code Challenges', Value: progress.challenges.length },
    { Metric: 'Bug Hunter Fixed', Value: progress.bugHunterSolved.length },
    { Metric: 'Explain Back Completed', Value: progress.explainBackSolved.length },
    { Metric: 'Theme', Value: progress.theme },
    { Metric: 'Sound Enabled', Value: progress.soundEnabled ? 'Yes' : 'No' },
    { Metric: 'Export Date', Value: new Date().toLocaleDateString() },
  ]

  return [overall, ...moduleSummary, ...stats]
}

export function exportProgressToExcel(progress: ProgressData): void {
  const wb = XLSX.utils.book_new()

  // Sheet 1: Summary
  const summaryData = buildSummarySheet(progress)
  const summaryWs = XLSX.utils.json_to_sheet(summaryData)
  XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary')

  // Sheet 2: Module & Problem Wise Progress
  const rows = buildProgressRows(progress)
  const progressWs = XLSX.utils.json_to_sheet(rows)
  XLSX.utils.book_append_sheet(wb, progressWs, 'Progress Tracker')

  // Sheet 3: Learning Content
  const learningContent = buildLearningContent()
  const contentWs = XLSX.utils.json_to_sheet(learningContent)
  XLSX.utils.book_append_sheet(wb, contentWs, 'Learning Content')

  // Auto-size columns
  const sheetNames = Object.keys(wb.Sheets)
  for (const sheetName of sheetNames) {
    const ws = wb.Sheets[sheetName]
    const range = XLSX.utils.decode_range(ws['!ref'] || 'A1')
    for (let col = range.s.c; col <= range.e.c; col++) {
      let maxLen = 0
      for (let row = range.s.r; row <= range.e.r; row++) {
        const cell = ws[XLSX.utils.encode_cell({ r: row, c: col })]
        if (cell && cell.v) {
          const len = String(cell.v).length
          if (len > maxLen) maxLen = len
        }
      }
      ws['!cols'] = ws['!cols'] || []
      ws['!cols'][col] = { wch: Math.min(maxLen + 2, 60) }
    }
  }

  XLSX.writeFile(wb, 'DSA-Quest-Progress-Tracker.xlsx')
}

function buildLearningContent(): Array<Record<string, string>> {
  const content: Array<Record<string, string>> = []

  content.push({
    Section: '📚 LEARNING CONTENT - DSA QUEST',
    Topic: '',
    Description: '',
    Status: '',
    'Key Takeaway': '',
  })
  content.push({
    Section: '',
    Topic: '',
    Description: '',
    Status: '',
    'Key Takeaway': '',
  })

  for (const module of striverModules) {
    content.push({
      Section: `${module.emoji} ${module.name}`,
      Topic: 'Module Overview',
      Description: module.blurb,
      Status: 'Reference',
      'Key Takeaway': 'Master this pattern before moving to the next module',
    })

    for (const pattern of module.patterns) {
      content.push({
        Section: '',
        Topic: pattern.name,
        Description: `Pattern: ${pattern.name}`,
        Status: 'Pattern',
        'Key Takeaway': 'Learn the core technique for this pattern',
      })

      for (const problem of pattern.problems) {
        content.push({
          Section: '',
          Topic: `#${problem.id} ${problem.title}`,
          Description: problem.summary,
          Status: problem.difficulty,
          'Key Takeaway': problem.takeaway,
        })
      }
    }
  }

  content.push({
    Section: '🎮 GAME MODES',
    Topic: 'Bug Hunter',
    Description: 'Find and fix deliberately buggy code. 8 problems across Basic, Core, and Pro levels.',
    Status: 'Game Mode',
    'Key Takeaway': 'Train debugging skills by spotting logical errors',
  })
  content.push({
    Section: '',
    Topic: 'Race Mode',
    Description: 'Timed challenge - solve as many problems as possible in 1, 3, or 5 minutes.',
    Status: 'Game Mode',
    'Key Takeaway': 'Build speed and confidence under time pressure',
  })
  content.push({
    Section: '',
    Topic: 'Explain Back',
    Description: 'After solving, pick the explanation that matches the approach. Tests conceptual understanding.',
    Status: 'Game Mode',
    'Key Takeaway': 'Verify you truly understand the solution, not just memorized it',
  })

  return content
}
