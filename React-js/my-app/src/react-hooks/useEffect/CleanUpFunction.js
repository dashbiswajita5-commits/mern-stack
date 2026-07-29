import { useState } from "react";

function CleanUpFunction() {
  const weatherList = [
    "Raagi",
    "Ugra Chandi",
    "Raakhyasuni",
    "Chandaluni",
    "Mental patient",
    "Maankidi"
  ];

  const [index, setIndex] = useState(0);

  const changeWeather = () => {
    setIndex((prev) => (prev + 1) % weatherList.length);
  };

  return (
    <div style={{ color: "red" }}>
      <h1>Today Mamuni change into {weatherList[index]}</h1>

      <button onClick={changeWeather}>
       <h1>Click Karoge Toh Mausam Badlega </h1> 
      </button>
    </div>
  );
}

export default CleanUpFunction;