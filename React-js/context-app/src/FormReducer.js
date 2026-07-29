import React, { useReducer } from "react";

const reducer = (state, action) => {
  switch(action.type){
    case "UPDATE": return {...state, [action.field]: action.value};
    case "RESET": return {name: "", email: "", password: ""};
    default: return state;
  }
};

const FormReducer = () => {
  const [state, dispatch] = useReducer(reducer, {name: "", email: "", password: ""});

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(state);
    dispatch({type: "RESET"});
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Form</h2>
      <input placeholder="Name" value={state.name} onChange={e => dispatch({type: "UPDATE", field: "name", value: e.target.value})} />
      <input placeholder="Email" value={state.email} onChange={e => dispatch({type: "UPDATE", field: "email", value: e.target.value})} />
      <input placeholder="Password" type="password" value={state.password} onChange={e => dispatch({type: "UPDATE", field: "password", value: e.target.value})} />
      <button type="submit">Submit</button>
    </form>
  );
};
export default FormReducer;