import React from 'react'
import { useMemo,useState } from 'react'

const Calc = () => {
  const [count,setCount] = useState(0)
  const square = useMemo(() =>{
    console.log("calculating")
    return count * count;
  },[count])
  return (
    <div>
      <h3>count:{count}</h3>
      <h3>square: {square}</h3>
      <button onClick={() => setCount(count +1)}>increment</button>

      
    </div>
  )
}

export default Calc
