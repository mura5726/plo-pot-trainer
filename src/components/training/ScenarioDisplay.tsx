import type { Scenario } from '../../types'
import { formatChips } from '../../lib/formatters'

interface ScenarioDisplayProps {
  scenario: Scenario
  inputValue: string
}

export function ScenarioDisplay({ scenario, inputValue }: ScenarioDisplayProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 gap-6">
      <div className="text-sm text-slate-400 bg-poker-card px-3 py-1 rounded-full border border-poker-border">
        {scenario.hint}
      </div>
      <p className="text-center text-lg leading-relaxed px-2">
        {scenario.question}
      </p>
      <div className="w-full max-w-xs">
        <div className="h-16 flex items-center justify-center rounded-xl bg-poker-card border-2 border-poker-border text-3xl font-bold text-gold">
          {inputValue ? formatChips(Number(inputValue)) : <span className="text-slate-600">0</span>}
        </div>
      </div>
    </div>
  )
}
