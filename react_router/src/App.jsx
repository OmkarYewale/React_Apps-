import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './componants/Header/Header'
import Footer from './componants/Footer/Footer'
import Home from './componants/Home/Home'
import { BrowserRouter } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header></Header>
    <Home></Home>
    <Footer></Footer>
    </>
  )
}

export default App
