import React from 'react'
import { useState } from 'react'

const Counter = () => {
    const [count,setCount] = useState(0);
    const Increment = () =>{
        setCount(count +1);
    };
    const Decrementcrement = () =>{
        if(count>0){
        setCount(count - 1);
        }
    };
  return (
    <div>
        <p>Current Count : {count}</p>
        <button onClick={() => setCount(count + 1)}>
        </button>
        <button onClick={() => setCount(count - 1)}>
            Decrement
        </button>
       
    </div>
  )
}

export default Counter
