import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Patient Login</h2>
      
      <div className="login-card">
        <input 
          type="text" 
          placeholder="Access ID" 
          className="input-field" 
        />
        <button 
          className="btn-primary" 
          style={{ width: '100%', marginBottom: '30px' }}
          onClick={() => navigate('/home')}
        >
          LOGIN
        </button>

        <div className="qr-section">
          <p style={{ color: '#94a3b8', marginBottom: '15px' }}>Or scan Secure QR</p>
          <div 
            className="qr-container"
            onClick={() => navigate('/home')} 
            style={{ cursor: 'pointer' }}
          >
            {/* The QR image is now clickable and will redirect to home */}
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=NexusLogin" 
              alt="QR Code" 
              className="qr-image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;