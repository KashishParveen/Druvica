import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { cartCount, user, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const links = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Medicines' },
    { to: '/doctors', label: 'Doctors' },
    { to: user?.role === 'admin' ? '/admin' : '/login', label: user?.role === 'admin' ? 'Admin' : null },
  ].filter(l => l.label);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            Dru<span>vica</span><span className="logo-dot"></span>
          </Link>

          <ul className="navbar-links">
            {links.map(l => (
              <li key={l.to}>
                <Link to={l.to} className={isActive(l.to)}>{l.label}</Link>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--muted)', fontWeight: 500 }}>
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button className="btn btn-ghost btn-sm" onClick={logout}>Logout</button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
            )}

            <button className="cart-btn" onClick={() => navigate('/cart')}>
              🛒 Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>

          <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className={isActive(l.to)}>
            {l.label}
          </Link>
        ))}
        <Link to="/cart" onClick={() => setMobileOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          🛒 Cart {cartCount > 0 && <span style={{ background: 'var(--danger)', color: 'white', borderRadius: '50%', width: 20, height: 20, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700 }}>{cartCount}</span>}
        </Link>
        {user ? (
          <button className="btn btn-ghost btn-sm" onClick={() => { logout(); setMobileOpen(false); }} style={{ alignSelf: 'flex-start', marginTop: 4 }}>Logout</button>
        ) : (
          <Link to="/login" onClick={() => setMobileOpen(false)} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>Login</Link>
        )}
      </div>
    </>
  );
}
