import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [inLine, setInLine] = useState(12);
  const [showSettings, setShowSettings] = useState(false);
  const [inquiryStatus, setInquiryStatus] = useState("How can we help you today?");

  return (
    <div className="home-light-theme">
      {/* HEADER WITH HAMBURGER ICON */}
      <header className="navbar">
        <h2 className="logo-text">BABYTAMS MEDICAL COMMAND CENTER</h2>
        <div style={{ position: 'relative' }}>
          <button className="menu-trigger" onClick={() => setShowSettings(!showSettings)}>
            ≡
          </button>
          
          {showSettings && (
            <div className="settings-dropdown">
              <button onClick={() => navigate('/about')}>About Us</button>
              <button onClick={() => navigate('/contact')}>Contact Support</button>
              <button onClick={() => navigate('/')} style={{ color: '#ef4444' }}>Logout</button>
            </div>
          )}
        </div>
      </header>

      {/* CENTERED INQUIRY SECTION */}
      <div className="stat-card inquiry-box">
        <h3>Hospital Services Inquiry</h3>
        <p className="status-text">{inquiryStatus}</p>
        <div className="button-group">
          <button className="btn-secondary" onClick={() => setInquiryStatus("Redirecting to Appointment Scheduler...")}>
            📅 Schedule Visit
          </button>
          <button className="btn-secondary" onClick={() => setInquiryStatus("Pharmacy Portal Opening...")}>
            💊 Request Medicine
          </button>
          <button className="btn-primary" onClick={() => {
            setInLine(inLine + 1);
            setInquiryStatus("You have been added to the Live Queue!");
          }}>
            🏃 JOIN ER LINE
          </button>
        </div>
      </div>

      {/* SEPARATED BOTTOM CARDS */}
      <div className="bottom-grid">
        <div className="stat-card small-card">
          <h3>Patients in Line</h3>
          <p className="big-num">{inLine}</p>
        </div>
        <div className="stat-card small-card">
          <h3>Hospital Capacity</h3>
          <p className="big-num" style={{ color: '#fbbf24' }}>88%</p>
        </div>
      </div>
    </div>
  );
}