import React from 'react'
import { useState,useRef } from 'react'

const StoreValue = () => {
    const countRef = useRef(0);
    const [stateCount, setStateCount] = useState(0);
    const increaseRef = () => {
        countRef.current++
        console.log("ref count:",countRef.current)
    }
    //it does't render but still increment the count
    const increaseState = () => {
        setStateCount(stateCount + 1)
    }
    //it render and increment the count
  return (
    <div>
        <h2>state Count </h2>
        <button onClick={increaseState}> increase state</button>
        <button onClick={increaseRef}>increse Ref</button>
      
    </div>
  )
}

export default StoreValue
