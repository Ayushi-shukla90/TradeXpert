import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom';
import Login from './Login'
 import './index.css'
 import SignUp from './Signup';
import Dashboard from './pages/DashBoard';
import News from './pages/News';

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Login />} />
       <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/Dashboard" element={<Dashboard/>}/>
      <Route path="/News" element={<News/>}/>
    </Routes>
  
        </>
  )
}

export default App