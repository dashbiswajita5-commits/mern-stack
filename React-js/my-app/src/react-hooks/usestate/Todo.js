import React from 'react'
import {useState} from 'react'

const Todo = () => {
    //state for input field
    const [input,setInput] = useState('')
    //state for start the To-DO
    const[todos,setTodos] = useState([])
    // function for add task ->
    const addTask = () => {
        if(input.trim()=== '')return;
        setTodos([...todos,input]) // add new task
        setInput('') //clear input
    }
    //delete task->
    const deleteTask = (index) => {
        const newTask = todos.filter((_,i) => i !== index)
        setTodos(newTask)
    }

  return (
    <div>
      <h2>Todo App</h2>

      <input 
      type="text"
      value={input}
      onChange={(e) => setInput(e.target.value)} 
      placeholder='Enter Task'
      />

      <button onClick={addTask}>ADD</button>

      {/* todo list */}

    <ul>
        {todos.map((todo,index) => (
            <li key = {index}>
                {index+1}.{todo}
                <button onClick={() => deleteTask(index)}>DELETE</button>
            </li>
        ))}
    </ul>

    </div>
  )
}

export default Todo