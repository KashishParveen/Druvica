import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const PHARMACIES = ['MedPlus — Saheed Nagar (1.2 km)', 'Apollo Pharmacy — Patia (2.4 km)', 'HealthFirst — Jaydev Vihar (3.1 km)'];

export default function Cart() {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart, addToast } = useApp();
  const [step, setStep] = useState('cart'); // cart | checkout | success
  const [form, setForm] = useState({ name: '', phone: '', address: '', pharmacy: PHARMACIES[0], payment: 'online' });
  const navigate = useNavigate();

  const handleOrder = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) { addToast('Please fill all required fields', 'error'); return; }
    setStep('success');
    clearCart();
  };

  if (step === 'success') {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{ fontSize: '4rem', marginBottom: 20 }}>🎉</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--deep)', marginBottom: 12, letterSpacing: '-0.5px' }}>
            Order Placed!
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: 8 }}>Your order has been confirmed.</p>
          <p style={{ color: 'var(--muted)', marginBottom: 32 }}>
            Fulfilling from: <strong style={{ color: 'var(--ocean)' }}>{form.pharmacy}</strong>
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(32,191,85,0.1)', border: '1px solid rgba(32,191,85,0.3)', borderRadius: 'var(--radius)', padding: '16px 28px', marginBottom: 32 }}>
            <span style={{ fontSize: '1.4rem' }}>✅</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, color: 'var(--success)' }}>Estimated delivery</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>Today within 2-4 hours</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
            <Link to="/products" className="btn btn-outline">Order More</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛒</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--deep)', marginBottom: 10 }}>Your cart is empty</h2>
          <p style={{ color: 'var(--muted)', marginBottom: 28 }}>Add medicines or products to get started</p>
          <Link to="/products" className="btn btn-primary btn-lg">Browse Medicines</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-content">
          <h1>{step === 'cart' ? '🛒 Your Cart' : '📋 Checkout'}</h1>
          <p>{step === 'cart' ? `${cart.length} item(s) ready to order` : 'Complete your order details below'}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Steps indicator */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 36, maxWidth: 400 }}>
          {['Cart', 'Checkout'].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: (step === 'cart' ? i === 0 : i === 1) ? 'var(--ocean)' : i === 0 ? 'var(--ocean)' : 'var(--border)',
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.8rem', fontWeight: 700,
                }}>
                  {step === 'checkout' && i === 0 ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: (step === 'cart' ? i === 0 : i === 1) ? 'var(--ocean)' : 'var(--muted)' }}>{s}</span>
              </div>
              {i === 0 && <div style={{ flex: 1, height: 2, background: step === 'checkout' ? 'var(--ocean)' : 'var(--border)', margin: '0 12px' }} />}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 360px', gap: 28, alignItems: 'start' }}
          className="cart-layout">
          {/* Left column */}
          <div>
            {step === 'cart' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {cart.map(item => (
                  <div key={item.id} style={{
                    background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)',
                    padding: '20px', display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap',
                  }}>
                    <div style={{
                      width: 64, height: 64, background: 'linear-gradient(135deg, #e8f4f8, #d1ecf1)',
                      borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.8rem', flexShrink: 0,
                    }}>{item.emoji}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)', fontSize: '0.95rem' }}>{item.name}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: 2 }}>{item.brand}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--ocean)', marginTop: 4 }}>₹{item.price}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 0, border: '1.5px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                        <button onClick={() => updateQty(item.id, item.qty - 1)}
                          style={{ width: 36, height: 36, border: 'none', background: 'var(--cream)', cursor: 'pointer', fontSize: '1rem', fontWeight: 700, color: 'var(--ocean)' }}>−</button>
                        <span style={{ width: 40, textAlign: 'center', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)}
                          style={{ width: 36, height: 36, border: 'none', background: 'var(--cream)', cursor: 'pointer', fontSize: '1rem', fontWeight: 700, color: 'var(--ocean)' }}>+</button>
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--deep)', minWidth: 60, textAlign: 'right' }}>
                        ₹{item.price * item.qty}
                      </div>
                      <button onClick={() => removeFromCart(item.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', fontSize: '1.1rem', padding: 4 }}>🗑</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <form onSubmit={handleOrder}>
                <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 28 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 24, color: 'var(--deep)' }}>Delivery Details</h3>
                  <div style={{ display: 'grid', gap: 18 }}>
                    <div className="grid grid-2">
                      <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <input className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone *</label>
                        <input className="form-input" placeholder="+91 XXXXXXXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Delivery Address *</label>
                      <input className="form-input" placeholder="House no., Street, Area, City" value={form.address} onChange={e => setForm({...form, address: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">📍 Select Nearby Pharmacy</label>
                      <select className="form-select" value={form.pharmacy} onChange={e => setForm({...form, pharmacy: e.target.value})}>
                        {PHARMACIES.map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Payment Method</label>
                      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        {[['online', '💳 Online Payment'], ['cod', '💵 Cash on Delivery']].map(([val, label]) => (
                          <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '12px 20px', border: `2px solid ${form.payment === val ? 'var(--ocean)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', background: form.payment === val ? 'rgba(11,79,108,0.05)' : 'white', transition: 'all 0.2s', flex: 1 }}>
                            <input type="radio" name="payment" value={val} checked={form.payment === val} onChange={() => setForm({...form, payment: val})} style={{ accentColor: 'var(--ocean)' }} />
                            <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: 24, width: '100%', justifyContent: 'center' }}>
                    Place Order — ₹{cartTotal.toFixed(2)}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 24, position: 'sticky', top: 88 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 20, color: 'var(--deep)' }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
              {cart.map(i => (
                <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text)', flex: 1 }}>{i.name} × {i.qty}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--deep)' }}>₹{i.price * i.qty}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--muted)', marginBottom: 8 }}>
                <span>Subtotal</span><span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--success)', marginBottom: 8 }}>
                <span>Delivery</span><span>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--deep)', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <span>Total</span><span>₹{cartTotal.toFixed(2)}</span>
              </div>
            </div>
            {step === 'cart' && (
              <button className="btn btn-primary btn-lg" style={{ marginTop: 20, width: '100%', justifyContent: 'center' }}
                onClick={() => setStep('checkout')}>
                Proceed to Checkout →
              </button>
            )}
            {step === 'checkout' && (
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }}
                onClick={() => setStep('cart')}>
                ← Back to Cart
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cart-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
