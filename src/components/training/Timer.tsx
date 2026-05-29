import { useState, useEffect } from 'react'

interface TimerProps {
  startTime: number
  running: boolean
}

export function Timer({ startTime, running }: TimerProps) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => {
      setElapsed(Date.now() - startTime)
    }, 100)
    return () => clearInterval(interval)
  }, [startTime, running])

  const seconds = (elapsed / 1000).toFixed(1)

  return (
    <span className="text-sm text-slate-500 tabular-nums">{seconds}s</span>
  )
}
