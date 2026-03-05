import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom';
import Login from './Login'
 import './index.css'
 import SignUp from './Signup';

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Login />} />
       <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp/>}/>
    </Routes>
  
        </>
  )
}

export default App