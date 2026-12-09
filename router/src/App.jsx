import { useState } from 'react'
import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router'
import Home from './component/Home'
import About from './component/About'
import Contact from './component/Contact'
import Login from './component/Login'
import Student1 from './component/Student1'
import PageNotFound from './component/PageNotFound'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h2>App Comp</h2>
    <BrowserRouter>
    <nav>
      <Link to={'/'}>Home</Link> |
      <Link to={'/about'}>About</Link> | 
      <Link to={'/contact'}>Contact</Link> | 
      <Link to={'/login'}>Login</Link> |
      <Link to={"/student1"}>Student1</Link>

    </nav>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/student1' element={<Student1></Student1>}></Route>
        <Route path='*' element={<PageNotFound></PageNotFound>}></Route>
      </Routes>
    </BrowserRouter></>
  )
}

export default App
