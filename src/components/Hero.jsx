import React from 'react';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { Bee, Bear, Flower } from './SVGIllustrations';

export default function Hero({ onBookClick, onClassesClick }) {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #FFFDFB 0%, #FFF7ED 50%, #E0F7FF 100%)',
      position: 'relative',
      overflow: 'hidden',
      padding: '4rem 0 6rem 0',
      borderBottom: '3px solid #FFF'
    }}>
      {/* Cartoon Animal Illustrative Decors */}
      <Bee className="top-[10%] left-[8%]" />
      <Bear />
      <Flower className="top-[12%] right-[42%]" color="var(--pink)" size={48} />
      <Flower className="bottom-[10%] left-[45%]" color="var(--yellow)" size={40} />

      {/* Soft background glow circles */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 173, 239, 0.05) 0%, transparent 70%)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(244, 63, 94, 0.04) 0%, transparent 70%)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem', alignItems: 'center' }}>
          
          {/* Left Column: Heading and CTAs */}
          <div style={{ textAlign: 'left' }}>
            {/* Admissions Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#FFF1F2',
              color: 'var(--pink)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '20px',
              border: '1.5px solid rgba(244, 63, 94, 0.15)'
            }}>
              <Sparkles size={14} />
              <span>Admissions Open 2026-27</span>
            </div>

            <h1 className="hero-title" style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: 'clamp(32px, 5vw, 56px)',
              color: 'var(--primary)',
              lineHeight: '1.1',
              fontWeight: '800',
              margin: '0 0 20px 0'
            }}>
              Every Day is an <br />
              <span style={{ color: 'var(--secondary)' }}>Adventure</span> in Learning!
            </h1>
            
            <p className="hero-subtitle" style={{
              fontSize: 'clamp(15px, 2vw, 17.5px)',
              color: 'var(--text-muted)',
              lineHeight: '1.7',
              fontWeight: '600',
              marginBottom: '30px',
              fontFamily: "'Quicksand', sans-serif"
            }}>
              Step into R Play School, where structured learning meets early child-centered play. We spark active curiosity, creative confidence, and social-emotional growth in every child.
            </p>
            
            <div className="hero-cta" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <button 
                onClick={onBookClick}
                className="btn btn-primary"
                style={{ 
                  padding: '0.85rem 1.85rem', 
                  borderRadius: '30px',
                  fontSize: '15.5px',
                  fontWeight: '800',
                  boxShadow: '0 8px 20px rgba(46, 49, 146, 0.25)'
                }}
              >
                <Calendar size={18} />
                Schedule a Visit 🏫
              </button>
              
              <button 
                onClick={onClassesClick}
                className="btn btn-outline"
                style={{ 
                  padding: '0.85rem 1.85rem', 
                  borderRadius: '30px', 
                  fontSize: '15.5px',
                  fontWeight: '800',
                  border: '2.5px solid var(--primary)'
                }}
              >
                Explore Our Classes
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Right Column: Kindergarten Portrait Graphic with Concentric Background Circle Details */}
          <div className="doctor-graphic-wrapper" style={{ position: 'relative', width: '100%', maxWidth: '460px', margin: '0 auto' }}>
            {/* Concentric light blue circular background */}
            <div className="doctor-circle-bg" style={{
              background: 'radial-gradient(circle, rgba(0, 173, 239, 0.12) 0%, rgba(251, 176, 64, 0.04) 70%, transparent 100%)'
            }}></div>
            
            {/* Concentric border ring */}
            <div className="doctor-inner-circle" style={{ border: '2px dashed rgba(46, 49, 146, 0.18)' }}></div>
            
            {/* Dots grid design */}
            <div className="doctor-dots-decorator" style={{ backgroundImage: 'radial-gradient(var(--pink) 2px, transparent 2px)', backgroundSize: '18px 18px', opacity: 0.6 }}></div>
            
            {/* Playful Floating card */}
            <div style={{
              position: 'absolute',
              top: '15%',
              right: '-10px',
              background: '#FFF',
              padding: '12px 18px',
              borderRadius: '20px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.06)',
              border: '2px solid #F3F4F6',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              animation: 'beeHover 6s ease-in-out infinite'
            }}>
              <span style={{ fontSize: '24px' }}>🎨</span>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '800', fontSize: '13px', color: '#1F2937' }}>Creative Focus</span>
                <span style={{ fontSize: '11px', color: '#6B7280', fontWeight: '700' }}>Art, Music & Clay</span>
              </div>
            </div>

            {/* School Kid Image */}
            <img 
              src="/assets/kindergarten.png" 
              alt="Happy Preschool Kid in Class" 
              className="doctor-image" 
              style={{
                borderRadius: '40px',
                border: '6px solid #FFF',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.06)',
                transform: 'rotate(-2deg)'
              }}
            />
          </div>

        </div>
      </div>
    </header>
  );
}
