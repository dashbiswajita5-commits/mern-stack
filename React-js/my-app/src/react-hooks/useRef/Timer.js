import { useState, useRef } from "react";

function Timer() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);
  //store interval id
  // needed to stop and reser timer
  // updated UI in every second

  const startTimer = () => {
    if (!intervalRef.current) {
        // avoid creating 
      intervalRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
      //setinterval
    }
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  };

  return (
    <div>
      <h3>Time: {time}</h3>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default Timer;