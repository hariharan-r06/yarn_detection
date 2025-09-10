import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSettings } from 'react-icons/fi'
import '../styles/navbar.css'

export default function Navbar(){
  const nav = useNavigate()
  function logout(){ localStorage.removeItem('token'); nav('/login') }
  return (
    <header className="app-navbar">
      <div className="nav-left">
        <FiSettings className="nav-logo" />
        <div className="nav-text">
          <div className="nav-title">Industrial Vision</div>
          <div className="nav-sub">Image Processing System</div>
        </div>
      </div>
      <div className="nav-right">
        <div className="user">ragav</div>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>
    </header>
  )
}
