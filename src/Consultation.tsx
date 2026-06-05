import React from 'react';
import { ArrowLeft, Calendar, Mail, User, Phone, MessageSquare } from 'lucide-react';
import royalWeddingImg from './assets/royal_wedding.png'; 

export default function Consultation({ onNavigate }: { onNavigate: (page: 'home' | 'packages' | 'consultation') => void }) {
  return (
    <div className="pp-page pp-split-page">
      <div className="pp-split-left" style={{ backgroundImage: `url(${royalWeddingImg})` }}>
        <div className="pp-split-overlay"></div>
        <button 
          onClick={() => onNavigate('home')} 
          className="pp-split-back-btn"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>
        
        <div className="pp-split-content">
          <div className="pp-split-logo">PLENTY POV</div>
          <div>
            <h1 className="pp-split-title">
              Your Vision.<br/><span className="pp-gold-text">Our Masterpiece.</span>
            </h1>
            <p className="pp-split-desc">
              We orchestrate moments of breathtaking elegance. Connect with our expert planners to begin your journey.
            </p>
          </div>
        </div>
      </div>

      <div className="pp-split-right">
        <div className="pp-consult-form-wrap">
          <h2 className="pp-section-title pp-split-form-title">Book a <span className="pp-gold-text">Consultation</span></h2>
          <p className="pp-hero-sub pp-split-form-sub">Let's discuss your dream event over a virtual coffee.</p>
          
          <form className="pp-form" onSubmit={(e) => e.preventDefault()}>
            <div className="pp-form-row">
              <div className="pp-form-group">
                <label><User size={14} /> Full Name</label>
                <input type="text" placeholder="Eleanor Vance" required />
              </div>
              <div className="pp-form-group">
                <label><Phone size={14} /> Phone Number</label>
                <input type="tel" placeholder="+1 (555) 000-0000" />
              </div>
            </div>
            
            <div className="pp-form-group">
              <label><Mail size={14} /> Email Address</label>
              <input type="email" placeholder="eleanor@example.com" required />
            </div>

            <div className="pp-form-row">
              <div className="pp-form-group">
                <label><Calendar size={14} /> Event Date</label>
                <input type="date" />
              </div>
              <div className="pp-form-group">
                <label>Event Type</label>
                <select>
                  <option>Wedding Ceremony</option>
                  <option>Corporate Gala</option>
                  <option>Private Birthday</option>
                  <option>Theme Decor Only</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="pp-form-group">
              <label><MessageSquare size={14} /> Vision & Details</label>
              <textarea rows={4} placeholder="Guest count, preferred themes, location..." required></textarea>
            </div>

            <button type="submit" className="pp-btn-primary" style={{ width: '100%', marginTop: '16px', padding: '20px' }}>Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  );
}
