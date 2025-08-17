import { useEffect, useRef, useState } from "react"

export function Timer() {
  const [time, setTimer] = useState(0)
  const secoundRef = useRef<number | null>(null)

  function start() {
    
    if (secoundRef.current !== null) return
    secoundRef.current = window.setInterval(() => {
      setTimer(prev => prev + 1)
    }, 1000)
  }

  function stop() {
    if (secoundRef.current !== null) {
      clearInterval(secoundRef.current)
      secoundRef.current = null
    }
  }

  function reset() {
    stop()
    setTimer(0)
  }

  useEffect(() => {
    return () => stop() // cleanup on unmount
  }, [])

  return (
    <>
      <h3>Time: {time}</h3>
      <button onClick={start}>start</button>
      <button onClick={stop}>stop</button>
      <button onClick={reset}>reset</button>
    </>
  )
}
