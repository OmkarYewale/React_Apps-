import { useState } from 'react'

import './App.css'
import Card from './componants/card'

function App() {

  return (
    <>
    <h1 className='bg-green-400 text-black p-5 m-10 mb-0 rounded-xl w-1/6'>omakr yewale</h1>
    <Card name="vashila"/>
    <Card name="vanshaj" position="Devloper" mess="call me"/>
    </>
  )
}

export default App
