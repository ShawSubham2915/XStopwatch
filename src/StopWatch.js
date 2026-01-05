import React, { useEffect, useState } from 'react'

const StopWatch = () => {

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalID;

    if(isRunning) {
      intervalID = setInterval(()=> {
        setSeconds((prevSecond) => prevSecond + 1);
      }, 1000);
    }

    return () => clearInterval(intervalID);

  },[isRunning])


  const startStop = () => {
    setIsRunning((prevState) => !prevState);
  }

  const reset = () => {
    setIsRunning(false);
    setSeconds(0);
  }

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const remainseconds = seconds % 60;
    return `${min}:${remainseconds < 10 ? "0" : ""}${remainseconds}`;
  };



  return (
    <div>
      <h1>Stopwatch</h1>
      <p>Time: {formatTime(seconds)}</p>
      <button onClick={startStop}>{isRunning ? "Stop" : "Start"}</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default StopWatch
