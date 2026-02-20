import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const ROLES = [
  { id: 'patient', label: 'Patient', icon: '🧑', desc: 'Order medicines & consult doctors' },
  { id: 'doctor', label: 'Doctor', icon: '👨‍⚕️', desc: 'Manage consultations & prescriptions' },
  { id: 'pharmacy', label: 'Pharmacy', icon: '🏥', desc: 'Manage inventory & orders' },
  { id: 'admin', label: 'Admin', icon: '⚙️', desc: 'Platform management & approvals' },
];

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('patient');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login({
        name: form.name || form.email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email: form.email,
        role,
      });
      setLoading(false);
      navigate(role === 'admin' ? '/admin' : '/');
    }, 900);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--cream)' }}>
      {/* Left panel */}
      <div style={{
        flex: '0 0 44%', background: 'linear-gradient(145deg, var(--deep) 0%, var(--ocean) 60%, #0d7ea8 100%)',
        padding: '60px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}
      className="login-panel">
        <div style={{ position: 'absolute', top: -60, right: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(1,186,239,0.08)', border: '1px solid rgba(1,186,239,0.12)' }} />
        <div style={{ position: 'absolute', bottom: 40, left: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(32,191,85,0.06)', border: '1px solid rgba(32,191,85,0.1)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'white', textDecoration: 'none', letterSpacing: '-0.5px' }}>
            Dru<span style={{ color: 'var(--teal)' }}>vica</span>
          </Link>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 800, color: 'white', marginTop: 48, lineHeight: 1.2, letterSpacing: '-1px' }}>
            Healthcare,<br />simplified.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', marginTop: 16, lineHeight: 1.7, maxWidth: 340 }}>
            One platform for patients, doctors, pharmacies and administrators.
          </p>
          <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {['Order genuine medicines', 'Consult certified doctors', 'Track orders in real-time'].map(t => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(32,191,85,0.2)', border: '1px solid rgba(32,191,85,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: 'var(--mint)', flexShrink: 0 }}>✓</div>
                <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.92rem' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', overflow: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 460 }}>
          {/* Mode toggle */}
          <div style={{ display: 'flex', background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: 4, marginBottom: 32 }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                style={{
                  flex: 1, padding: '10px', border: 'none', borderRadius: 8,
                  background: mode === m ? 'var(--ocean)' : 'transparent',
                  color: mode === m ? 'white' : 'var(--muted)',
                  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', transition: 'all 0.2s',
                  textTransform: 'capitalize',
                }}>
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.6rem', color: 'var(--deep)', marginBottom: 6, letterSpacing: '-0.5px' }}>
            {mode === 'login' ? 'Welcome back' : 'Join Druvica'}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 28 }}>
            {mode === 'login' ? 'Sign in to your account to continue' : 'Create your account — it\'s free'}
          </p>

          {/* Role selector */}
          <div style={{ marginBottom: 24 }}>
            <label className="form-label" style={{ marginBottom: 12, display: 'block' }}>I am a</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {ROLES.map(r => (
                <label key={r.id} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '12px 14px', border: `2px solid ${role === r.id ? 'var(--ocean)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                  background: role === r.id ? 'rgba(11,79,108,0.05)' : 'white',
                  transition: 'all 0.2s',
                }}>
                  <input type="radio" name="role" value={r.id} checked={role === r.id} onChange={() => setRole(r.id)} style={{ accentColor: 'var(--ocean)', display: 'none' }} />
                  <span style={{ fontSize: '1.3rem' }}>{r.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: role === r.id ? 'var(--ocean)' : 'var(--text)' }}>{r.label}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', lineHeight: 1.3 }}>{r.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
            </div>
            {mode === 'login' && (
              <div style={{ textAlign: 'right', marginTop: -8 }}>
                <a href="#reset" style={{ fontSize: '0.85rem', color: 'var(--ocean)', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
              </div>
            )}
            <button type="submit" className="btn btn-primary btn-lg" style={{ justifyContent: 'center', marginTop: 4 }} disabled={loading}>
              {loading ? '⏳ Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--muted)' }}>
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              style={{ color: 'var(--ocean)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem' }}>
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .login-panel { display: none !important; }
        }
      `}</style>
    </div>
  );
}
