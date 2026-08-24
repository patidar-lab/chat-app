import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import HomePage from './pages/HomePage'
import { Toaster } from 'react-hot-toast'
// Import the image directly so Vite knows to bundle it
import bgImage from './assets/bgImage.svg' 
import { AuthContext } from '../context/AuthContext'

const App = () => {
  const {authUser} =useContext(AuthContext)
  return (
    // Pass the imported image to the style tag
    <div className="bg-contain min-h-screen" style={{ backgroundImage: `url(${bgImage})` }}>
      <Toaster/>
      <Routes>
        <Route path ='/' element ={authUser ? <HomePage /> : <Navigate to="/login"/>} />
        <Route path ='/login' element= {!authUser?<LoginPage /> : <Navigate to="/"/>} />
        <Route path ='/profile' element= {authUser?<ProfilePage /> :<Navigate to="/login"/>} />
      </Routes>
    </div>
  )
}

export default App