import React from 'react';
import { Mail, Phone, MapPin, Twitter, Facebook, Linkedin, Instagram, Trophy, Star, Target, Zap } from 'lucide-react';
import './Pages.css';

export const SupportPage = () => {
  const achievements = [
    { title: '1M+ Orders', desc: 'Processed securely', icon: <Trophy size={20} color="#fff"/>, color: '#4F46E5', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=300' },
    { title: 'Top Rated UI', desc: 'Award winning design', icon: <Star size={20} color="#fff"/>, color: '#F59E0B', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300' },
    { title: 'Global Reach', desc: 'Customers in 120+', icon: <Target size={20} color="#fff"/>, color: '#10B981', img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=300' },
    { title: 'Blazing Fast', desc: '99.9% API uptime', icon: <Zap size={20} color="#fff"/>, color: '#EF4444', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=300' },
  ];

  return (
    <div className="page-layout">
      <div className="page-header">
        <h1 className="page-title">Help & Support</h1>
      </div>

      <div className="support-grid">
        <div className="widget-card contact-card">
          <h3 style={{marginBottom: '8px'}}>Contact Desk</h3>
          <p className="text-muted">Need help? Reach out to our 24/7 support team.</p>
          
          <div className="contact-info">
            <div className="contact-item"><Mail size={18} color="var(--accent-blue)"/> support@shopeers.com</div>
            <div className="contact-item"><Phone size={18} color="var(--accent-blue)"/> +1 (800) 123-4567</div>
            <div className="contact-item"><MapPin size={18} color="var(--accent-blue)"/> 123 Commerce St, SF, CA</div>
          </div>

          <h4 style={{marginTop: '32px', marginBottom: '16px', color: 'var(--text-primary)'}}>Connect With Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon"><Twitter size={18}/></a>
            <a href="#" className="social-icon"><Facebook size={18}/></a>
            <a href="#" className="social-icon"><Linkedin size={18}/></a>
            <a href="#" className="social-icon"><Instagram size={18}/></a>
          </div>
        </div>

        <div className="widget-card support-form">
          <h3 style={{marginBottom: '16px'}}>Send a Message</h3>
          <div className="form-group">
            <label>Subject Topic</label>
            <input type="text" className="form-input" placeholder="How can we help?" />
          </div>
          <div className="form-group">
            <label>Message Content</label>
            <textarea className="form-input" rows="4" placeholder="Describe your issue in detail..."></textarea>
          </div>
          <button className="btn-primary" style={{marginTop: '8px', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer'}} onClick={() => alert("Message sent successfully!")}>Submit Ticket</button>
        </div>
      </div>

      <div className="achievements-section" style={{marginTop: '32px'}}>
        <h2 style={{fontSize: '20px', marginBottom: '20px', color: 'var(--text-primary)'}}>Platform Achievements Spotlight</h2>
        <div className="achievements-carousel">
          {achievements.map((item, idx) => (
            <div className="achievement-card" key={idx}>
              <div className="achievement-bg" style={{ backgroundImage: `url(${item.img})` }}></div>
              <div className="achievement-overlay"></div>
              <div className="achievement-content">
                <div className="achievement-icon" style={{ background: item.color }}>
                  {item.icon}
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
