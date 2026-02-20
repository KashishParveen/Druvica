import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { products } from '../data/mockData';

const features = [
  { icon: '💊', title: 'Genuine Medicines', desc: 'Sourced directly from licensed pharmacies and verified distributors.' },
  { icon: '👨‍⚕️', title: 'Online Consultations', desc: 'Video & chat with certified doctors within minutes, any time.' },
  { icon: '📍', title: 'Nearest Pharmacy', desc: 'Find and order from local pharmacies near your location.' },
  { icon: '🚚', title: 'Fast Delivery', desc: 'Same-day delivery from your nearest partner pharmacy.' },
];

const steps = [
  { n: '01', title: 'Search or Consult', desc: 'Browse medicines or talk to a doctor to get your prescription.' },
  { n: '02', title: 'Add & Checkout', desc: 'Select products, choose your nearby pharmacy, and pay securely.' },
  { n: '03', title: 'Get Delivered', desc: 'Your medicines arrive at your doorstep, fast and safe.' },
];

export default function Home() {
  const { addToCart } = useApp();
  const featured = products.filter(p => p.stock).slice(0, 4);

  return (
    <div>
      {/* ─── Hero ─── */}
      <section style={{
        background: 'linear-gradient(135deg, #071e26 0%, #0b4f6c 55%, #0d7ea8 100%)',
        padding: 'clamp(60px,10vw,120px) 24px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(1,186,239,0.12) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'absolute', top: 40, right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(1,186,239,0.04)', border: '1px solid rgba(1,186,239,0.1)' }} />
        <div style={{ position: 'absolute', top: 100, right: '5%', width: 180, height: 180, borderRadius: '50%', background: 'rgba(32,191,85,0.05)', border: '1px solid rgba(32,191,85,0.1)' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(1,186,239,0.15)', border: '1px solid rgba(1,186,239,0.3)', borderRadius: 20, padding: '6px 16px', marginBottom: 24 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#20bf55', boxShadow: '0 0 6px #20bf55' }}></span>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem', fontWeight: 500 }}>Healthcare Platform for India</span>
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem,6vw,4rem)',
              fontWeight: 800, color: 'white', lineHeight: 1.1,
              letterSpacing: '-2px', marginBottom: 20,
            }}>
              Your Health,<br />
              <span style={{ color: 'var(--teal)' }}>Delivered.</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: 36, maxWidth: 500 }}>
              Order genuine medicines, consult certified doctors online, and find your nearest pharmacy — all in one trusted platform.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-teal btn-lg">Order Medicines</Link>
              <Link to="/doctors" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.35)', color: 'white' }}>Consult a Doctor</Link>
            </div>

            <div style={{ display: 'flex', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
              {[['50K+', 'Happy Patients'], ['200+', 'Doctors Online'], ['500+', 'Partner Pharmacies']].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'white', letterSpacing: '-1px' }}>{n}</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="section" style={{ background: 'var(--warm)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <h2 className="section-title" style={{ margin: '0 auto 12px' }}>Why Choose Druvica?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>We bring together everything you need for your health in one seamless experience.</p>
          </div>
          <div className="grid grid-4">
            {features.map(f => (
              <div key={f.title} style={{
                background: 'white', borderRadius: 'var(--radius)',
                border: '1px solid var(--border)', padding: '32px 24px',
                transition: 'all 0.3s', cursor: 'default',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <div style={{ fontSize: '2.4rem', marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--deep)', marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Products ─── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 className="section-title">Popular Medicines</h2>
              <p style={{ color: 'var(--muted)', marginTop: 8 }}>Most ordered by our patients this week</p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">View All →</Link>
          </div>
          <div className="grid grid-4">
            {featured.map(p => (
              <div key={p.id} className="product-card">
                <div className="product-card-img">{p.emoji}</div>
                <div className="product-card-body">
                  <div>
                    <div className="product-card-name">{p.name}</div>
                    <div className="product-card-brand">{p.brand}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="product-card-price">₹{p.price}</span>
                    <span style={{ color: 'var(--muted)', fontSize: '0.82rem', textDecoration: 'line-through' }}>₹{p.originalPrice}</span>
                    <span className="badge badge-green" style={{ marginLeft: 'auto' }}>{Math.round((1 - p.price / p.originalPrice) * 100)}% off</span>
                  </div>
                  <div className="product-card-actions">
                    <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => addToCart(p)}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="section" style={{ background: 'linear-gradient(180deg, var(--warm) 0%, white 100%)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <h2 className="section-title" style={{ margin: '0 auto 12px' }}>How It Works</h2>
          </div>
          <div className="grid grid-3">
            {steps.map((s, i) => (
              <div key={s.n} style={{ textAlign: 'center', padding: '32px 24px' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--ocean), var(--teal))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px', fontFamily: 'var(--font-mono)',
                  fontSize: '1.1rem', fontWeight: 700, color: 'white',
                }}>
                  {s.n}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--deep)', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/products" className="btn btn-primary btn-lg">Start Shopping</Link>
          </div>
        </div>
      </section>

      {/* ─── Doctor CTA ─── */}
      <section style={{ background: 'var(--ocean)', padding: '80px 24px' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 800, color: 'white', letterSpacing: '-1px', marginBottom: 12 }}>
              Need a Doctor's Advice?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: 480, lineHeight: 1.6 }}>
              Connect with specialist doctors via video or chat from the comfort of your home. Available 24/7.
            </p>
          </div>
          <Link to="/doctors" className="btn btn-teal btn-lg">Book a Consultation</Link>
        </div>
      </section>
    </div>
  );
}
