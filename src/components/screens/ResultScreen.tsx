import type { Level, QuestionResult } from '../../types'
import { LEVEL_INFO } from '../../constants'
import { formatChips } from '../../lib/formatters'
import { Header } from '../shared/Header'

interface ResultScreenProps {
  level: Level
  results: QuestionResult[]
  onHome: () => void
  onRetry: () => void
}

export function ResultScreen({ level, results, onHome, onRetry }: ResultScreenProps) {
  const levelInfo = LEVEL_INFO.find(l => l.level === level)!
  const correct = results.filter(r => r.correct).length
  const total = results.length
  const accuracy = Math.round((correct / total) * 100)
  const avgTime = Math.round(results.reduce((s, r) => s + r.timeMs, 0) / total / 1000 * 10) / 10

  return (
    <div className="h-full flex flex-col">
      <Header title="結果" />

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="text-center mb-6">
          <p className="text-sm text-slate-400">Lv.{level} {levelInfo.name}</p>
          <p className={`text-6xl font-bold mt-2 ${accuracy >= 80 ? 'text-correct' : accuracy >= 50 ? 'text-gold' : 'text-incorrect'}`}>
            {accuracy}%
          </p>
          <p className="text-slate-400 mt-1">{correct} / {total} 正解</p>
          <p className="text-sm text-slate-500">平均回答時間: {avgTime}秒</p>
        </div>

        <div className="flex flex-col gap-2 mb-6">
          {results.map((r, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-3 rounded-lg border ${
                r.correct
                  ? 'bg-correct/10 border-correct/30'
                  : 'bg-incorrect/10 border-incorrect/30'
              }`}
            >
              <span className="text-lg">{r.correct ? '⭕' : '❌'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-300 truncate">
                  正解: {formatChips(r.scenario.answer)}
                  {!r.correct && <span className="text-slate-500"> (回答: {formatChips(r.userAnswer)})</span>}
                </p>
              </div>
              <span className="text-xs text-slate-500">{(r.timeMs / 1000).toFixed(1)}s</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 pb-6 flex flex-col gap-3">
        <button
          onClick={onRetry}
          className="h-14 rounded-xl bg-gold text-poker-bg text-xl font-bold active:bg-gold-dim active:scale-95 transition-colors"
        >
          もう一度
        </button>
        <button
          onClick={onHome}
          className="h-12 rounded-xl bg-poker-card border border-poker-border text-slate-300 font-semibold active:bg-poker-highlight transition-colors"
        >
          ホームに戻る
        </button>
      </div>
    </div>
  )
}
