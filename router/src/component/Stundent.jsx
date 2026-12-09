import React, { useState } from 'react'

export default function Stundent() {
    const [name,setName] = useState("")
    const [istrue,setistrue] = useState(false)
    return (
        <div>
        <h2>
            Student
        </h2>
        <input type="text" placeholder='Enter your name'onChange={
            (e)=>{
            setName(e.target.value)
        }}/>
        <button onClick={()=>{
            setName(name),setistrue(!istrue)
        }}>Student</button>
        {istrue && <h2>Student name : {name}</h2>}
        </div>
    )
}
