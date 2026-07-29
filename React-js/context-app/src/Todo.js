import React, { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch(action.type){
    case "ADD": return [...state, {id: Date.now(), text: action.text, completed: false}];
    case "DELETE": return state.filter(todo => todo.id !== action.id);
    case "TOGGLE": return state.map(todo => todo.id === action.id ? {...todo, completed: !todo.completed} : todo);
    default: return state;
  }
};

const TodoApp = () => {
  const [todos, dispatch] = useReducer(reducer, []);
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Todo List</h2>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={() => {dispatch({type: "ADD", text: input}); setInput("")}}>Add</button>
      {todos.map(todo => (
        <div key={todo.id}>
          <span style={{textDecoration: todo.completed ? "line-through" : ""}}>{todo.text}</span>
          <button onClick={() => dispatch({type: "TOGGLE", id: todo.id})}>Done</button>
          <button onClick={() => dispatch({type: "DELETE", id: todo.id})}>Delete</button>
        </div>
      ))}
    </div>
  );
};
export default TodoApp;