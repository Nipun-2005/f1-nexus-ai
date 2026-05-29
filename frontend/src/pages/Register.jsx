import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel"
        style={{ width: '100%', maxWidth: '450px', padding: '50px' }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '2rem' }}>Paddock Access</h2>
        {error && <div style={{ color: 'white', background: 'var(--f1-red)', padding: '12px', borderRadius: '8px', marginBottom: '25px', textAlign: 'center', fontSize: '0.9rem' }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Driver Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: '100%', padding: '15px', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--border-glass)', color: 'white', borderRadius: '8px', outline: 'none', fontSize: '1rem' }} 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Telemetry ID (Email)</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '15px', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--border-glass)', color: 'white', borderRadius: '8px', outline: 'none', fontSize: '1rem' }} 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Passcode</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '15px', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--border-glass)', color: 'white', borderRadius: '8px', outline: 'none', fontSize: '1rem' }} 
            />
          </div>
          <button type="submit" className="f1-btn" style={{ marginTop: '15px', padding: '1rem', fontSize: '1.1rem' }}>Ignition</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '30px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have access? <Link to="/login" style={{ color: 'var(--f1-red)', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;
