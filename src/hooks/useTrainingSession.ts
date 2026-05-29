import { useReducer, useCallback } from 'react'
import type { Level, SessionState, SessionAction, QuestionResult } from '../types'
import { QUESTIONS_PER_SESSION } from '../constants'
import { generateSession } from '../lib/scenarioGenerator'

function createInitialState(level: Level): SessionState {
  const questions = generateSession(level, QUESTIONS_PER_SESSION)
  return {
    level,
    questions,
    currentIndex: 0,
    results: [],
    phase: 'answering',
    inputValue: '',
    startTime: Date.now(),
  }
}

function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'SUBMIT_ANSWER': {
      const scenario = state.questions[state.currentIndex]
      const correct = action.answer === scenario.answer
      const result: QuestionResult = {
        scenario,
        userAnswer: action.answer,
        correct,
        timeMs: action.timeMs,
      }
      return {
        ...state,
        results: [...state.results, result],
        phase: 'feedback',
      }
    }
    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1
      if (nextIndex >= state.questions.length) {
        return { ...state, phase: 'finished' }
      }
      return {
        ...state,
        currentIndex: nextIndex,
        phase: 'answering',
        inputValue: '',
        startTime: Date.now(),
      }
    }
    case 'UPDATE_INPUT': {
      return { ...state, inputValue: action.value }
    }
    default:
      return state
  }
}

export function useTrainingSession(level: Level) {
  const [state, dispatch] = useReducer(sessionReducer, level, createInitialState)

  const submitAnswer = useCallback((answer: number) => {
    const timeMs = Date.now() - state.startTime
    dispatch({ type: 'SUBMIT_ANSWER', answer, timeMs })
  }, [state.startTime])

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' })
  }, [])

  const updateInput = useCallback((value: string) => {
    dispatch({ type: 'UPDATE_INPUT', value })
  }, [])

  return { state, submitAnswer, nextQuestion, updateInput }
}
