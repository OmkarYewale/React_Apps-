import { useState } from "react"

function App() {
  const [color,setColor] = useState('olive')
  return (
    <div className="w-full h-screen bg-black"
    style={{backgroundColor:color}}>

    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"red"}} onClick={()=>{
          setColor('red')
        }}>Red</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"green"}} onClick={()=>{
          setColor('green')
        }}>Green</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"blue"}} onClick={()=>{
          setColor('blue')
        }}>Blue</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"black"}} onClick={()=>{
          setColor('black')
        }}>Black</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"silver"}} onClick={()=>{
          setColor('silver')
        }}>Silver</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"Pink"}} onClick={()=>{
          setColor("pink")
        }}>Pink</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"navy"}} onClick={()=>{
          setColor('navy')
        }}>Navy</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"maroon"}} onClick={()=>{
          setColor('maroon')
        }}>Maroon</button>

        <button className="outline-none px-4 py-1 rounded-full text-white"
        style={{backgroundColor:"brown"}} onClick={()=>{
          setColor('brown')
        }}>Brown</button>
      </div>
    </div>
    </div>
  )
}

export default App