import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summarizingNewsId, setSummarizingNewsId] = useState(null);
  const [summaries, setSummaries] = useState({});
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await api.get('/news');
        setNews(res.data.slice(0, 6)); // Display top articles
      } catch (error) {
        console.error("Failed to load news");
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const handleSummarize = async (newsItem) => {
    if (!user) {
      alert("Please login to use AI Summarizer");
      return;
    }
    const targetId = newsItem.id || `temp-${Math.random()}`;
    setSummarizingNewsId(targetId);
    try {
      const res = await api.post('/news/summarize', {
        newsId: targetId,
        originalText: newsItem.body || newsItem.content || newsItem.title
      });
      setSummaries(prev => ({ ...prev, [targetId]: res.data.aiSummary }));
    } catch (error) {
      setSummaries(prev => ({ ...prev, [targetId]: "Error generating summary." }));
    } finally {
      setSummarizingNewsId(null);
    }
  };

  return (
    <div style={{ paddingTop: '20px' }}>
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          textAlign: 'center',
          padding: '100px 40px',
          marginBottom: '60px',
          background: 'linear-gradient(to bottom, rgba(225,6,0,0.1) 0%, transparent 100%)',
          borderRadius: '24px',
          border: '1px solid var(--border-glass)',
          boxShadow: 'inset 0 0 50px rgba(225,6,0,0.05)'
        }}
      >
        <h1 style={{ fontSize: '4.5rem', marginBottom: '20px', letterSpacing: '2px' }} className="gradient-text">
          Where Speed Meets Intelligence
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 40px', lineHeight: '1.6' }}>
          Real-time Formula 1 news, driver statistics, and AI-powered insights combined into one premium desktop dashboard.
        </p>
        <div style={{ display: 'flex', gap: '25px', justifyContent: 'center' }}>
          <button className="f1-btn" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>Enter Paddock</button>
          <button className="f1-btn-outline" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>View Telemetry</button>
        </div>
      </motion.section>

      {/* News Section */}
      <section style={{ marginBottom: '80px' }}>
        <h2 style={{ marginBottom: '40px', borderLeft: '5px solid var(--f1-red)', paddingLeft: '15px', fontSize: '2rem' }}>Latest Intel & Insights</h2>
        {loading ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Fetching live track data...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '30px' }}>
            {news.map((n, i) => {
              const uId = n.id || `feed-${i}`;
              return (
              <motion.div 
                key={uId} 
                className="glass-panel"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                style={{ padding: '30px', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ fontSize: '0.85rem', color: 'var(--f1-red)', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase', letterSpacing:'1px' }}>
                  {n.source || 'F1 News'} • {n.date || new Date().toISOString().split('T')[0]}
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '20px', lineHeight: '1.4' }}>{n.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '25px', flex: 1 }}>
                  {(n.body || n.content || '').substring(0, 150)}...
                </p>
                
                {summaries[uId] ? (
                  <div style={{ padding: '18px', background: 'rgba(225,6,0,0.08)', borderRadius: '12px', fontSize: '0.95rem', lineHeight: '1.5', borderLeft: '3px solid var(--f1-red)' }}>
                    <strong style={{ color: '#fff', display: 'block', marginBottom: '5px' }}>🤖 AI Summary</strong>
                    <span style={{ color: 'var(--text-muted)' }}>{summaries[uId]}</span>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleSummarize(n)}
                    disabled={summarizingNewsId === uId}
                    className="f1-btn-outline" 
                    style={{ alignSelf: 'flex-start', fontSize: '0.85rem', padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    {summarizingNewsId === uId ? 'Processing...' : '✨ AI Summarize'}
                  </button>
                )}
              </motion.div>
            )})}
          </div>
        )}
      </section>

      {/* Grid specific for Teams and Calendars to demonstrate "Team Cards" and "Calendar" features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '40px', marginBottom: '60px' }}>
        <section className="glass-panel" style={{ padding: '40px' }}>
          <h2 style={{ marginBottom: '25px', fontSize:'1.8rem' }}>Race Calendar</h2>
          <div style={{ background: 'rgba(0,0,0,0.6)', padding: '25px', borderRadius: '16px', borderLeft: '4px solid #00D2BE' }}>
            <h4 style={{ color: '#00D2BE', marginBottom: '8px', fontSize: '1.2rem' }}>Miami Grand Prix</h4>
            <p style={{ color: 'var(--text-muted)', marginBottom: '25px' }}>Miami International Autodrome, USA</p>
            <div style={{ display: 'flex', gap: '20px', fontSize: '2rem', fontWeight: '800' }}>
              <div style={{ textAlign: 'center' }}>12 <span style={{ fontSize: '0.8rem', display: 'block', color:'var(--text-muted)', fontWeight: '400', textTransform: 'uppercase' }}>Days</span></div>
              <div style={{ color: 'var(--f1-red)' }}>:</div>
              <div style={{ textAlign: 'center' }}>08 <span style={{ fontSize: '0.8rem', display: 'block', color:'var(--text-muted)', fontWeight: '400', textTransform: 'uppercase' }}>Hours</span></div>
              <div style={{ color: 'var(--f1-red)' }}>:</div>
              <div style={{ textAlign: 'center' }}>45 <span style={{ fontSize: '0.8rem', display: 'block', color:'var(--text-muted)', fontWeight: '400', textTransform: 'uppercase' }}>Mins</span></div>
            </div>
          </div>
        </section>
        
        <section className="glass-panel" style={{ padding: '40px' }}>
          <h2 style={{ marginBottom: '25px', fontSize:'1.8rem' }}>Constructor Focus</h2>
          <div style={{ background: 'rgba(0,0,0,0.6)', padding: '25px', borderRadius: '16px', borderTop: '4px solid #ff0000', display: 'flex', alignItems: 'center', gap: '25px' }}>
            <div style={{ width: '90px', height: '90px', background: 'linear-gradient(135deg, #ff0000, #900000)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold', boxShadow: '0 0 20px rgba(255,0,0,0.3)' }}>SF</div>
            <div>
              <h3 style={{ color: '#fff', marginBottom: '8px', fontSize: '1.3rem' }}>Scuderia Ferrari</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '8px' }}>Principal: Fred Vasseur</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Drivers: Leclerc, Hamilton</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
