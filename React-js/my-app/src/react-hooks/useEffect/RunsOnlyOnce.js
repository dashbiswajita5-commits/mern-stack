import React, { useEffect, useState } from 'react'

const RunsOnlyOnce = () => {
//     const[count, setCount] = useState(0)
//    // example-1
//    useEffect (() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => console.log(data))
//    },[])
    
//   return(
//     <div>
//     <h1> users</h1>
//     <h2> Count:{count}</h2>
//     <button onClick={() => setCount(count+1)}>
//         click me
//     </button>
//     </div>
//   ) 
  

//example-2
const [count, setCount] = useState(0)
useEffect(() => {
    console.log("Component rendered only once")
},[])
return(
    <div>
        <p> Current Count: {count}</p>
        <button onClick={() => setCount(count+1)}>
            increment

        </button>
    </div>
)


}



export default RunsOnlyOnce
