import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand">Druvica</div>
            <p className="footer-desc">Your complete healthcare platform — medicines, doctor consultations, and local pharmacy network, all in one place.</p>
          </div>
          <div>
            <div className="footer-col-title">Platform</div>
            <ul className="footer-links">
              <li><Link to="/products">Medicines</Link></li>
              <li><Link to="/doctors">Consult Doctor</Link></li>
              <li><Link to="/cart">My Cart</Link></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Account</div>
            <ul className="footer-links">
              <li><Link to="/login">Login / Signup</Link></li>
              <li><a href="#orders">My Orders</a></li>
              <li><a href="#prescriptions">Prescriptions</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 Druvica Health Technologies Pvt. Ltd. — Bhubaneswar, Odisha
        </div>
      </div>
    </footer>
  );
}

export function ToastContainer() {
  const { toasts } = useApp();
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span>{t.type === 'success' ? '✓' : '!'}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
