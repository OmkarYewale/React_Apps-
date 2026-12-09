import React, { useState } from 'react'
import { useNavigate } from 'react-router';

export default function Login() {
    const [usernaem ,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const nav = useNavigate()

    function Loginuser(){
        if( usernaem== "roshan" && password == '123'){
            alert("login successfully")
            nav("/")
        }
        else{
            alert("usernaem and password wrong")
            nav('/login')
        }
    }

    return (
        <div>
            <h2>Login comp</h2>
            Username :<input type="text" placeholder='Enter user name' onChange={(e)=>{
                setUsername(e.target.value)
            }}/><br></br>
            Password :<input type="text" placeholder='Enter your password' onChange={(e)=>{
                setPassword(e.target.value)
            }}/> <br></br>
            <button onClick={Loginuser}>Login</button>

        </div>
    )
}
