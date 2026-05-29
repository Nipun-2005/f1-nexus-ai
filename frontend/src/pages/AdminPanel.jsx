import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { motion } from 'framer-motion';

function AdminPanel() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [logs, setLogs] = useState({ summaries: [], chats: [], comparisons: [] });

  useEffect(() => {
    if (!user || user.role !== 'Admin') {
      navigate('/dashboard');
      return;
    }

    const fetchLogs = async () => {
      try {
        const { data } = await api.get('/admin/logs');
        setLogs(data);
      } catch (error) {
        console.error('Failed to fetch admin logs', error);
      }
    };
    fetchLogs();
  }, [user, navigate]);

  const deleteChatLog = async (id) => {
    try {
      await api.delete(`/admin/logs/chat/${id}`);
      setLogs(prev => ({ ...prev, chats: prev.chats.filter(c => c._id !== id) }));
    } catch (error) {
      console.error('Error deleting chat log');
    }
  };

  return (
    <div style={{ paddingTop: '20px' }}>
      <h1 style={{ marginBottom: '40px', fontSize: '2.5rem', color: '#FFD700', borderBottom: '2px solid #FFD700', paddingBottom: '10px', display: 'inline-block' }}>Admin Telemetry</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        
        {/* Chat Logs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>AI Chat Logs</h2>
          <div style={{ overflowX: 'auto', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '10px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '15px 12px' }}>User</th>
                  <th style={{ padding: '15px 12px' }}>Message</th>
                  <th style={{ padding: '15px 12px' }}>AI Response</th>
                  <th style={{ padding: '15px 12px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {logs.chats.map(log => (
                  <tr key={log._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '15px 12px', fontWeight: 'bold', color: 'var(--f1-red)' }}>{log.userId?.name || 'Unknown'}</td>
                    <td style={{ padding: '15px 12px', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.message}</td>
                    <td style={{ padding: '15px 12px', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-muted)' }}>{log.aiResponse}</td>
                    <td style={{ padding: '15px 12px' }}>
                      <button onClick={() => deleteChatLog(log._id)} style={{ background:'transparent', border:'1px solid var(--f1-red)', color:'var(--f1-red)', borderRadius:'4px', padding:'6px 12px', cursor:'pointer' }}>Delete</button>
                    </td>
                  </tr>
                ))}
                {logs.chats.length === 0 && <tr><td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>No chat logs available.</td></tr>}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* AI Summaries */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>AI News Summaries</h2>
          <div style={{ overflowX: 'auto', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '10px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '15px 12px' }}>User</th>
                  <th style={{ padding: '15px 12px' }}>News Article Data</th>
                  <th style={{ padding: '15px 12px' }}>Generated Summary</th>
                </tr>
              </thead>
              <tbody>
                {logs.summaries.map(log => (
                  <tr key={log._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '15px 12px', fontWeight: 'bold' }}>{log.userId?.name || 'Unknown'}</td>
                    <td style={{ padding: '15px 12px', maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-muted)' }}>{log.originalText}</td>
                    <td style={{ padding: '15px 12px', maxWidth: '350px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.aiSummary}</td>
                  </tr>
                ))}
                {logs.summaries.length === 0 && <tr><td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>No summaries generated yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default AdminPanel;
