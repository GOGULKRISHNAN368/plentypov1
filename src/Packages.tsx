import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function Packages({ onNavigate }: { onNavigate: (page: 'home' | 'packages') => void }) {
  const packages = [
    {
      name: 'The Essential',
      price: 'Starting at $5,000',
      desc: 'Perfect for intimate gatherings and private parties. A seamless, stress-free experience.',
      features: ['Venue Sourcing & Booking', 'Basic Thematic Decor', 'Catering Coordination', 'On-site Event Manager (4 hrs)'],
      popular: false
    },
    {
      name: 'The Signature',
      price: 'Starting at $15,000',
      desc: 'Our most sought-after package for weddings and corporate galas. Comprehensive and luxurious.',
      features: ['Full Venue Transformation', 'Premium Floral & Lighting', 'Custom Entertainment Lineup', 'Full-Day Event Coordination', 'Photography & Videography'],
      popular: true
    },
    {
      name: 'The Bespoke',
      price: 'Custom Pricing',
      desc: 'An unparalleled, limitless experience. We build your wildest dreams from the ground up.',
      features: ['Exclusive Destination Planning', 'Celebrity Talent Booking', 'Immersive 3D Stage Designs', 'Multi-day Itinerary Management', 'VIP Concierge Services'],
      popular: false
    }
  ];

  return (
    <div className="pp-page">
      <nav className="pp-nav" style={{ justifyContent: 'space-between' }}>
        <div className="pp-nav-logo pp-gold-text" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>PLENTY POV</div>
        <div 
          onClick={() => onNavigate('home')} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            color: '#c9a84c', 
            cursor: 'pointer', 
            fontSize: '12px', 
            letterSpacing: '2px', 
            textTransform: 'uppercase',
            fontWeight: 600,
            transition: '0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
          onMouseOut={(e) => e.currentTarget.style.color = '#c9a84c'}
        >
          <ArrowLeft size={16} /> BACK TO HOME
        </div>
      </nav>

      <section className="pp-packages-hero" style={{ padding: '40px 40px', minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p className="pp-section-tag">✦ Transparent Pricing</p>
        <h1 className="pp-section-title" style={{ textAlign: 'center', marginBottom: '16px' }}>Curated <span className="pp-gold-text">Packages</span></h1>
        <p className="pp-hero-sub" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 60px' }}>
          Tailored experiences for every scale. Choose a foundational tier or let us craft a completely custom journey.
        </p>

        <div className="pp-packages-grid">
          {packages.map((pkg, i) => (
            <div key={i} className={`pp-package-card ${pkg.popular ? 'popular' : ''}`}>
              {pkg.popular && <div className="pp-package-badge">Most Requested</div>}
              <h3 className="pp-package-name">{pkg.name}</h3>
              <div className="pp-package-price">{pkg.price}</div>
              <p className="pp-package-desc">{pkg.desc}</p>
              <div className="pp-package-divider"></div>
              <div className="pp-package-features">
                {pkg.features.map((feature, j) => (
                  <div key={j} className="pp-package-feature">
                    <span className="pp-gold-text" style={{ fontSize: '10px' }}>✦</span> {feature}
                  </div>
                ))}
              </div>
              <button className={pkg.popular ? 'pp-btn-primary' : 'pp-btn-outline'} style={{ width: '100%', marginTop: 'auto' }}>
                Inquire Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="pp-footer">
        <div className="pp-footer-logo">PLENTY POV</div>
        <div className="pp-footer-text">© 2026 Plenty POV. All Rights Reserved.</div>
      </footer>
    </div>
  );
}
