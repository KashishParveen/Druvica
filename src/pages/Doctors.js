import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { doctors, specialties, timeSlots } from '../data/mockData';

export default function Doctors() {
  const { addToast } = useApp();
  const [specialty, setSpecialty] = useState('All');
  const [search, setSearch] = useState('');
  const [booking, setBooking] = useState(null); // doctor being booked
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [consultType, setConsultType] = useState('video');
  const [confirmed, setConfirmed] = useState(false);

  const filtered = doctors.filter(d => {
    const matchSpec = specialty === 'All' || d.specialty === specialty;
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase());
    return matchSpec && matchSearch;
  });

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot) { addToast('Please pick a date and time', 'error'); return; }
    setConfirmed(true);
    addToast(`Appointment booked with ${booking.name} 🎉`);
  };

  // Min date = today
  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];

  if (confirmed && booking) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', maxWidth: 520 }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>✅</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--deep)', marginBottom: 12, letterSpacing: '-0.5px' }}>
            Appointment Confirmed!
          </h2>
          <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '28px', marginBottom: 28, textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>{booking.avatar}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)' }}>{booking.name}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{booking.specialty}</div>
              </div>
            </div>
            {[['📅 Date', selectedDate], ['🕐 Time', selectedSlot], ['💬 Mode', consultType === 'video' ? 'Video Call' : 'Chat'], ['💰 Fee', `₹${booking.fee}`]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '0.92rem', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--muted)' }}>{k}</span>
                <span style={{ fontWeight: 600, color: 'var(--deep)' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => { setConfirmed(false); setBooking(null); setSelectedDate(''); setSelectedSlot(''); }}>Book Another</button>
            <a href="/" className="btn btn-outline">Back to Home</a>
          </div>
        </div>
      </div>
    );
  }

  if (booking) {
    return (
      <div>
        <div className="page-hero">
          <div className="page-hero-content">
            <h1>📅 Book Appointment</h1>
            <p>Schedule a consultation with {booking.name}</p>
          </div>
        </div>
        <div className="container" style={{ padding: '40px 24px', maxWidth: 720 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setBooking(null)} style={{ marginBottom: 24 }}>← Back to Doctors</button>

          {/* Doctor info */}
          <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 24, marginBottom: 24, display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #e8f4f8, #d1ecf1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.4rem', flexShrink: 0 }}>{booking.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--deep)' }}>{booking.name}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: 4 }}>{booking.specialty} · {booking.experience} exp.</div>
              <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
                <span style={{ color: '#f4a261' }}>{'★'.repeat(5)}</span>
                <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{booking.rating} · {booking.reviews} reviews</span>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--ocean)' }}>₹{booking.fee}</div>
          </div>

          <form onSubmit={handleBook}>
            <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Consultation type */}
              <div className="form-group">
                <label className="form-label">Consultation Type</label>
                <div style={{ display: 'flex', gap: 12 }}>
                  {[['video', '📹 Video Call'], ['chat', '💬 Chat']].map(([val, label]) => (
                    <label key={val} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px', border: `2px solid ${consultType === val ? 'var(--ocean)' : 'var(--border)'}`, borderRadius: 'var(--radius-sm)', cursor: 'pointer', background: consultType === val ? 'rgba(11,79,108,0.05)' : 'white', transition: 'all 0.2s' }}>
                      <input type="radio" name="consult" value={val} checked={consultType === val} onChange={() => setConsultType(val)} style={{ accentColor: 'var(--ocean)' }} />
                      <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Date picker */}
              <div className="form-group">
                <label className="form-label">Select Date</label>
                <input type="date" className="form-input" min={today} max={maxDate} value={selectedDate} onChange={e => { setSelectedDate(e.target.value); setSelectedSlot(''); }} style={{ maxWidth: 240 }} required />
              </div>

              {/* Time slots */}
              {selectedDate && (
                <div className="form-group">
                  <label className="form-label">Select Time Slot</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {timeSlots.map(slot => {
                      const isSelected = selectedSlot === slot;
                      // Simulate some unavailable slots
                      const unavailable = ['9:30 AM', '11:00 AM', '3:30 PM'].includes(slot);
                      return (
                        <button type="button" key={slot} disabled={unavailable}
                          onClick={() => setSelectedSlot(slot)}
                          style={{
                            padding: '8px 16px', borderRadius: 8,
                            border: `1.5px solid ${isSelected ? 'var(--ocean)' : unavailable ? '#eee' : 'var(--border)'}`,
                            background: isSelected ? 'var(--ocean)' : unavailable ? '#f5f5f5' : 'white',
                            color: isSelected ? 'white' : unavailable ? '#ccc' : 'var(--text)',
                            cursor: unavailable ? 'not-allowed' : 'pointer',
                            fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 500,
                            transition: 'all 0.2s',
                          }}>
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: '0.8rem', color: 'var(--muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--ocean)', display: 'inline-block' }}></span> Selected</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: '#f5f5f5', border: '1px solid #eee', display: 'inline-block' }}></span> Booked</span>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-lg" style={{ justifyContent: 'center' }} disabled={!selectedDate || !selectedSlot}>
                Confirm Appointment — ₹{booking.fee}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero">
        <div className="page-hero-content">
          <h1>👨‍⚕️ Our Doctors</h1>
          <p>Consult certified specialists online via video or chat</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        {/* Search & filter */}
        <div style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: '20px 24px', marginBottom: 28, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: '1 1 240px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}>🔍</span>
            <input className="form-input" placeholder="Search doctors or specialties..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 42 }} />
          </div>
          <select className="form-select" style={{ flex: '0 1 220px' }} value={specialty} onChange={e => setSpecialty(e.target.value)}>
            {specialties.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Specialty pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {specialties.map(s => (
            <button key={s} onClick={() => setSpecialty(s)}
              style={{
                padding: '8px 18px', borderRadius: 20, border: '1.5px solid',
                borderColor: specialty === s ? 'var(--ocean)' : 'var(--border)',
                background: specialty === s ? 'var(--ocean)' : 'white',
                color: specialty === s ? 'white' : 'var(--muted)',
                fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
              }}>{s}</button>
          ))}
        </div>

        <div className="grid grid-3">
          {filtered.map(d => (
            <div key={d.id} style={{ background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 24, transition: 'all 0.3s', display: 'flex', flexDirection: 'column', gap: 16 }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = ''; }}>

              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{
                  width: 60, height: 60, borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #e8f4f8, #d1ecf1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem',
                  position: 'relative',
                }}>
                  {d.avatar}
                  <span style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: 14, height: 14, borderRadius: '50%',
                    background: d.available ? 'var(--mint)' : '#ccc',
                    border: '2px solid white',
                  }} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--deep)', fontSize: '1rem' }}>{d.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{d.specialty}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginTop: 2 }}>{d.experience} exp.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <span className="badge badge-teal">⭐ {d.rating}</span>
                <span className="badge badge-green">{d.reviews} reviews</span>
                <span className={`badge ${d.available ? 'badge-green' : 'badge-orange'}`}>{d.available ? '🟢 Online' : '🔴 Busy'}</span>
              </div>

              <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                🗣 {d.languages.join(', ')}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--ocean)' }}>₹{d.fee}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>per consultation</div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => setBooking(d)}>
                  Book Now
                </button>
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--muted)', background: 'var(--cream)', borderRadius: 8, padding: '8px 12px' }}>
                📅 Next: <strong style={{ color: 'var(--ocean)' }}>{d.nextSlot}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
