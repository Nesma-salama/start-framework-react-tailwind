import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Notfound from './Components/Notfound/Notfound'
import Contact from './Components/Contact/Contact'
import Portfolio from './Components/Portfolio/Portfolio'



 const routers=createBrowserRouter([
    {path:'' , element:<Layout /> ,children: [
      {index:true , element:<Home />},
      {path:'about' , element:<About />},
      {path:'contact' , element:<Contact />},
      {path:'portfolio' , element:<Portfolio />},
      {path:'*' , element:<Notfound />}
     ]
    }
  ])



function App() {

 

  return (
    <>
      <RouterProvider router={routers}></RouterProvider>
    </>
  )
}

export default App
