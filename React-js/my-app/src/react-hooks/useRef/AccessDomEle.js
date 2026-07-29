import React from 'react'
import { useRef } from 'react'

const AccessDomEle = () => {
    const inputRef = useRef(null);
    const handleFocus = () => {
        //focus - it is a prebuild function that focus on a point
        //.current is a container to store.
        inputRef.current.focus()
    }
  return (
    <div>
        <input ref={inputRef} type='text' placeholder='Enter name'/>
        <button onClick={handleFocus}>focus input</button>
    </div>
  )
}

export default AccessDomEle
