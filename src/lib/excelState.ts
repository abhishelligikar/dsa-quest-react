import * as XLSX from 'xlsx'
import { striverModules, striverProblems } from '../data/striver'
import type { ProgressData } from './progress'

const EXCEL_STORAGE_KEY = 'dsa-quest-excel-v1'

export interface ExcelProblemRow {
  'Module': string
  'Pattern': string
  'Problem #': number
  'Problem Title': string
  'Difficulty': string
  'Solved': string
  'Understanding (1-5)': number
  'Needed Refresh': string
  'First Solved': string
  'Last Activity': string
  'Wrong Attempts': number
  'Hints Used': number
  'First Try Solve': string
  'XP Earned': number
  'Link': string
}

const DIFFICULTY_LABELS: Record<string, string> = {
  Basic: 'Basic',
  Core: 'Core',
  Pro: 'Pro',
}

/**
 * ExcelState manages a live Excel-like workbook stored in localStorage.
 * It auto-syncs with ProgressData on every change and can be downloaded
 * as an .xlsx file on demand.
 */
export class ExcelState {
  private progress: ProgressData

  constructor(progress: ProgressData) {
    this.progress = progress
    this.loadFromStorage()
  }

  /** Sync the stored progress with the latest ProgressData. Call this whenever progress changes. */
  sync(progress: ProgressData): void {
    this.progress = progress
    this.saveToStorage()
  }

  /** Build all rows for the Excel grid. */
  buildRows(): ExcelProblemRow[] {
    const solved = new Set(this.progress.striverSolved)
    const rows: ExcelProblemRow[] = []

    for (const module of striverModules) {
      for (const pattern of module.patterns) {
        for (const problem of pattern.problems) {
          const isSolved = solved.has(problem.id)
          const rating = this.progress.conceptUnderstanding[problem.id] ?? 0
          const wrong = this.progress.wrongAttempts[`striver-${problem.id}`] ?? 0
          const hints = this.progress.hintUsage[`striver-${problem.id}`] ?? 0
          const firstTry = this.progress.firstTrySolves.includes(`striver-${problem.id}`)
          const neededRefresh = rating > 0 && rating <= 2 ? 'Yes' : 'No'

          rows.push({
            Module: `${module.emoji} ${module.name}`,
            Pattern: pattern.name,
            'Problem #': problem.id,
            'Problem Title': problem.title,
            Difficulty: DIFFICULTY_LABELS[problem.difficulty],
            Solved: isSolved ? 'Yes' : 'No',
            'Understanding (1-5)': rating,
            'Needed Refresh': neededRefresh,
            'First Solved': isSolved ? this.progress.dailyByte.lastCompleted : '',
            'Last Activity': isSolved ? this.progress.dailyByte.lastCompleted : '',
            'Wrong Attempts': wrong,
            'Hints Used': hints,
            'First Try Solve': firstTry ? 'Yes' : 'No',
            'XP Earned': isSolved ? 10 : 0,
            Link: `https://takeuforward.org/practice/dsa/${problem.slug}`,
          })
        }
      }
    }

    return rows
  }

  /** Download the current state as an .xlsx file. */
  download(filename = 'DSA-Quest-Progress.xlsx'): void {
    const wb = XLSX.utils.book_new()

    // Sheet 1: Problem grid
    const rows = this.buildRows()
    const ws = XLSX.utils.json_to_sheet(rows)
    XLSX.utils.book_append_sheet(wb, ws, 'Progress Tracker')

    // Sheet 2: Summary
    const solvedCount = this.progress.striverSolved.length
    const total = striverProblems.length
    const level = Math.floor(this.progress.xp / 200) + 1

    const summary = [
      { Metric: 'Total Problems', Value: total },
      { Metric: 'Solved', Value: solvedCount },
      { Metric: 'Progress %', Value: Math.round((solvedCount / total) * 100) },
      { Metric: 'Total XP', Value: this.progress.xp },
      { Metric: 'Level', Value: level },
      { Metric: 'Current Streak', Value: `${this.progress.streak} days` },
      { Metric: 'Best Streak', Value: `${this.progress.bestStreak} days` },
      { Metric: 'Lessons Completed', Value: this.progress.completed.length },
      { Metric: 'Code Challenges', Value: this.progress.challenges.length },
      { Metric: 'Bug Hunter Fixed', Value: this.progress.bugHunterSolved.length },
      { Metric: 'Explain Back Completed', Value: this.progress.explainBackSolved.length },
      { Metric: 'Problems Rated', Value: Object.keys(this.progress.conceptUnderstanding).length },
      { Metric: 'Theme', Value: this.progress.theme },
      { Metric: 'Sound Enabled', Value: this.progress.soundEnabled ? 'Yes' : 'No' },
      { Metric: 'Last Updated', Value: new Date().toLocaleString() },
    ]
    const summaryWs = XLSX.utils.json_to_sheet(summary)
    XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary')

    // Auto-size columns
    for (const sheetName of Object.keys(wb.Sheets)) {
      const sheet = wb.Sheets[sheetName]
      const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1')
      for (let col = range.s.c; col <= range.e.c; col++) {
        let maxLen = 0
        for (let row = range.s.r; row <= range.e.r; row++) {
          const cell = sheet[XLSX.utils.encode_cell({ r: row, c: col })]
          if (cell && cell.v) {
            const len = String(cell.v).length
            if (len > maxLen) maxLen = len
          }
        }
        sheet['!cols'] = sheet['!cols'] || []
        sheet['!cols'][col] = { wch: Math.min(maxLen + 2, 60) }
      }
    }

    XLSX.writeFile(wb, filename)
  }

  private saveToStorage(): void {
    try {
      const data = {
        striverSolved: this.progress.striverSolved,
        conceptUnderstanding: this.progress.conceptUnderstanding,
        wrongAttempts: this.progress.wrongAttempts,
        hintUsage: this.progress.hintUsage,
        firstTrySolves: this.progress.firstTrySolves,
        xp: this.progress.xp,
        streak: this.progress.streak,
        bestStreak: this.progress.bestStreak,
        completed: this.progress.completed,
        challenges: this.progress.challenges,
        bugHunterSolved: this.progress.bugHunterSolved,
        explainBackSolved: this.progress.explainBackSolved,
        lastUpdated: new Date().toISOString(),
      }
      window.localStorage.setItem(EXCEL_STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Ignore storage failures
    }
  }

  private loadFromStorage(): void {
    try {
      const raw = window.localStorage.getItem(EXCEL_STORAGE_KEY)
      if (!raw) return
      try {
        JSON.parse(raw)
      } catch {
        // Ignore parse failures
      }
    } catch {
      // Ignore
    }
  }
}

/** Create a singleton ExcelState instance. */
let excelInstance: ExcelState | null = null

export function createExcelState(progress: ProgressData): ExcelState {
  if (!excelInstance) {
    excelInstance = new ExcelState(progress)
  } else {
    excelInstance.sync(progress)
  }
  return excelInstance
}

export function getExcelState(): ExcelState | null {
  return excelInstance
}
