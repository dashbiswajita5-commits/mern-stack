import React from 'react'
import { useState,useMemo } from 'react'

const HeavyCalc = () => {
    const [num,setNum] = useState(1);
    const[text,settext] = useState("")
    const heavyCalculation = (n) => {
        console.log("heavy calculation running")
        for(let i =0;i<1000000000;i++){
            return n*2


        }
    }
    const result = useMemo(() => heavyCalculation(num),[num])
  return (
    <div>
        <h2>result: {result}</h2>
        <button onClick={() => setNum(num +1)}> increase Number</button>
        
      
    </div>
  )
}

export default HeavyCalc
