import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Shorts from './pages/Shorts.jsx'
import Profile from './pages/Profile.jsx'
import Subscriptions from './pages/Subscriptions.jsx'
import Signin from './pages/Signin.jsx'
import Signup from './pages/Signup.jsx'
import { ToastContainer } from 'react-toastify'
import './styles.css';

export default function App(){
  return (
    <div className="bg-[#0f0f0f] min-h-screen text-white">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shorts" element={<Shorts />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" />
    </div>
  )
}
