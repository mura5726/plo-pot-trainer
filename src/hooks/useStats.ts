import { useState, useCallback } from 'react'
import type { Level, LevelStats, StatsData, QuestionResult } from '../types'
import { STATS_STORAGE_KEY, ALL_LEVELS } from '../constants'

function createEmptyStats(): LevelStats {
  return { totalAttempts: 0, totalCorrect: 0, averageTimeMs: 0, bestStreak: 0 }
}

function loadStats(): StatsData {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return Object.fromEntries(ALL_LEVELS.map(l => [l, createEmptyStats()])) as StatsData
}

function saveStats(data: StatsData) {
  localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(data))
}

export function useStats() {
  const [stats, setStats] = useState<StatsData>(loadStats)

  const recordSession = useCallback((level: Level, results: QuestionResult[]) => {
    setStats(prev => {
      const current = prev[level]
      const correct = results.filter(r => r.correct).length
      const totalTime = results.reduce((sum, r) => sum + r.timeMs, 0)
      const newTotal = current.totalAttempts + results.length
      const newCorrect = current.totalCorrect + correct
      const newAvgTime = newTotal > 0
        ? ((current.averageTimeMs * current.totalAttempts) + totalTime) / newTotal
        : 0

      // Calculate best streak in this session
      let streak = 0
      let maxStreak = 0
      for (const r of results) {
        if (r.correct) {
          streak++
          maxStreak = Math.max(maxStreak, streak)
        } else {
          streak = 0
        }
      }

      const updated: StatsData = {
        ...prev,
        [level]: {
          totalAttempts: newTotal,
          totalCorrect: newCorrect,
          averageTimeMs: Math.round(newAvgTime),
          bestStreak: Math.max(current.bestStreak, maxStreak),
        },
      }
      saveStats(updated)
      return updated
    })
  }, [])

  const resetStats = useCallback(() => {
    const empty = Object.fromEntries(ALL_LEVELS.map(l => [l, createEmptyStats()])) as StatsData
    saveStats(empty)
    setStats(empty)
  }, [])

  return { stats, recordSession, resetStats }
}
