import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import api from '../services/api';
import { FaGavel, FaTachometerAlt, FaChartBar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState([]);
  const [driver1, setDriver1] = useState('');
  const [driver2, setDriver2] = useState('');
  const [comparison, setComparison] = useState(null);
  const [loadingCompare, setLoadingCompare] = useState(false);

  // FIA Rules
  const [ruleCategory, setRuleCategory] = useState('Safety Car');
  const [ruleExplanation, setRuleExplanation] = useState('');
  const [loadingRule, setLoadingRule] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await api.get('/drivers');
        setDrivers(res.data);
        if (res.data.length > 1) {
          setDriver1(res.data[0].name);
          setDriver2(res.data[1].name);
        }
      } catch (error) {
        console.error('Error fetching drivers');
      }
    };
    if (user) fetchDrivers();
  }, [user]);

  const handleCompare = async () => {
    if(!driver1 || !driver2) return;
    setLoadingCompare(true);
    try {
      const res = await api.post('/drivers/compare', { driver1, driver2 });
      setComparison(res.data);
    } catch (error) {
      console.error('Error generating comparison');
    } finally {
      setLoadingCompare(false);
    }
  };

  const explainRule = async () => {
    setLoadingRule(true);
    try {
      const res = await api.post('/ai/rules', { category: ruleCategory });
      setRuleExplanation(res.data.explanation);
    } catch (error) {
      setRuleExplanation("Failed to fetch rule explanation.");
    } finally {
      setLoadingRule(false);
    }
  };

  const getChartData = () => {
    if (!comparison) return null;
    const stats1 = comparison.statsSnapshot[driver1] || {};
    const stats2 = comparison.statsSnapshot[driver2] || {};
    
    return {
      labels: ['Wins', 'Podiums', 'Pole Positions', 'Championships'],
      datasets: [
        {
          label: driver1,
          data: [stats1.wins || 0, stats1.podiums || 0, stats1.polePositions || 0, stats1.championships || 0],
          backgroundColor: 'rgba(225, 6, 0, 0.8)',
        },
        {
          label: driver2,
          data: [stats2.wins || 0, stats2.podiums || 0, stats2.polePositions || 0, stats2.championships || 0],
          backgroundColor: 'rgba(0, 210, 190, 0.8)',
        }
      ]
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: 'white' } },
      title: { display: false },
    },
    scales: {
      y: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };

  if (!user) return <div style={{textAlign: 'center', marginTop: '50px'}}>Authenticating...</div>;

  return (
    <div style={{ paddingTop: '20px' }}>
      <h1 style={{ marginBottom: '40px', fontSize: '2.5rem', borderBottom: '2px solid var(--f1-red)', paddingBottom: '10px', display: 'inline-block' }}>Command Center</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.2fr) minmax(350px, 1fr)', gap: '40px', marginBottom: '40px' }}>
        
        {/* Driver Comparison Panel */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel" style={{ padding: '30px' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px', fontSize: '1.6rem' }}>
            <FaTachometerAlt style={{ color: 'var(--f1-red)' }}/> Driver Telemetry Compare
          </h2>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '25px', alignItems: 'center' }}>
            <select 
              value={driver1} onChange={e => setDriver1(e.target.value)}
              style={{ flex: 1, padding: '14px', background: 'rgba(0,0,0,0.6)', color: 'white', border: '1px solid var(--border-glass)', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
            >
              {drivers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
            <span style={{ color: 'var(--f1-red)', fontWeight: 'bold', fontSize: '1.2rem' }}>VS</span>
            <select 
              value={driver2} onChange={e => setDriver2(e.target.value)}
              style={{ flex: 1, padding: '14px', background: 'rgba(0,0,0,0.6)', color: 'white', border: '1px solid var(--border-glass)', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
            >
              {drivers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <button onClick={handleCompare} disabled={loadingCompare} className="f1-btn" style={{ width: '100%', marginBottom: '30px', padding: '1rem' }}>
            {loadingCompare ? 'Analyzing Telemetry...' : 'Engage Analysis'}
          </button>

          {comparison && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ background: 'rgba(0,0,0,0.5)', padding: '20px', borderRadius: '16px', marginBottom: '25px' }}>
                <Bar options={chartOptions} data={getChartData()} />
              </div>
              <div style={{ background: 'linear-gradient(145deg, rgba(225,6,0,0.15), rgba(0,0,0,0.2))', padding: '25px', borderRadius: '16px', borderLeft: '4px solid var(--f1-red)', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
                <h4 style={{ marginBottom: '12px', color: '#fff', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>🤖 AI Strategic Insight</h4>
                <p style={{ fontSize: '1rem', color: 'var(--text-light)', lineHeight: '1.6' }}>{comparison.aiInsight}</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Dynamic Panels Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          
          {/* FIA Rules Explainer */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-panel" style={{ padding: '30px' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px', fontSize: '1.6rem' }}>
              <FaGavel style={{ color: 'var(--f1-red)' }}/> FIA Sporting Regs AI
            </h2>
            <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
              <select 
                value={ruleCategory} onChange={e => setRuleCategory(e.target.value)}
                style={{ flex: 1, padding: '14px', background: 'rgba(0,0,0,0.6)', color: 'white', border: '1px solid var(--border-glass)', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
              >
                <option value="Safety Car & Virtual Safety Car">Safety Car / Virtual Safety Car</option>
                <option value="Track Limits & Time Penalties">Track Limits & Penalties</option>
                <option value="Race Flags (Yellow, Red, Blue, Black)">Race Flags</option>
                <option value="Tyre Allocations & Pitstops">Tyre Allocations & Pitstops</option>
              </select>
              <button className="f1-btn-outline" onClick={explainRule} disabled={loadingRule} style={{ padding: '0 1.5rem', borderRadius: '8px' }}>
                {loadingRule ? 'Consulting...' : 'Explain'}
              </button>
            </div>
            {ruleExplanation && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'rgba(0,0,0,0.4)', padding: '20px', borderRadius: '12px', fontSize: '1rem', lineHeight: '1.6', borderLeft: '3px solid #00D2BE' }}>
                {ruleExplanation}
              </motion.div>
            )}
          </motion.div>

          {/* Leaderboard Placeholder */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: '30px', flex: 1 }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px', fontSize: '1.6rem' }}>
              <FaChartBar style={{ color: 'var(--f1-red)' }}/> Drivers Championship
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '1.05rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Pos</th>
                  <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Driver</th>
                  <th style={{ padding: '12px', color: 'var(--text-muted)' }}>PTS</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ background: 'rgba(225,6,0,0.2)' }}>
                  <td style={{ padding: '18px 12px', fontWeight: 'bold' }}>1</td>
                  <td style={{ padding: '18px 12px', fontWeight: 'bold' }}>Max Verstappen</td>
                  <td style={{ padding: '18px 12px', fontWeight: 'bold' }}>355</td>
                </tr>
                <tr>
                  <td style={{ padding: '18px 12px' }}>2</td>
                  <td style={{ padding: '18px 12px' }}>Lando Norris</td>
                  <td style={{ padding: '18px 12px' }}>244</td>
                </tr>
                <tr style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <td style={{ padding: '18px 12px' }}>3</td>
                  <td style={{ padding: '18px 12px' }}>Charles Leclerc</td>
                  <td style={{ padding: '18px 12px' }}>217</td>
                </tr>
                 <tr>
                  <td style={{ padding: '18px 12px' }}>4</td>
                  <td style={{ padding: '18px 12px' }}>Oscar Piastri</td>
                  <td style={{ padding: '18px 12px' }}>170</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
