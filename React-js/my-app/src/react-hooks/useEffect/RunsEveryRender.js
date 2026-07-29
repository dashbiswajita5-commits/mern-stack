import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const RunsEveryRender = () => {
    const [count, setcount] = useState(0)
    useEffect (() =>{
        console.log("Component rendered")
    })

  return (
    <div>
        <p> Current Count : {count}</p>
        <button onClick={() => setcount(count+1)}>
            increment
        </button>
      
    </div>
  )
}

export default RunsEveryRender
