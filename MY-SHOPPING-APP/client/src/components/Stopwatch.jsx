import { useEffect, useState } from 'react'

const Stopwatch = () => {
  const [running, setRunning] = useState(false)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [startTime, setStartTime] = useState(0)

  useEffect(() => {
    if (!running) return

    const intervalId = setInterval(() => {
      setElapsedMs(Date.now() - startTime)
    }, 10)

    return () => clearInterval(intervalId)
  }, [running, startTime])

  const handleRunning = () => {
    if (!running) {
      setStartTime(Date.now() - elapsedMs)
    }
    setRunning((prev) => !prev)
  }

  const handleReset = () => {
    setRunning(false)
    setElapsedMs(0)
    setStartTime(0)
  }

  const minutes = String(Math.floor(elapsedMs / 60000)).padStart(2, '0')
  const seconds = String(Math.floor((elapsedMs % 60000) / 1000)).padStart(2, '0')
  const milliseconds = String(Math.floor((elapsedMs % 1000) / 10)).padStart(2, '0')

  return (
    <div>
      <h1>Stopwatch App</h1>
      <div>
        <span id="min">{minutes}:</span>
        <span id="sec">{seconds}:</span>
        <span id="ms">{milliseconds}</span>
      </div>
      <button onClick={handleRunning}>{running ? 'STOP' : 'START'}</button>
      <button onClick={handleReset}>RESET</button>
    </div>
  )
}

export default Stopwatch