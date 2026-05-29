import type { Level } from '../../types'
import { LEVEL_INFO, QUESTIONS_PER_SESSION } from '../../constants'
import { useTrainingSession } from '../../hooks/useTrainingSession'
import { Header } from '../shared/Header'
import { ProgressBar } from '../training/ProgressBar'
import { ScenarioDisplay } from '../training/ScenarioDisplay'
import { NumberPad } from '../training/NumberPad'
import { Feedback } from '../training/Feedback'
import { Timer } from '../training/Timer'

interface TrainingScreenProps {
  level: Level
  onBack: () => void
  onFinish: (results: ReturnType<typeof useTrainingSession>['state']['results']) => void
}

export function TrainingScreen({ level, onBack, onFinish }: TrainingScreenProps) {
  const { state, submitAnswer, nextQuestion, updateInput } = useTrainingSession(level)
  const levelInfo = LEVEL_INFO.find(l => l.level === level)!

  const correctCount = state.results.filter(r => r.correct).length

  if (state.phase === 'finished') {
    onFinish(state.results)
    return null
  }

  const currentScenario = state.questions[state.currentIndex]
  const lastResult = state.results[state.results.length - 1]

  const handleSubmit = () => {
    if (!state.inputValue) return
    submitAnswer(Number(state.inputValue))
  }

  return (
    <div className="h-full flex flex-col">
      <Header title={`Lv.${level} ${levelInfo.name}`} onBack={onBack} />
      <div className="flex items-center justify-between px-4">
        <ProgressBar
          current={state.currentIndex}
          total={QUESTIONS_PER_SESSION}
          correctCount={correctCount}
        />
        <Timer startTime={state.startTime} running={state.phase === 'answering'} />
      </div>

      {state.phase === 'answering' && (
        <>
          <ScenarioDisplay scenario={currentScenario} inputValue={state.inputValue} />
          <div className="pb-6">
            <NumberPad
              value={state.inputValue}
              onChange={updateInput}
              onSubmit={handleSubmit}
            />
          </div>
        </>
      )}

      {state.phase === 'feedback' && lastResult && (
        <Feedback result={lastResult} onNext={nextQuestion} />
      )}
    </div>
  )
}
