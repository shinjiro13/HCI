import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="page-container welcome-bg">
      <h1 className="logo-text">BABYTAMS CARE</h1>
      <p>Modern Healthcare Infrastructure</p>
      <button className="btn-primary" onClick={() => navigate('/login')}>
        Enter Portal
      </button>
    </div>
  );
}