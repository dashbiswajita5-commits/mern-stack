import './App.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Dashboard from './components/Dashboard';
import Home from './components/Home';
import About from './components/About';
import Navbar from './components/Navbar';

const router = createBrowserRouter(
   [
    {
      path:'/',
      element: 
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path: '/about',
      element:
      <div>
        <Navbar/>
        <About/>
      </div>
    },
    {
      path: '/dashboard',
      element:
      <div>
        <Navbar/>
        <Dashboard/>
      </div>
    }
  
   ]
);


function App() {
 

  return (
    <>
    <RouterProvider router={router}/>
    {/* <Navbar/> */}
      
    </>
  )
}

export default App
