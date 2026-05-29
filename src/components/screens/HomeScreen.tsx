import type { Level, StatsData } from '../../types'
import { LEVEL_INFO } from '../../constants'

interface HomeScreenProps {
  stats: StatsData
  onSelectLevel: (level: Level) => void
  onResetStats: () => void
}

export function HomeScreen({ stats, onSelectLevel, onResetStats }: HomeScreenProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="px-4 pt-8 pb-4 text-center">
        <h1 className="text-2xl font-bold text-white">PLO Pot Trainer</h1>
        <p className="text-sm text-slate-400 mt-1">ポットリミットオマハのポット計算練習</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="flex flex-col gap-3">
          {LEVEL_INFO.map(info => {
            const s = stats[info.level]
            const accuracy = s.totalAttempts > 0
              ? Math.round((s.totalCorrect / s.totalAttempts) * 100)
              : null

            return (
              <button
                key={info.level}
                onClick={() => onSelectLevel(info.level)}
                className="w-full bg-poker-card border border-poker-border rounded-xl p-4 text-left active:bg-poker-highlight transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-poker-highlight flex items-center justify-center text-gold font-bold text-lg">
                      {info.level}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{info.name}</p>
                      <p className="text-sm text-slate-400">{info.description}</p>
                    </div>
                  </div>
                  {accuracy !== null && (
                    <div className="text-right">
                      <p className={`text-lg font-bold ${accuracy >= 80 ? 'text-correct' : accuracy >= 50 ? 'text-gold' : 'text-incorrect'}`}>
                        {accuracy}%
                      </p>
                      <p className="text-xs text-slate-500">{s.totalAttempts}問</p>
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={onResetStats}
            className="text-sm text-slate-500 active:text-slate-300"
          >
            統計をリセット
          </button>
        </div>
      </div>
    </div>
  )
}
