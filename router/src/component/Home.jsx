import React, { useState } from 'react'
import Stundent from './Stundent';
export default function Home() {
    let marks=55;
    let [color,setColor] = useState("red")
    return (
        <>
        <div>
            <h2>Home</h2>
            <p style={{color}}>This is my home page</p>
            {marks >40 ? "pass":"fail"} <br></br>
            <button onClick={()=>color=="red" ? setColor("green"):setColor("red")}>
                change Color</button> 
        </div>
        <Stundent></Stundent>
        </>

        
    )
}
