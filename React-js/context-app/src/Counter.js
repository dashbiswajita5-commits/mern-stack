import React from 'react'
import { useReducer } from 'react'

//reducer function ->
function reducer(state,action) {
    switch(action.type){
        case "increment":
            return {count:state.count+1};
         case "decrement":
            return{count:state.count-1};
            case "reset":
                return {count:0};
                default:
                    return state;
    }
}
const Counter = () => {
    const [state,dispatch] = useReducer(reducer,{count:0});
  return (
    <div>
      <h2> count:{state.count}</h2>
      <button onClick={() =>  dispatch({type:"increment"})}>
        +
      </button>
      <button onClick={()=> dispatch({type:"decrement"})}>
        _
      </button>
      <button onClick={() => dispatch({type:"reset"})}>
        0
      </button>
    </div>
  )
}

export default Counter
