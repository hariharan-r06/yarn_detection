import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/dashboard.css'
import { FiMonitor, FiDatabase } from 'react-icons/fi'

function ModuleCard({icon, title, desc, onOpen}) {
  return (
    <div className="module-card">
      <div className="mod-icon">{icon}</div>
      <h3>{title}</h3>
      <p className="mod-desc">{desc}</p>
      <div className="mod-footer">
        <span className="status">Ready</span>
        <button className="open-btn" onClick={onOpen}>Open Module</button>
      </div>
    </div>
  )
}

export default function Dashboard(){
  const nav = useNavigate()
  return (
    <>
      <Navbar/>
      <main className="dashboard page">
        <div className="container">
          <h1>System Dashboard</h1>
          <p className="lead">Select a module to begin image processing operations</p>

          <div className="cards">
            <ModuleCard icon={<FiMonitor size={26}/>} title="Live" desc="Monitor and process images in real-time from connected cameras and sensors." onOpen={()=>nav('/monitoring')}/>
            <ModuleCard icon={<FiDatabase size={26}/>} title="Masters" desc="Manage processing templates, calibration data, and system configurations." onOpen={()=>nav('/monitoring')}/>
            <div className="module-card status-card">
              <h3>System Status</h3>
              <div className="stat-row"><span>CPU Usage</span><strong>23%</strong></div>
              <div className="stat-row"><span>Memory</span><strong>1.2GB</strong></div>
              <p className="muted">All systems operational</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
