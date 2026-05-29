import { useState, useContext, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ sender: 'ai', text: 'Hello! I am your F1 AI Assistant. Ask me about rules, stats, or strategies.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || !user) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      setMessages(prev => [...prev, { sender: 'ai', text: res.data.aiResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'ai', text: 'Error connecting to AI. Please verify server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '65px',
          height: '65px',
          borderRadius: '50%',
          backgroundColor: 'var(--f1-red)',
          color: 'white',
          border: 'none',
          boxShadow: '0 8px 25px rgba(225, 6, 0, 0.5)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '26px',
          zIndex: 999,
          transition: 'transform 0.2s ease'
        }}
        onClick={() => setIsOpen(true)}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <FaRobot />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass-panel"
            style={{
              position: 'fixed',
              bottom: '110px',
              right: '30px',
              width: '400px',
              height: '550px',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00ff00', boxShadow: '0 0 10px #00ff00' }}></div>
                <h4 style={{ margin: 0, letterSpacing: '0.5px' }}>F1 Nexus AI</h4>
              </div>
              <FaTimes style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.2rem' }} onClick={() => setIsOpen(false)} />
            </div>

            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {!user && (
                <div style={{ fontSize: '0.85rem', color: '#ffcc00', textAlign: 'center', marginBottom: '10px', padding: '10px', background: 'rgba(255, 204, 0, 0.1)', borderRadius: '8px' }}>
                  Please login to chat with the AI Assistant.
                </div>
              )}
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    background: msg.sender === 'user' ? 'linear-gradient(135deg, var(--f1-red), #900000)' : 'rgba(255,255,255,0.08)',
                    padding: '12px 18px',
                    borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    maxWidth: '85%',
                    fontSize: '0.95rem',
                    lineHeight: '1.5',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                  }}
                >
                  {msg.text}
                </motion.div>
              ))}
              {loading && (
                <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.08)', padding: '12px 18px', borderRadius: '18px 18px 18px 4px' }}>
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ display: 'flex', gap: '5px' }}>
                    <div style={{ width:'8px', height:'8px', background:'var(--f1-red)', borderRadius:'50%' }} />
                    <div style={{ width:'8px', height:'8px', background:'var(--f1-red)', borderRadius:'50%' }} />
                    <div style={{ width:'8px', height:'8px', background:'var(--f1-red)', borderRadius:'50%' }} />
                  </motion.div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div style={{ padding: '20px', borderTop: '1px solid var(--border-glass)', display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.3)' }}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
                disabled={!user || loading}
                placeholder={user ? "Ask anything..." : "Login required"}
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-glass)',
                  padding: '12px 20px',
                  borderRadius: '25px',
                  color: 'white',
                  outline: 'none',
                  fontSize: '0.95rem'
                }}
              />
              <button 
                onClick={handleSend}
                disabled={!user || loading}
                style={{
                  background: 'var(--f1-red)',
                  border: 'none',
                  color: 'white',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  cursor: (!user || loading) ? 'not-allowed' : 'pointer',
                  opacity: (!user || loading) ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}
              >
                <FaPaperPlane />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatBot;
