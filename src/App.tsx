import { useState, useCallback } from 'react'
import type { Level, QuestionResult } from './types'
import { useStats } from './hooks/useStats'
import { HomeScreen } from './components/screens/HomeScreen'
import { TrainingScreen } from './components/screens/TrainingScreen'
import { ResultScreen } from './components/screens/ResultScreen'

type Screen =
  | { type: 'home' }
  | { type: 'training'; level: Level; key: number }
  | { type: 'result'; level: Level; results: QuestionResult[] }

export default function App() {
  const [screen, setScreen] = useState<Screen>({ type: 'home' })
  const { stats, recordSession, resetStats } = useStats()

  const handleSelectLevel = useCallback((level: Level) => {
    setScreen({ type: 'training', level, key: Date.now() })
  }, [])

  const handleFinish = useCallback((level: Level, results: QuestionResult[]) => {
    recordSession(level, results)
    setScreen({ type: 'result', level, results })
  }, [recordSession])

  const handleHome = useCallback(() => {
    setScreen({ type: 'home' })
  }, [])

  return (
    <div className="h-full max-w-md mx-auto">
      {screen.type === 'home' && (
        <HomeScreen
          stats={stats}
          onSelectLevel={handleSelectLevel}
          onResetStats={resetStats}
        />
      )}
      {screen.type === 'training' && (
        <TrainingScreen
          key={screen.key}
          level={screen.level}
          onBack={handleHome}
          onFinish={(results) => handleFinish(screen.level, results)}
        />
      )}
      {screen.type === 'result' && (
        <ResultScreen
          level={screen.level}
          results={screen.results}
          onHome={handleHome}
          onRetry={() => handleSelectLevel(screen.level)}
        />
      )}
    </div>
  )
}
