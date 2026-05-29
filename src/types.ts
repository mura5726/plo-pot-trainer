export type Level = 1 | 2 | 3 | 4 | 5

export interface BlindLevel {
  sb: number
  bb: number
}

export interface Scenario {
  level: Level
  blinds: BlindLevel
  question: string
  answer: number
  hint: string
  details: string[]
}

export interface QuestionResult {
  scenario: Scenario
  userAnswer: number
  correct: boolean
  timeMs: number
}

export interface SessionState {
  level: Level
  questions: Scenario[]
  currentIndex: number
  results: QuestionResult[]
  phase: 'answering' | 'feedback' | 'finished'
  inputValue: string
  startTime: number
}

export type SessionAction =
  | { type: 'SUBMIT_ANSWER'; answer: number; timeMs: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'UPDATE_INPUT'; value: string }

export interface LevelStats {
  totalAttempts: number
  totalCorrect: number
  averageTimeMs: number
  bestStreak: number
}

export type StatsData = Record<Level, LevelStats>

export interface LevelInfo {
  level: Level
  name: string
  description: string
}
