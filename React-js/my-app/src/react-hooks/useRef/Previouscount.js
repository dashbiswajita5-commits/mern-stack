import React from 'react'
import { useState,useRef,useEffect } from 'react'

const Previouscount = () => {
    const [count,setCount]=useState(0);
    const PrevcountRef = useRef(0);
    //store previous value
    //it doesn't trigger re-render
    //value stored in .current
    useEffect(() => {
        PrevcountRef.current = count;
        //the val updated after render
    },[count])

    // UI renders with new count 
    // the useEffect runs 
    // it saves current count into previous count ref
    //so next render -> it becomes "prev value"
  return (
    <div>
        <h2>current count: {count}</h2>
        <h2>previous count: {PrevcountRef.current}</h2>
        <button onClick={() => setCount(count +1)}>increase count</button>
      
    </div>
  )
}

export default Previouscount
