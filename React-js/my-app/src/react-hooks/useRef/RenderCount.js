import React, { useEffect } from 'react'
import { useRef,useState } from 'react'

const RenderCount = () => {
    const [count,setCount] = useState(0);
    const rCount = useRef(0);
    useEffect(() => {
        rCount.current = rCount.current + 1;
    });

    // rCount.current++;

  return (
    <div>
        <h2>current count: {count}</h2>
        <h2>render count: {rCount.current}</h2>
        <button onClick={() => setCount(count +1)}>increase count</button>
      
    </div>
  )
}

export default RenderCount
