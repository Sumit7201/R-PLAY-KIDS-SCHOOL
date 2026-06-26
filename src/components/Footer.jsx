import React, { useState } from 'react';
import { Mail, Send, Heart, MapPin, Phone, Smile } from 'lucide-react';
import { Logo } from './SVGIllustrations';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }, 1200);
  };

  return (
    <footer style={{
      background: '#0f172a',
      borderTop: '2px solid #1e293b',
      padding: '5rem 1.5rem 2rem 1.5rem',
      color: '#94a3b8',
      fontFamily: "'Quicksand', sans-serif"
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '3rem',
        textAlign: 'left',
        marginBottom: '4rem'
      }}>
        {/* About / Logo Column */}
        <div>
          <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
            <Logo size={42} showText={false} />
            <span style={{ 
              fontWeight: 800, 
              fontSize: '1.3rem', 
              color: '#ffffff',
              letterSpacing: '-0.02em',
              fontFamily: "'Fredoka', sans-serif",
              marginLeft: '8px'
            }}>
              R PLAY <span style={{ color: '#00ADEF' }}>KIDS</span>
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem', fontWeight: '600' }}>
            Where learning meets growth and care. R Play School is dedicated to nurturing early childhood intelligence, visual creativity, and lifetime confidence.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', fontWeight: '600' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MapPin size={16} color="var(--secondary)" />
              <span>123 Sunshine Lane, Kids City</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={16} color="var(--secondary)" />
              <span>+1 (800) R-PLAY-KIDS</span>
            </div>
          </div>
        </div>

        {/* Operating Hours Column */}
        <div>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.1rem', color: '#ffffff', margin: '0 0 1.5rem 0', fontWeight: '700' }}>
            School Hours
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem', fontWeight: '600' }}>
            <li style={{ display: 'flex', justifyBetween: 'space-between', borderBottom: '1px dashed #334155', paddingBottom: '8px', justifyContent: 'space-between' }}>
              <span>Monday - Friday</span>
              <strong style={{ color: '#ffffff' }}>8:00 AM - 4:00 PM</strong>
            </li>
            <li style={{ display: 'flex', justifyBetween: 'space-between', borderBottom: '1px dashed #334155', paddingBottom: '8px', justifyContent: 'space-between' }}>
              <span>Saturday Playgroup</span>
              <strong style={{ color: '#ffffff' }}>9:00 AM - 1:00 PM</strong>
            </li>
            <li style={{ display: 'flex', justifyBetween: 'space-between', paddingBottom: '8px', justifyContent: 'space-between' }}>
              <span>Sunday</span>
              <strong style={{ color: 'var(--pink)' }}>CLOSED</strong>
            </li>
          </ul>
        </div>

        {/* Navigation Links Column */}
        <div>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.1rem', color: '#ffffff', margin: '0 0 1.5rem 0', fontWeight: '700' }}>
            Quick Links
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.9rem', fontWeight: '700' }}>
            {[
              { name: 'Home', id: 'home' },
              { name: 'About Us', id: 'about' },
              { name: 'Our Classes', id: 'classes' },
              { name: 'Campuses', id: 'campuses' },
              { name: 'Teachers', id: 'teachers' },
              { name: 'Shop/Courses', id: 'shop' },
              { name: 'Contact Us', id: 'contact' }
            ].map((link) => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate(link.id);
                }}
                style={{ textDecoration: 'none', color: '#94a3b8', transition: 'color 0.2s' }}
                onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                onMouseLeave={(e) => e.target.style.color = '#94a3b8'}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.1rem', color: '#ffffff', margin: '0 0 1.5rem 0', fontWeight: '700' }}>
            School Newsletter
          </h4>
          <p style={{ fontSize: '0.875rem', lineHeight: '1.5', marginBottom: '1.25rem', fontWeight: '600' }}>
            Subscribe to receive school updates, parenting guides, and admissions event updates.
          </p>

          <form onSubmit={handleSubscribe} style={{ position: 'relative' }}>
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading || subscribed}
              style={{
                width: '100%',
                padding: '12px 40px 12px 16px',
                borderRadius: '25px',
                border: '1.5px solid #334155',
                outline: 'none',
                fontSize: '0.9rem',
                color: '#ffffff',
                fontFamily: "'Quicksand', sans-serif",
                boxSizing: 'border-box',
                background: '#1e293b',
                fontWeight: '600'
              }} 
            />
            <button 
              type="submit"
              disabled={loading || subscribed}
              style={{
                position: 'absolute',
                right: '6px',
                top: '6px',
                bottom: '6px',
                background: 'var(--primary)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
            >
              {loading ? (
                <div style={{
                  width: '12px',
                  height: '12px',
                  border: '2px solid #ffffff',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite'
                }} />
              ) : (
                <Send size={14} />
              )}
            </button>
          </form>

          {subscribed && (
            <p style={{ color: 'var(--green)', fontSize: '0.85rem', marginTop: '8px', fontWeight: '700' }}>
              Subscribed! Thank you for joining us. ✉️
            </p>
          )}
        </div>
      </div>

      {/* Bottom copyrights */}
      <div style={{
        borderTop: '1px solid #1e293b',
        paddingTop: '1.5rem',
        textAlign: 'center',
        fontSize: '0.8rem',
        color: '#64748b',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '10px',
        maxWidth: '1200px',
        margin: '0 auto',
        fontWeight: '600'
      }}>
        <p style={{ margin: 0 }}>
          &copy; {new Date().getFullYear()} R Play School. All Rights Reserved.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: 0 }}>
          <span>Created with</span>
          <Heart size={10} fill="var(--pink)" color="var(--pink)" />
          <span>for happy childhood education</span>
        </div>
      </div>
    </footer>
  );
}
