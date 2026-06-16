import { ArrowLeft } from 'lucide-react';

const getTextImage = (text: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#161616"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-size="64" font-style="italic" fill="#e6c669" opacity="1">${text}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const EVENTS = [
  { id: 1, name: 'Wander Crew', date: 'October 12, 2026', location: 'Chennai', timeLeft: '12 Days Left' },
  { id: 2, name: 'Ramp Walk', date: 'November 5, 2026', location: 'Mumbai', timeLeft: '36 Days Left' },
  { id: 3, name: 'Corporate', date: 'December 10, 2026', location: 'Bangalore', timeLeft: '2 Months Left' },
  { id: 4, name: 'Beauty Contests', date: 'January 15, 2027', location: 'Delhi', timeLeft: '3 Months Left' },
];

export default function UpcomingEvents({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="pp-page" style={{ padding: '80px 40px', minHeight: '100vh', background: '#050505' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <button
          onClick={() => onNavigate('home')}
          className="pp-split-back-btn"
          style={{ position: 'absolute', top: '40px', left: '40px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        <p className="pp-section-tag" style={{ textAlign: 'center', marginTop: '0' }}>✦ Join Us</p>
        <h2 className="pp-section-title" style={{ textAlign: 'center' }}>Upcoming <span className="pp-gold-text">Events</span></h2>
        <div className="pp-divider" style={{ marginBottom: '48px', justifyContent: 'center' }}>
          <div className="pp-divider-line"></div>
          <span className="pp-divider-star">✦</span>
          <div className="pp-divider-line"></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
          {EVENTS.map(event => (
            <div key={event.id} style={{
              background: '#0a0a0a',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(201,168,76,0.15)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{
                height: '240px',
                backgroundImage: `url("${getTextImage(event.name)}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderBottom: '1px solid rgba(201,168,76,0.1)'
              }}></div>

              <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ color: '#c9a84c', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>{event.date}</div>
                    <div style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{event.timeLeft}</div>
                  </div>
                  <h3 style={{ fontSize: '24px', fontFamily: "'Cormorant Garamond', serif", marginBottom: '8px', color: '#fff' }}>{event.name}</h3>
                  <div style={{ color: '#888', fontSize: '14px', marginBottom: '24px' }}>{event.location}</div>
                </div>

                <button className="pp-btn-primary" style={{ width: '100%', padding: '16px' }} onClick={() => onNavigate('consultation')}>
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
