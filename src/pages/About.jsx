import React from 'react';

export default function About() {
  return (
    <div className="page-container">
      <h2 style={{ color: '#0ea5e9' }}>About BabyTams Medical</h2>
      <div className="stat-card" style={{ textAlign: 'left', lineHeight: '1.6' }}>
        <p><strong>Our Mission:</strong> To provide world-class healthcare infrastructure through real-time data and patient-first technology.</p>
        <p><strong>Empire Standards:</strong> We operate with 99.9% efficiency, ensuring that every patient in line is seen with precision and care.</p>
        <p><strong>History:</strong> Founded in 2026, BabyTams has become the leading provider for modern hospital management systems.</p>
      </div>
      <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => window.history.back()}>
        Back to Dashboard
      </button>
    </div>
  );
}