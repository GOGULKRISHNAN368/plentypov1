import React, { useState, useEffect, useRef } from 'react';
import Packages from './Packages';
import Consultation from './Consultation';
import { Gem, Gift, Briefcase, Music, Sparkles, Camera } from 'lucide-react';
import royalWeddingImg from './assets/royal_wedding.png';
import birthdayBashImg from './assets/birthday_bash.png';
import corporateGalaImg from './assets/corporate_gala.png';
import anniversaryImg from './assets/anniversary.png';
import themeDecorImg from './assets/theme_decor.png';
import heroBgImg from './assets/hero_bg.png';
import minimalWaveBgImg from './assets/minimal_wave_bg.png';
import abstractBgImg from './assets/abstract_luxury_bg.png';
import logoImg from './assets/logo.png';

const TESTIMONIALS = [
  { quote: "Plenty POV turned our wedding into a fairytale. Every detail was flawless — the décor, the timing, the ambiance. Our guests still talk about it to this day.", author: "Priya & Arjun, Wedding 2024" },
  { quote: "The corporate gala they organized was beyond our expectations. The lighting, stage setup, and flawless execution made our brand shine.", author: "Rajesh K., Tech Summit 2025" },
  { quote: "I've never seen a birthday party with so much vibrant energy and luxury. They handled everything perfectly, letting us just enjoy the moment.", author: "Sneha M., 30th Birthday Bash" },
  { quote: "Our anniversary dinner was intimate, romantic, and breathtaking. The floral arrangements and fairy lights created an unforgettable night.", author: "Vikram & Anjali, 10th Anniversary" },
  { quote: "From the very first meeting to the final grand execution, their team showcased immense professionalism. Highly recommended for premium events.", author: "Aditya S., Corporate Launch" }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'packages' | 'consultation'>('home');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const servicesRef = useRef<HTMLDivElement>(null);

  const scrollServices = (direction: 'left' | 'right') => {
    if (servicesRef.current) {
      const scrollAmount = window.innerWidth * 0.85; // matches 85% flex basis
      servicesRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  if (currentPage === 'packages') {
    return <Packages onNavigate={setCurrentPage} />;
  }
  
  if (currentPage === 'consultation') {
    return <Consultation onNavigate={setCurrentPage} />;
  }

  return (
    <div className="pp-page">
      <nav className="pp-nav">
        <div className="pp-nav-logo pp-gold-text" style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>
          <img src={logoImg} alt="Plenty POV Logo" style={{ width: '32px', height: '32px', objectFit: 'contain', borderRadius: '50%' }} />
          PLENTY POV
        </div>
        <div className="pp-nav-links">
          <span onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Services</span>
          <span onClick={() => setCurrentPage('packages')}>Packages</span>
          <span onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}>Gallery</span>
          <span onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>About</span>
          <span onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}>Testimonials</span>
          <span onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Contact</span>
        </div>
        <button className="pp-nav-cta">Plan Your Event</button>
      </nav>

      <section className="pp-hero">
        <img
          src="https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=2000"
          alt="Pub Party Event Background"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25 }}
        />
        <div className="pp-hero-bg"></div>
        <div className="pp-hero-corner pp-hero-tl"></div>
        <div className="pp-hero-corner pp-hero-tr"></div>
        <div className="pp-hero-corner pp-hero-bl"></div>
        <div className="pp-hero-corner pp-hero-br"></div>
        <div style={{ position: 'relative' }}>
          <p className="pp-hero-tag">✦ Premium Event Experience</p>
          <h1 className="pp-hero-title">
            <span style={{ color: '#fff' }}>We Plan.</span><br />
            <span className="pp-gold-text">You Celebrate.</span>
          </h1>
          <p className="pp-hero-sub">Event Managing &nbsp;|&nbsp; Party Organising &nbsp;|&nbsp; All Memorable</p>
          <div className="pp-hero-btns">
            <button className="pp-btn-primary" onClick={() => setCurrentPage('packages')}>Explore Packages</button>
            <button className="pp-btn-outline" onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}>View Portfolio</button>
          </div>
        </div>
      </section>

      <div className="pp-stats" id="stats" style={{ position: 'relative' }}>
        <div className="pp-stats-bg-layer" style={{ backgroundImage: `url(${minimalWaveBgImg})` }}></div>
        <div className="pp-stat" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pp-stat-num">500<span style={{ fontSize: '28px', color: '#c9a84c' }}>+</span></div>
          <div className="pp-stat-label">Events Curated</div>
        </div>
        <div className="pp-stat" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pp-stat-num">12<span style={{ fontSize: '28px', color: '#c9a84c' }}>yr</span></div>
          <div className="pp-stat-label">Of Excellence</div>
        </div>
        <div className="pp-stat" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pp-stat-num">98<span style={{ fontSize: '28px', color: '#c9a84c' }}>%</span></div>
          <div className="pp-stat-label">Happy Clients</div>
        </div>
        <div className="pp-stat" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pp-stat-num">50<span style={{ fontSize: '28px', color: '#c9a84c' }}>+</span></div>
          <div className="pp-stat-label">City Presence</div>
        </div>
      </div>


      <section className="pp-services" id="services">
        <div className="pp-services-frame" style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${abstractBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08, borderRadius: '16px', pointerEvents: 'none' }}></div>

          <div style={{ position: 'relative', zIndex: 1, marginBottom: '48px', paddingTop: '16px' }}>
            <p className="pp-section-tag">✦ What We Do</p>
            <h2 className="pp-section-title">Our <span className="pp-gold-text">Signature</span> Services</h2>
            <div className="pp-divider">
              <div className="pp-divider-line"></div>
              <span className="pp-divider-star">✦</span>
              <div className="pp-divider-line"></div>
            </div>
          </div>

          <div className="pp-service-grid" ref={servicesRef} style={{ position: 'relative', zIndex: 1 }}>
            {[
              { num: '01', icon: <Gem size={36} strokeWidth={1} />, name: 'Wedding Ceremonies', desc: 'Bespoke weddings crafted with love, elegance, and every detail perfected for your forever moment.' },
              { num: '02', icon: <Gift size={36} strokeWidth={1} />, name: 'Birthday Galas', desc: 'From intimate gatherings to grand celebrations — every birthday deserves its own story.' },
              { num: '03', icon: <Briefcase size={36} strokeWidth={1} />, name: 'Corporate Events', desc: 'Conferences, launches, and galas executed with professional precision and luxurious flair.' },
              { num: '04', icon: <Music size={36} strokeWidth={1} />, name: 'Private Parties', desc: 'Exclusive private events tailored exactly to your vision, style, and occasion.' },
              { num: '05', icon: <Sparkles size={36} strokeWidth={1} />, name: 'Theme Décor', desc: 'Transforming spaces into breathtaking environments that leave every guest in awe.' },
              { num: '06', icon: <Camera size={36} strokeWidth={1} />, name: 'Full Production', desc: 'End-to-end production including photography, catering, sound, and live entertainment.' }
            ].map((service) => (
              <div key={service.num} className="pp-service-card">
                <span className="pp-service-num">{service.num}</span>
                <div className="pp-service-icon">{service.icon}</div>
                <div className="pp-service-name">{service.name}</div>
                <div className="pp-service-desc">{service.desc}</div>
              </div>
            ))}
          </div>
          <div className="pp-services-nav">
            <button onClick={() => scrollServices('left')}>&#10094;</button>
            <button onClick={() => scrollServices('right')}>&#10095;</button>
          </div>
        </div>
      </section>

      <section className="pp-gallery" id="gallery">
        <p className="pp-section-tag">✦ Our Portfolio</p>
        <h2 className="pp-section-title">Moments We've <span className="pp-gold-text">Crafted</span></h2>
        <div className="pp-divider">
          <div className="pp-divider-line"></div>
          <span className="pp-divider-star">✦</span>
          <div className="pp-divider-line"></div>
        </div>
        <div className="pp-gallery-grid">
          <div className="pp-gallery-item tall group" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={royalWeddingImg} alt="Royal Wedding" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <div className="pp-gallery-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }}>
              <div style={{ position: 'absolute', bottom: '24px', left: '24px', textAlign: 'left' }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', color: '#f5d27a', letterSpacing: '1px' }}>Royal Wedding</div>
                <div style={{ fontSize: '11px', letterSpacing: '2px', color: '#aaa', textTransform: 'uppercase' }}>Chennai, 2024</div>
              </div>
            </div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.15 }}>
              <div style={{ width: '80px', height: '80px', border: '0.5px solid #c9a84c', transform: 'rotate(45deg)' }}></div>
            </div>
            <span style={{ color: 'rgba(201,168,76,0.15)', fontSize: '64px', fontFamily: "'Cormorant Garamond', serif" }}>PP</span>
          </div>
          <div className="pp-gallery-item group" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={birthdayBashImg} alt="Birthday Bash" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <div className="pp-gallery-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%)', pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', bottom: '16px', left: '16px', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', color: '#f5d27a', textTransform: 'uppercase' }}>Birthday Bash</span>
            </div>
          </div>
          <div className="pp-gallery-item group" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={corporateGalaImg} alt="Corporate Gala" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <div className="pp-gallery-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%)', pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', bottom: '16px', left: '16px', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', color: '#f5d27a', textTransform: 'uppercase' }}>Corporate Gala</span>
            </div>
          </div>
          <div className="pp-gallery-item group" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={anniversaryImg} alt="Anniversary" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <div className="pp-gallery-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%)', pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', bottom: '16px', left: '16px', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', color: '#f5d27a', textTransform: 'uppercase' }}>Anniversary</span>
            </div>
          </div>
          <div className="pp-gallery-item group" style={{ position: 'relative', overflow: 'hidden' }}>
            <img src={themeDecorImg} alt="Theme Decor" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
            <div className="pp-gallery-overlay" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%)', pointerEvents: 'none' }}>
              <span style={{ position: 'absolute', bottom: '16px', left: '16px', fontSize: '12px', fontWeight: '600', letterSpacing: '2px', color: '#f5d27a', textTransform: 'uppercase' }}>Theme Décor</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pp-testimonial" id="testimonials">
        <p className="pp-section-tag">✦ Client Love</p>
        <h2 className="pp-section-title">What They <span className="pp-gold-text">Say</span></h2>
        <div className="pp-divider">
          <div className="pp-divider-line"></div>
          <span className="pp-divider-star">✦</span>
          <div className="pp-divider-line"></div>
        </div>
        <div style={{ fontSize: '48px', color: 'rgba(201,168,76,0.3)', fontFamily: "'Cormorant Garamond', serif", marginTop: '24px' }}>"</div>
        <div style={{ minHeight: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <p className="pp-quote" style={{ transition: 'opacity 0.5s ease-in-out' }}>{TESTIMONIALS[currentTestimonial].quote}</p>
          <p className="pp-quote-author" style={{ transition: 'opacity 0.5s ease-in-out' }}>— {TESTIMONIALS[currentTestimonial].author}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '16px' }}>
          <button
            onClick={() => setCurrentTestimonial(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
            style={{ background: 'transparent', border: 'none', color: 'rgba(201,168,76,0.6)', fontSize: '20px', cursor: 'pointer', transition: 'color 0.3s' }}
            onMouseOver={e => e.currentTarget.style.color = '#c9a84c'}
            onMouseOut={e => e.currentTarget.style.color = 'rgba(201,168,76,0.6)'}
          >
            &#10094;
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            {TESTIMONIALS.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrentTestimonial(i)}
                style={{
                  width: '8px',
                  height: '8px',
                  background: currentTestimonial === i ? '#c9a84c' : 'rgba(201,168,76,0.3)',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  transition: '0.3s'
                }}>
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrentTestimonial(prev => (prev + 1) % TESTIMONIALS.length)}
            style={{ background: 'transparent', border: 'none', color: 'rgba(201,168,76,0.6)', fontSize: '20px', cursor: 'pointer', transition: 'color 0.3s' }}
            onMouseOver={e => e.currentTarget.style.color = '#c9a84c'}
            onMouseOut={e => e.currentTarget.style.color = 'rgba(201,168,76,0.6)'}
          >
            &#10095;
          </button>
        </div>
      </section>
      <section className="pp-about" id="about">
        <div className="pp-about-container">
          <div className="pp-about-content">
            <p className="pp-section-tag" style={{ textAlign: 'left', marginBottom: '16px' }}>✦ Plenty POV</p>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '36px', fontStyle: 'italic', color: '#c9a84c', marginBottom: '24px', fontWeight: 300, lineHeight: 1.3 }}>
              "More than just an occasion. We create places to connect, capture, and celebrate."
            </h3>
            <div className="pp-divider" style={{ margin: '0 0 32px 0' }}>
              <div className="pp-divider-line" style={{ width: '40px' }}></div>
              <span className="pp-divider-star">✦</span>
            </div>
            <p className="pp-about-intro" style={{ textAlign: 'left', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', color: '#888' }}>
              Curating exceptional social, lifestyle, and professional experiences.
            </p>
            <div className="pp-focus-tags" style={{ justifyContent: 'flex-start', marginTop: '32px' }}>
              <span className="pp-focus-tag">Memorable Experiences</span>
              <span className="pp-focus-tag">Picture-Perfect</span>
              <span className="pp-focus-tag">Networking</span>
            </div>
          </div>

          <div className="pp-about-pillars">
            <div className="pp-pillar pp-pillar-img" style={{ backgroundImage: `url(${themeDecorImg})` }}>
              <div className="pp-pillar-overlay"></div>
              <h4 className="pp-pillar-title">Wander Crew</h4>
              <p className="pp-pillar-desc">Community-driven social exploration.</p>
            </div>
            <div className="pp-pillar pp-pillar-img" style={{ backgroundImage: `url(${birthdayBashImg})` }}>
              <div className="pp-pillar-overlay"></div>
              <h4 className="pp-pillar-title">Ramp Walk</h4>
              <p className="pp-pillar-desc">Fashion, music, and vibrant showcases.</p>
            </div>
            <div className="pp-pillar pp-pillar-img" style={{ backgroundImage: `url(${corporateGalaImg})` }}>
              <div className="pp-pillar-overlay"></div>
              <h4 className="pp-pillar-title">Corporate</h4>
              <p className="pp-pillar-desc">Professional, impactful brand experiences.</p>
            </div>
            <div className="pp-pillar pp-pillar-img" style={{ backgroundImage: `url(${anniversaryImg})` }}>
              <div className="pp-pillar-overlay"></div>
              <h4 className="pp-pillar-title">Beauty Contests</h4>
              <p className="pp-pillar-desc">Platforms celebrating true confidence.</p>
            </div>
          </div>
        </div>
      </section>


      <section className="pp-cta-section" style={{ padding: '80px 40px', background: 'radial-gradient(circle at 50% 120%, rgba(201,168,76,0.05), #0a0a0a 60%)' }}>
        <div className="pp-services-frame" style={{ position: 'relative', textAlign: 'center', padding: '80px 48px', margin: '0 auto', maxWidth: '1000px' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${abstractBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08, borderRadius: '16px', pointerEvents: 'none' }}></div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p className="pp-section-tag">✦ Let's Connect</p>
            <h2 className="pp-cta-title" style={{ marginBottom: '20px' }}>Ready to Create <span className="pp-gold-text">Something Unforgettable?</span></h2>
            <p className="pp-cta-sub" style={{ marginBottom: '48px', color: '#aaa', maxWidth: '600px', marginInline: 'auto' }}>
              Whether it's a grand gala or an intimate gathering, we bring your vision to life with absolute precision, creativity, and luxury.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <button className="pp-btn-primary" onClick={() => setCurrentPage('consultation')}>Book a Consultation</button>
              <button className="pp-btn-outline" onClick={() => setCurrentPage('packages')}>Explore Packages</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="pp-footer" id="contact">
        <div className="pp-footer-logo">PLENTY POV</div>
        <div className="pp-footer-text">© 2026 Plenty POV. All Rights Reserved.</div>
        <div className="pp-footer-links">
          <span>Instagram</span>
          <span>WhatsApp</span>
          <span>Privacy</span>
        </div>
      </footer>
    </div>
  );
}
