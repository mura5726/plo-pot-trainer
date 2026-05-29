import type { QuestionResult } from '../../types'
import { formatChips } from '../../lib/formatters'

interface FeedbackProps {
  result: QuestionResult
  onNext: () => void
}

export function Feedback({ result, onNext }: FeedbackProps) {
  const { correct, scenario, userAnswer } = result

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 gap-4">
      <div className={`text-6xl ${correct ? 'animate-bounce' : ''}`}>
        {correct ? '⭕' : '❌'}
      </div>
      <p className={`text-2xl font-bold ${correct ? 'text-correct' : 'text-incorrect'}`}>
        {correct ? '正解！' : '不正解'}
      </p>

      {!correct && (
        <div className="text-center">
          <p className="text-slate-400">あなたの回答: <span className="text-white">{formatChips(userAnswer)}</span></p>
          <p className="text-gold text-xl font-bold">正解: {formatChips(scenario.answer)}</p>
        </div>
      )}

      <div className="w-full max-w-xs bg-poker-card rounded-xl border border-poker-border p-4 text-sm">
        <p className="text-slate-400 mb-2">解説:</p>
        {scenario.details.map((d, i) => (
          <p key={i} className="text-slate-300">{d}</p>
        ))}
      </div>

      <button
        onClick={onNext}
        className="mt-2 w-full max-w-xs h-14 rounded-xl bg-gold text-poker-bg text-xl font-bold active:bg-gold-dim active:scale-95 transition-colors"
      >
        次の問題
      </button>
    </div>
  )
}
