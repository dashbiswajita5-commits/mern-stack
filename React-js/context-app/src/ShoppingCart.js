import React, { useReducer } from "react";

const reducer = (state, action) => {
  switch(action.type){
    case "ADD": 
      const exists = state.find(item => item.id === action.item.id);
      return exists 
        ? state.map(item => item.id === action.item.id ? {...item, qty: item.qty + 1} : item)
        : [...state, {...action.item, qty: 1}];
    case "REMOVE": return state.filter(item => item.id !== action.id);
    case "INCREASE": return state.map(item => item.id === action.id ? {...item, qty: item.qty + 1} : item);
    case "DECREASE": return state.map(item => item.id === action.id && item.qty > 1 ? {...item, qty: item.qty - 1} : item);
    default: return state;
  }
};

const ShoppingCart = () => {
  const [cart, dispatch] = useReducer(reducer, []);
  const products = [{id:1, name:"Shoes", price:1500}, {id:2, name:"Bag", price:1200}];

  return (
    <div>
      <h2>Products</h2>
      {products.map(p => <button key={p.id} onClick={() => dispatch({type:"ADD", item:p})}>Add {p.name}</button>)}
      
      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item.id}>
          {item.name} - ₹{item.price} x {item.qty}
          <button onClick={() => dispatch({type:"INCREASE", id:item.id})}>+</button>
          <button onClick={() => dispatch({type:"DECREASE", id:item.id})}>-</button>
          <button onClick={() => dispatch({type:"REMOVE", id:item.id})}>Remove</button>
        </div>
      ))}
    </div>
  );
};
export default ShoppingCart;