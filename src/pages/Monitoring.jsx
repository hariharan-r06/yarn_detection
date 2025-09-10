import React, { useState, useRef } from 'react'
import Navbar from '../components/Navbar'
import '../styles/monitor.css'

export default function Monitoring(){
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleStartStopMonitoring = () => {
    setIsMonitoring(!isMonitoring)
  }

  const handleUploadData = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  return (
    <>
      <Navbar/>
      <main className="monitor page container">
        <div className="monitor-layout">
          <div className="left-col">
            <div className="camera-card">
              <div className="camera-inner">
                <div className="camera-emoji">📷</div>
                <div className="camera-text">Camera feed will appear here</div>
              </div>
            </div>

            <div className="controls-card">
              <div className="status">
                <span className={`dot ${isMonitoring ? 'running' : 'stopped'}`}></span>
                {isMonitoring ? 'Monitoring Running' : 'Monitoring Stopped'}
              </div>
              <div className="buttons">
                <button 
                  className={`btn ${isMonitoring ? 'danger' : 'primary'}`}
                  onClick={handleStartStopMonitoring}
                >
                  {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
                </button>
                <button className="btn">Take Snapshot</button>
                <button className="btn success" onClick={handleUploadData}>
                  Upload Data
                </button>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                style={{ display: 'none' }}
                accept=".csv,.json,.txt"
              />
              {selectedFile && (
                <div className="file-info">
                  <span className="file-name">Selected: {selectedFile.name}</span>
                </div>
              )}
            </div>
          </div>

          <aside className="right-col">
            <div className="stats-panel">
              <div className="stat-card"><div className="stat-title">Total Detected</div><div className="stat-value">0</div></div>
              <div className="stat-card"><div className="stat-title">Defective Cones</div><div className="stat-value">0</div></div>
              <div className="stat-card"><div className="stat-title">Non-Defective Cones</div><div className="stat-value">0</div></div>
              <div className="stat-card"><div className="stat-title">Defect Rate</div><div className="stat-value">0%</div></div>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}
