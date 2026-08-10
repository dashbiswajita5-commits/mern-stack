// import AxiosExample from '../../my-app/src/AxiosExample';
import './App.css';
// import TodoApp from './Todo';
// import FormReducer from './FormReducer';
// import { createContext,useContext,useState } from 'react';
// import ChildA from './component/ChildA';
// import Counter from './Counter';
// import ShoppingCart from './ShoppingCart';
// import FormReducer from './FormReducer';
import AxiosExample from '../../my-app/src/AxiosExample';

//s-1:-create context
// const UserContext = createContext();
// const ThemeContext = createContext();
//s-2:- wrap all the child inside a provider
//s-3:-pass the value 
//s-4:-consume the value in the respective place
function App() {
  // const[user,setUser] = useState({name:"web"})
  // const [theme,setTheme] = useState('light')
  return (
    // <ThemeContext.Provider value={{theme, setTheme}}>
      // <div 
      //  id='container' 
      //  style={{backgroundColor:theme==='light'?'beige':'black'}}>
        // <ChildA/>

      // </div>
    
    // {/* </ThemeContext.Provider> */}
    // {/* // <UserContext.Provider value={user}> */}
    // {/* //   <ChildA/> */}
    // {/* // </UserContext.Provider> */}
    <div>
      {/* <Counter/> */}
      {/* <ShoppingCart/> */}
      {/* <FormReducer/> */}
      {/* <TodoApp/> */}
      <AxiosExample/>
    </div>
  );
}

export default App;
// {/* // export {UserContext};
// // export {ThemeContext}
// //  */}
