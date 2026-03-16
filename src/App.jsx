import { useState } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'

function App() {

  return (
    <>
     <header>
        <DaisyNav></DaisyNav>
     </header>

     <NavBar></NavBar>
      
    </>
  )
}

export default App
