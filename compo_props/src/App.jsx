import { useState } from 'react'

import './App.css'

function App() {
  const [names, setCount] = useState(["Omkar","Shailesh","Madhav","Motiram","Ajay","Sudhakar"])

  return (
    <>
      {names.map((name)=>{
      <h6>{name}</h6>
      })}
    </>
  )
}

export default App
