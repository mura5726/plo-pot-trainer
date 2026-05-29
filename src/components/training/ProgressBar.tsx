interface ProgressBarProps {
  current: number
  total: number
  correctCount: number
}

export function ProgressBar({ current, total, correctCount }: ProgressBarProps) {
  const progress = ((current) / total) * 100

  return (
    <div className="px-4 py-3">
      <div className="flex justify-between text-sm text-slate-400 mb-1">
        <span>問題 {current + 1} / {total}</span>
        <span className="text-correct">{correctCount} 正解</span>
      </div>
      <div className="h-2 bg-poker-card rounded-full overflow-hidden border border-poker-border">
        <div
          className="h-full bg-gold rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
