import { useState } from "react"

const Stopwatch = () => {
    const[running,setRunning]=useState(false);
    const[timer,setTimer]=useState(0);
    function handleRunning(){
        setRunning(!running);
    }
  return (
    <div>
      <h1>Stopwatch App</h1>
      <div id="min">{min}:</div>
      <div id="sec">{sec}:</div>
      <div id="ms">{ms}:</div>
      <button onClick={handleRunning}>{running?"STOP":"START"}</button>
      <button>RESET</button>
    </div>
  )
}

export default Stopwatch