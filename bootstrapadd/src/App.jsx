import { useState } from 'react'
import {FaLinkedin, FaYoutube} from 'react-icons/fa'
import './App.css'
function Greet(){
  return (
    <><h2>Omkar Yewale Icons</h2></>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Greet/>
    <FaYoutube color='red'></FaYoutube>
    <FaLinkedin color='blue'></FaLinkedin>
    </>
  )
}

export default App
