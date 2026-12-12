import { useState } from 'react'

import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Login from './componants/Login'
import Profile from './componants/Profile'

function App() {

  return (
    <UserContextProvider>
      <h1>React Context Api</h1>
      <Login></Login>
      <Profile></Profile>
    </UserContextProvider>
  )
}

export default App
