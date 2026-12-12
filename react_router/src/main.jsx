import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Xlayout from './Xlayout.jsx'
import Home from './componants/Home/Home.jsx'
import About from './componants/About/About.jsx'
import Contact from './componants/Contact/Contact.jsx'
import User from './componants/User/User.jsx'
import Github, { githubInfoLoader } from './componants/GitHub/Github.jsx'

// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<Xlayout></Xlayout>,
//     children:[
//     {
//       path:"",
//       element:<Home></Home>
//     },
//     {
//       path:"about",
//       element:<About></About>
//     },
//     {
//       path:"contact",
//       element:<Contact></Contact>
//     }
//     ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Xlayout/>}>
      <Route path='' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path='user/:userid' element={<User/>}/>
      <Route 
      loader={githubInfoLoader}
      path='github' element={<Github/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
