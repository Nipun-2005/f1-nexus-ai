import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '70px',
      background: 'rgba(15, 15, 15, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-glass)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 5%',
      zIndex: 1000
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-light)' }}>
            F1 <span style={{ color: 'var(--f1-red)' }}>NEXUS</span> AI
          </Link>
        </h2>
      </div>

      <div style={{ display: 'flex', gap: '35px', alignItems: 'center' }}>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        {user?.role === 'Admin' && (
          <Link to="/admin" className="nav-link" style={{ color: '#FFD700' }}>Admin</Link>
        )}
        
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '25px', marginLeft: '10px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Hello, {user.name}</span>
            <button onClick={handleLogout} className="f1-btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>Logout</button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '15px', marginLeft: '10px' }}>
            <Link to="/login"><button className="f1-btn-outline" style={{ padding: '0.5rem 1.2rem' }}>Login</button></Link>
            <Link to="/register"><button className="f1-btn" style={{ padding: '0.5rem 1.2rem' }}>Sign Up</button></Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
