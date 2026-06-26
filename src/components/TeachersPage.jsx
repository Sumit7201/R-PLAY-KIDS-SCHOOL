import React from 'react';
import { Star, Calendar, Award, Sparkles, Heart, HeartHandshake, Smile, BookOpen } from 'lucide-react';

const TEACHERS = [
  {
    name: 'Miss Sarah Connor',
    role: 'Lead Kindergarten Teacher',
    experience: '9 Years Exp',
    specialty: 'Early Literacy & Sensory Play',
    bio: 'Dedicated to helping toddlers establish social readiness and phonics foundations in a fun, positive, and structured environment.',
    icon: <Smile size={20} />,
    color: '#2E3192',
    bg: '#eef0fc',
    badge: 'KINDERGARTEN',
    rating: '4.9',
    availability: 'Mon - Fri (8:30 AM - 1:30 PM)'
  },
  {
    name: 'Miss Elena Geller',
    role: 'Creative Arts Coach',
    experience: '8 Years Exp',
    specialty: 'Clay Modeling & Watercolors',
    bio: 'Passionate about crafting children\'s imaginations using sensory safety materials, puppet play, and early canvas creations.',
    icon: <Sparkles size={20} />,
    color: '#f43f5e',
    bg: '#fff1f2',
    badge: 'ART & CREATIVE',
    rating: '5.0',
    availability: 'Mon - Wed (2:00 PM - 5:00 PM)'
  },
  {
    name: 'Mr. Richard Sterling',
    role: 'Primary Prep Coordinator',
    experience: '12 Years Exp',
    specialty: 'STEM Toys & Logic Math',
    bio: 'Focuses on early patterns, math blocks, and puzzle frameworks to help older toddlers ease transition to grade schools.',
    icon: <BookOpen size={20} />,
    color: '#00ADEF',
    bg: '#e0f7ff',
    badge: 'PRIMARY PREP',
    rating: '4.8',
    availability: 'Tue - Sat (9:00 AM - 2:30 PM)'
  },
  {
    name: 'Mrs. Maya Lin',
    role: 'Child Development Advisor',
    experience: '15 Years Exp',
    specialty: 'Behavioral Psychology & Counseling',
    bio: 'Oversees the social integration of children, conducting wellness diagnostics and toddler peer integration counseling.',
    icon: <Heart size={20} />,
    color: '#f59e0b',
    bg: '#fef3c7',
    badge: 'TODDLER CARE',
    rating: '4.9',
    availability: 'Wed - Sun (9:00 AM - 4:00 PM)'
  },
  {
    name: 'Miss Sophia Vance',
    role: 'Early Language Coach',
    experience: '10 Years Exp',
    specialty: 'Reading Circles & Phonics',
    bio: 'Helps young minds develop vocabulary, speech clarity, and pronunciation via interactive story circles and puppet theater.',
    icon: <HeartHandshake size={20} />,
    color: '#524FA1',
    bg: '#f3e8ff',
    badge: 'LANGUAGE LAB',
    rating: '4.7',
    availability: 'Mon - Sat (10:00 AM - 3:00 PM)'
  },
  {
    name: 'Miss Evelyn Carter',
    role: 'Dance & Music Specialist',
    experience: '9 Years Exp',
    specialty: 'Rhythm, Instruments & Stage Play',
    bio: 'Brings musical and physical coordination to life, leading stage simulations, kids choir, and rhythm dance workshops.',
    icon: <Award size={20} />,
    color: '#10b981',
    bg: '#e6f4ea',
    badge: 'DANCE & MUSIC',
    rating: '4.9',
    availability: 'Thu - Fri (2:30 PM - 5:30 PM)'
  }
];

export default function TeachersPage({ onBookClick }) {
  return (
    <div style={{ backgroundColor: '#fffdfb', padding: '5rem 0', minHeight: '80vh', fontFamily: "'Quicksand', sans-serif" }} className="animate-fade-in">
      <div className="container">
        
        {/* Title details */}
        <div className="section-title-wrapper" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            fontSize: '13px',
            fontWeight: '800',
            padding: '6px 16px',
            borderRadius: '20px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            display: 'inline-block',
            marginBottom: '16px'
          }}>
            OUR NURTURING EDUCATORS
          </span>
          <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '2.5rem', fontWeight: 800, color: '#1F2937', margin: '0 0 0.5rem 0' }}>
            Meet Our Play School Teachers
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', margin: 0, fontWeight: '600' }}>
            Our teachers are safety-certified, passionate educators dedicated to shaping young minds with patience and love.
          </p>
          <div className="section-underline" style={{ marginTop: '1.5rem', width: '60px', height: '4px', background: 'var(--primary)' }}></div>
        </div>

        {/* Teachers Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {TEACHERS.map((doc, idx) => (
            <div 
              key={idx}
              style={{
                background: '#ffffff',
                borderRadius: '24px',
                border: '2px solid #F3F4F6',
                boxShadow: '0 8px 20px rgba(0,0,0,0.01)',
                padding: '2.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = 'rgba(46, 49, 146, 0.15)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.03)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#F3F4F6';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.01)';
              }}
            >
              {/* Badge */}
              <span style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: doc.bg,
                color: doc.color,
                fontSize: '0.75rem',
                fontWeight: '800',
                padding: '4px 12px',
                borderRadius: '20px',
                letterSpacing: '0.05em'
              }}>
                {doc.badge}
              </span>

              {/* Rating */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                alignSelf: 'flex-start',
                marginBottom: '1.25rem',
                backgroundColor: '#fef3c7',
                padding: '4px 10px',
                borderRadius: '20px'
              }}>
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#d97706' }}>
                  {doc.rating} Stars
                </span>
              </div>

              {/* Teacher Name & Role */}
              <h3 style={{
                fontSize: '22px',
                color: '#1F2937',
                margin: '0 0 0.25rem 0',
                fontWeight: '800',
                fontFamily: "'Fredoka', sans-serif"
              }}>
                {doc.name}
              </h3>
              <p style={{
                fontSize: '13px',
                color: doc.color,
                fontWeight: '800',
                textTransform: 'uppercase',
                margin: '0 0 1rem 0',
                letterSpacing: '0.05em'
              }}>
                {doc.role} • {doc.experience}
              </p>

              {/* Bio */}
              <p style={{
                fontSize: '14.5px',
                color: 'var(--text-muted)',
                lineHeight: '1.6',
                margin: '0 0 1.25rem 0',
                fontStyle: 'italic',
                fontWeight: '600'
              }}>
                "{doc.bio}"
              </p>

              {/* Specialty Tag */}
              <div style={{
                padding: '12px 16px',
                background: '#fafaf9',
                borderRadius: '16px',
                fontSize: '13.5px',
                color: '#4B5563',
                fontWeight: '600',
                marginBottom: '1.5rem',
                border: '1px solid #F3F4F6'
              }}>
                <strong style={{ color: '#1F2937' }}>Domain:</strong> {doc.specialty}
              </div>

              {/* Availability Info */}
              <div style={{
                fontSize: '13px',
                color: 'var(--text-muted)',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: '600'
              }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></span>
                <span><strong>Shift:</strong> {doc.availability}</span>
              </div>

              {/* Book Button */}
              <button 
                onClick={onBookClick}
                style={{
                  width: '100%',
                  marginTop: 'auto',
                  padding: '12px',
                  fontSize: '14px',
                  borderRadius: '25px',
                  border: `2px solid ${doc.color}`,
                  color: doc.color,
                  background: 'transparent',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = doc.color;
                  e.currentTarget.style.color = '#FFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = doc.color;
                }}
              >
                <Calendar size={14} />
                Request Meeting & Tour
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
