import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { FiEye, FiEyeOff, FiSettings, FiUser, FiLock } from 'react-icons/fi'
import '../styles/login.css'

export default function LoginPage() {
  const [username,setUsername]=useState('')
  const [password,setPassword]=useState('')
  const [show,setShow]=useState(false)
  const nav = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    if (!username || !password) {
      alert('Please enter username and password')
      return
    }
    localStorage.setItem('token','demo-token')
    nav('/dashboard')
  }

  return (
    <div className="page login-page">
      <div className="login-card" role="main" aria-labelledby="login-title">
        <div className="login-icon"><FiSettings size={28}/></div>
        <h1 id="login-title">Industrial Vision</h1>
        <p className="subtitle">Image Processing System</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="label-text">Username</span>
            <div className="input-wrap">
              <FiUser className="input-icon"/>
              <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter your username" aria-label="username" />
            </div>
          </label>

          <label className="field">
            <span className="label-text">Password</span>
            <div className="input-wrap">
              <FiLock className="input-icon"/>
              <input type={show ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" aria-label="password" />
              <button type="button" className="eye-btn" onClick={()=>setShow(s=>!s)} aria-label="toggle password">
                {show ? <FiEyeOff/> : <FiEye/>}
              </button>
            </div>
          </label>

          <button type="submit" className="primary-btn">Sign In</button>

          <div className="forgot"><a href="#" onClick={(e)=>e.preventDefault()}>Forgot password?</a></div>
        </form>
      </div>
    </div>
  )
}
