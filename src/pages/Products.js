import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { products, categories } from '../data/mockData';

export default function Products() {
  const { addToCart } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [prescOnly, setPrescOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter(p => p.category === category);
    if (prescOnly) list = list.filter(p => !p.prescription);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, sort, prescOnly]);

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-content">
          <h1>💊 Medicine Store</h1>
          <p>Genuine medicines from verified pharmacies across India</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Filters Bar */}
        <div style={{
          background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)',
          padding: '20px 24px', marginBottom: 32, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center',
        }}>
          <div style={{ flex: '1 1 240px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: '1.1rem' }}>🔍</span>
            <input
              className="form-input" placeholder="Search medicines, brands..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 42 }}
            />
          </div>
          <select className="form-select" style={{ flex: '0 1 180px' }} value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="form-select" style={{ flex: '0 1 180px' }} value={sort} onChange={e => setSort(e.target.value)}>
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', whiteSpace: 'nowrap', fontSize: '0.9rem', fontWeight: 500 }}>
            <input type="checkbox" checked={prescOnly} onChange={e => setPrescOnly(e.target.checked)} style={{ accentColor: 'var(--ocean)', width: 16, height: 16 }} />
            OTC Only
          </label>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              style={{
                padding: '8px 18px', borderRadius: 20, border: '1.5px solid',
                borderColor: category === c ? 'var(--ocean)' : 'var(--border)',
                background: category === c ? 'var(--ocean)' : 'white',
                color: category === c ? 'white' : 'var(--muted)',
                fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600,
                cursor: 'pointer', transition: 'all 0.2s',
              }}>
              {c}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div style={{ marginBottom: 20, color: 'var(--muted)', fontSize: '0.9rem' }}>
          Showing <strong style={{ color: 'var(--text)' }}>{filtered.length}</strong> products
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>No products found</div>
            <div>Try a different search or category</div>
          </div>
        ) : (
          <div className="grid grid-4">
            {filtered.map(p => (
              <div key={p.id} className="product-card">
                <div className="product-card-img">
                  {p.emoji}
                  {p.prescription && (
                    <span style={{
                      position: 'absolute', top: 10, left: 10,
                      background: '#e63946', color: 'white',
                      fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px',
                      borderRadius: 4, fontFamily: 'var(--font-mono)',
                    }}>Rx</span>
                  )}
                  {!p.stock && (
                    <div style={{
                      position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.75)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, color: 'var(--muted)', fontSize: '0.9rem',
                    }}>Out of Stock</div>
                  )}
                </div>
                <div className="product-card-body">
                  <div>
                    <div className="product-card-name">{p.name}</div>
                    <div className="product-card-brand">{p.brand}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                      <span style={{ color: '#f4a261', fontSize: '0.85rem' }}>{'★'.repeat(Math.floor(p.rating))}</span>
                      <span style={{ color: 'var(--muted)', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>{p.rating} ({p.reviews})</span>
                    </div>
                  </div>
                  <span className="badge badge-teal">{p.category}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="product-card-price">₹{p.price}</span>
                    <span style={{ color: 'var(--muted)', fontSize: '0.8rem', textDecoration: 'line-through' }}>₹{p.originalPrice}</span>
                    <span className="badge badge-green">{Math.round((1 - p.price / p.originalPrice) * 100)}% off</span>
                  </div>
                  <div className="product-card-actions">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      disabled={!p.stock}
                      onClick={() => addToCart(p)}
                    >
                      {p.stock ? '+ Add to Cart' : 'Unavailable'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
