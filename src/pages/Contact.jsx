import React from 'react';

export default function Contact() {
  return (
    <div className="page-container">
      <h2 style={{ color: '#0ea5e9', marginBottom: '20px' }}>Emergency & Support</h2>
      
      <div className="stat-card" style={{ textAlign: 'left', backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px' }}>
        <p style={{ fontSize: '1.2rem', margin: '10px 0' }}>
          🚑 <strong style={{ color: '#ef4444' }}>Emergency Hotline:</strong> 911-BABYTAMS
        </p>
        <p style={{ margin: '10px 0' }}>
          📞 <strong>Front Desk:</strong> +1 (555) 012-3456
        </p>
        <p style={{ margin: '10px 0' }}>
          📧 <strong>Email:</strong> support@babytams.com
        </p>
        
        <hr style={{ border: '0.5px solid #334155', margin: '20px 0' }} />
        
        <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
          <strong>Location:</strong> <br />
          BabyTams Medical Plaza, 123 Health Ave<br />
          Manila City, District 7
        </p>
      </div>

      <button 
        className="btn-primary" 
        style={{ marginTop: '30px', padding: '10px 20px', cursor: 'pointer' }} 
        onClick={() => window.history.back()}
      >
        Back to Dashboard
      </button>
    </div>
  );
}