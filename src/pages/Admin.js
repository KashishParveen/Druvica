import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { adminStats, recentOrders, pendingApprovals } from '../data/mockData';

const statusColor = {
  'Delivered': 'badge-green',
  'Processing': 'badge-teal',
  'Shipped': 'badge-orange',
  'Cancelled': 'badge-red',
  'Pending': 'badge-orange',
};

export default function Admin() {
  const { user, addToast } = useApp();
  const navigate = useNavigate();
  const [approvals, setApprovals] = useState(pendingApprovals);
  const [activeTab, setActiveTab] = useState('overview');

  if (!user || user.role !== 'admin') {
    return (
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 40 }}>
        <div style={{ fontSize: '3rem' }}>🔒</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--deep)' }}>Admin Access Required</h2>
        <p style={{ color: 'var(--muted)' }}>Please login as an administrator to access this page.</p>
        <button className="btn btn-primary" onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  const handleApproval = (id, action) => {
    setApprovals(prev => prev.filter(a => a.id !== id));
    addToast(`${action === 'approve' ? '✅ Approved' : '❌ Rejected'} successfully`);
  };

  const stats = [
    { label: 'Total Users', value: adminStats.totalUsers.toLocaleString(), icon: '👥', change: `+${adminStats.newToday} today`, color: 'var(--ocean)' },
    { label: 'Total Orders', value: adminStats.totalOrders.toLocaleString(), icon: '📦', change: `+${adminStats.ordersToday} today`, color: 'var(--success)' },
    { label: 'Revenue', value: `₹${(adminStats.revenue / 1000).toFixed(1)}K`, icon: '💰', change: 'This month', color: 'var(--warning)' },
    { label: 'Pending Approvals', value: approvals.length, icon: '⏳', change: 'Needs review', color: 'var(--danger)' },
  ];

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'orders', label: '📦 Orders' },
    { id: 'approvals', label: `⏳ Approvals ${approvals.length > 0 ? `(${approvals.length})` : ''}` },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8' }}>
      {/* Admin Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--deep) 0%, var(--ocean) 100%)', padding: '28px 24px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.4rem,3vw,2rem)', color: 'white', letterSpacing: '-0.5px' }}>
                ⚙️ Admin Dashboard
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: 4 }}>Welcome back, {user.name}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-sm)', padding: '8px 16px' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--mint)', boxShadow: '0 0 6px var(--mint)' }} />
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', fontWeight: 500 }}>System Online</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Stats Grid */}
        <div className="grid grid-4" style={{ marginBottom: 32 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>{s.icon}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.5rem', color: s.color }}>{s.value}</div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)' }}>{s.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 2 }}>{s.change}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tab navigation */}
        <div style={{ display: 'flex', gap: 4, background: 'white', borderRadius: 'var(--radius-sm)', padding: 4, border: '1px solid var(--border)', marginBottom: 24, overflowX: 'auto' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{
                padding: '10px 20px', border: 'none', borderRadius: 8, whiteSpace: 'nowrap',
                background: activeTab === t.id ? 'var(--ocean)' : 'transparent',
                color: activeTab === t.id ? 'white' : 'var(--muted)',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s',
              }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            {/* Recent orders preview */}
            <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)' }}>Recent Orders</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('orders')}>View All</button>
              </div>
              {recentOrders.slice(0, 3).map(o => (
                <div key={o.id} style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--ocean)', fontSize: '0.85rem' }}>{o.id}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{o.patient}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{o.pharmacy}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>₹{o.total}</div>
                    <span className={`badge ${statusColor[o.status] || 'badge-teal'}`}>{o.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pending approvals preview */}
            <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)' }}>Pending Approvals</h3>
                {approvals.length > 0 && <span className="badge badge-red">{approvals.length} pending</span>}
              </div>
              {approvals.length === 0 ? (
                <div style={{ padding: '40px 24px', textAlign: 'center', color: 'var(--muted)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>🎉</div>
                  <div>All approvals handled!</div>
                </div>
              ) : approvals.slice(0, 3).map(a => (
                <div key={a.id} style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{a.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{a.type} · {a.specialty || a.location}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-success btn-sm" onClick={() => handleApproval(a.id, 'approve')}>✓</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleApproval(a.id, 'reject')}>✗</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders tab */}
        {activeTab === 'orders' && (
          <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)' }}>All Orders</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
                <thead>
                  <tr style={{ background: 'var(--cream)' }}>
                    {['Order ID', 'Patient', 'Pharmacy', 'Items', 'Total', 'Status', 'Date'].map(h => (
                      <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: '0.82rem', fontWeight: 700, color: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(o => (
                    <tr key={o.id} style={{ borderBottom: '1px solid var(--border)' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
                      onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                      <td style={{ padding: '14px 20px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--ocean)', fontSize: '0.85rem' }}>{o.id}</td>
                      <td style={{ padding: '14px 20px', fontWeight: 600, fontSize: '0.9rem' }}>{o.patient}</td>
                      <td style={{ padding: '14px 20px', color: 'var(--muted)', fontSize: '0.85rem' }}>{o.pharmacy}</td>
                      <td style={{ padding: '14px 20px', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>{o.items}</td>
                      <td style={{ padding: '14px 20px', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>₹{o.total}</td>
                      <td style={{ padding: '14px 20px' }}><span className={`badge ${statusColor[o.status] || 'badge-teal'}`}>{o.status}</span></td>
                      <td style={{ padding: '14px 20px', color: 'var(--muted)', fontSize: '0.85rem' }}>{o.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Approvals tab */}
        {activeTab === 'approvals' && (
          <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)' }}>Pending Approvals</h3>
            </div>
            {approvals.length === 0 ? (
              <div style={{ padding: '60px', textAlign: 'center', color: 'var(--muted)' }}>
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>🎉</div>
                <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>All caught up!</div>
                <div>No pending approvals at this time.</div>
              </div>
            ) : approvals.map(a => (
              <div key={a.id} style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: a.type === 'Doctor' ? 'rgba(11,79,108,0.1)' : 'rgba(32,191,85,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                    {a.type === 'Doctor' ? '👨‍⚕️' : '🏥'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--deep)' }}>{a.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{a.type} · {a.specialty || a.location}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>Submitted: {a.submitted}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn btn-success btn-sm" onClick={() => handleApproval(a.id, 'approve')}>✅ Approve</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleApproval(a.id, 'reject')}>❌ Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
