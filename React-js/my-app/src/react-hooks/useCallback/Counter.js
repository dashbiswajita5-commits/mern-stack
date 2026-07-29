import React from 'react'
import { useCallback,useState } from 'react'
const Counter = () => {
    const [count,setCount] = useState(0);
    const handleClick = useCallback(() => {
        console.log("button clicked")
    },[])
  return (
    <div>
        <button onClick={handleClick}>click me</button>
        <button onClick={() => setCount(count+1)}>increase {count}</button>
      
    </div>
  )
}

export default Counter

// what's happing
// without usecallback ->
//    - handle clicked is re-render everywhere  
