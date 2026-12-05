import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Counter Button</h1>
    <p>Count : {count}</p><br />
    <button onClick={()=>{
      if(count>=20){
        alert("you can increase value up to 20 not more !")
      }else{
        setCount(count+1)
      }
      
    }}>Increase count</button><br/>

    <button onClick={()=>{
      if(count<=0){
        alert("counter can not beacome neagative you decrease still zero")
      }else{
        setCount(count-1)
      }
    }}>Decrease count</button><br/>

    <button onClick={()=>{
      setCount(0)
    }}>Initial State</button>


    </>
  )
}
export default App
