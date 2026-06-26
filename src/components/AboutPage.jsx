import { useState, useEffect } from 'react';
import { Heart, Users, Shield, Award, CheckCircle2, Star, Sparkles, Smile } from 'lucide-react';

function StatCounter({ target, suffix = "+", label, color }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target, 10);
    if (start === end) return;

    let totalDuration = 1200; // 1.2s
    let incrementTime = Math.max(Math.floor(totalDuration / end), 25);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / 30);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div style={{
      textAlign: 'center',
      padding: '24px',
      background: '#ffffff',
      borderRadius: '20px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.01)',
      border: '2px solid #F3F4F6',
      transition: 'transform 0.3s ease'
    }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <h3 style={{
        fontFamily: "'Fredoka', sans-serif",
        fontSize: '2.5rem',
        color: color,
        margin: '0 0 4px 0',
        fontWeight: '800'
      }}>
        {count}{suffix}
      </h3>
      <p style={{
        fontSize: '0.9rem',
        color: 'var(--text-muted)',
        fontWeight: '750',
        margin: 0,
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }}>
        {label}
      </p>
    </div>
  );
}

export default function AboutPage() {
  const values = [
    {
      title: 'Nurturing Educators',
      desc: 'Our teachers hold certifications in child development and handle every child with empathy, patience, and care.',
      icon: <Heart size={28} />,
      bg: 'var(--red-light)',
      color: 'var(--red)'
    },
    {
      title: 'Creative Curriculum',
      desc: 'Integrating music, clay crafting, drawing, and theater to cultivate emotional intelligence and discovery.',
      icon: <Users size={28} />,
      bg: 'var(--blue-light)',
      color: 'var(--secondary)'
    },
    {
      title: 'STEM Laboratories',
      desc: 'Early introduction to nature studies, spatial puzzle solving, logic blocks, and seed planting workshops.',
      icon: <Sparkles size={28} />,
      bg: 'var(--purple-light)',
      color: 'var(--purple)'
    },
    {
      title: 'Zero-Harm Security',
      desc: 'Rigorous security check-ins, fully padded playroom walls, soft safety floors, and GPS-enabled school buses.',
      icon: <Shield size={28} />,
      bg: 'var(--green-light)',
      color: 'var(--green)'
    }
  ];

  return (
    <div style={{ backgroundColor: '#fffdfb' }} className="animate-fade-in">
      
      {/* Intro Header Section */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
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
              WHO WE ARE
            </span>
            <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '2.5rem', fontWeight: 800, color: '#1F2937', margin: '0 0 1.5rem 0' }}>
              Welcome to R Play School
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.7', margin: 0, fontWeight: '600' }}>
              At R Play School, we deliver exceptional early-childhood learning experiences designed around your child's natural curiosity. For over a decade, we have combined play-centered pedagogy with safe, state-of-the-art facilities to help our tiny stars grow, learn, and excel.
            </p>
          </div>
        </div>
      </section>

      {/* Auto-Incrementing Stats section */}
      <section style={{ padding: '2rem 0', backgroundColor: '#fffdfb' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            <StatCounter target="1500" label="Happy Kids Enrolled" color="var(--pink)" />
            <StatCounter target="40" label="Qualified Teachers" color="var(--green)" />
            <StatCounter target="12" label="Modern Campuses" color="var(--primary)" />
            <StatCounter target="15" label="Years of Joy" color="var(--yellow)" />
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="section-padding" style={{ backgroundColor: '#ffffff' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{
            background: 'var(--purple-light)',
            color: 'var(--purple)',
            fontSize: '13px',
            fontWeight: '800',
            padding: '6px 16px',
            borderRadius: '20px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            display: 'inline-block',
            marginBottom: '16px'
          }}>
            OUR CORE VALUES
          </span>
          <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '2.25rem', fontWeight: 800, color: '#1F2937', margin: '0 0 3.5rem 0' }}>
            What Guides Us Everyday
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {values.map((v, i) => (
              <div 
                key={i} 
                style={{
                  background: '#ffffff',
                  border: '2px solid #F3F4F6',
                  borderRadius: '24px',
                  padding: '2rem',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.01)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = 'rgba(46, 49, 146, 0.15)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.02)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#F3F4F6';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.01)';
                }}
              >
                <div style={{
                  background: v.bg,
                  color: v.color,
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem'
                }}>
                  {v.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: '1.2rem',
                  color: '#1F2937',
                  margin: '0 0 0.5rem 0',
                  fontWeight: '700'
                }}>
                  {v.title}
                </h3>
                <p style={{
                  fontSize: '14.5px',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Info Left-Right Split */}
      <section className="section-padding" style={{ backgroundColor: '#fffdfb', borderTop: '2px solid #F3F4F6' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}>
            {/* Left Column: Visual List */}
            <div style={{ textAlign: 'left' }}>
              <span style={{
                background: 'var(--green-light)',
                color: 'var(--green)',
                fontSize: '13px',
                fontWeight: '800',
                padding: '6px 16px',
                borderRadius: '20px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                display: 'inline-block',
                marginBottom: '16px'
              }}>
                STATE-OF-THE-ART
              </span>

              <h2 style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: '2.25rem',
                color: '#1F2937',
                margin: '0 0 1.25rem 0',
                fontWeight: '800',
                lineHeight: '1.25'
              }}>
                Premium Preschool Infrastructure
              </h2>
              
              <p style={{
                fontSize: '15px',
                color: 'var(--text-muted)',
                lineHeight: '1.6',
                marginBottom: '2rem',
                fontWeight: '600'
              }}>
                Our campuses are fully certified and equipped to handle toddler daycare, active physical play, creative arts workshops, and school transport logistics.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  'Anti-Injury Padded Playroom Walls',
                  'Organic Cooked Lunch Program',
                  'Fully Equipped Music & Stage Studio',
                  'Air-Conditioned Smart Classrooms',
                  'GPS Real-Time Location Transport Fleet'
                ].map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Smile size={18} color="var(--primary)" />
                    <span style={{ fontSize: '14.5px', fontWeight: 700, color: '#4B5563' }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Achievements Cards */}
            <div style={{
              background: '#ffffff',
              border: '2px solid #F3F4F6',
              borderRadius: '24px',
              padding: '2.5rem',
              boxShadow: '0 10px 30px rgba(0,0,0,0.01)',
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ background: 'var(--primary-light)', padding: '12px', borderRadius: '12px', color: 'var(--primary)', display: 'flex' }}>
                  <Award size={24} />
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Fredoka', sans-serif", margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 700, color: '#1F2937' }}>
                    Award-Winning Curriculums
                  </h4>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    Recognized as the leading neighborhood preschool chain for early childhood development.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ background: 'var(--green-light)', padding: '12px', borderRadius: '12px', color: 'var(--green)', display: 'flex' }}>
                  <Star size={24} />
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Fredoka', sans-serif", margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 700, color: '#1F2937' }}>
                    Certified Nurturing Staff
                  </h4>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    All teachers hold official early learning certifications and undergo routine child safety audits.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ background: 'var(--purple-light)', padding: '12px', borderRadius: '12px', color: 'var(--purple)', display: 'flex' }}>
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Fredoka', sans-serif", margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 700, color: '#1F2937' }}>
                    Parent Satisfaction (99.4%)
                  </h4>
                  <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    Highly rated by local families for child safety, early phonics growth, and responsive communications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
