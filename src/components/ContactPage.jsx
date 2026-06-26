import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Calendar, CheckCircle, Send } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'general',
        message: ''
      });
    }, 1200);
  };

  return (
    <div style={{ backgroundColor: '#fffdfb', padding: '5rem 0', minHeight: '80vh', fontFamily: "'Quicksand', sans-serif" }} className="animate-fade-in">
      <div className="container">
        
        {/* Header */}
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
            GET IN TOUCH
          </span>
          <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '2.5rem', fontWeight: 800, color: '#1F2937', margin: '0 0 0.5rem 0' }}>
            Connect With Our Admission Team
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', margin: 0, fontWeight: '600' }}>
            Reach out for general admissions, fee structures, program schedules, or to book a physical campus visit.
          </p>
          <div className="section-underline" style={{ marginTop: '1.5rem', width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto' }}></div>
        </div>

        {/* Contact Info Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3.5rem'
        }}>
          {[
            { title: 'Call Admissions', val: '+1 (800) R-PLAY-KIDS', sub: 'Mon-Sat, 8 AM - 6 PM', icon: <Phone size={22} />, color: 'var(--primary)', bg: 'var(--primary-light)' },
            { title: 'Email Address', val: 'hello@rplayschool.com', sub: 'Response within 12 hours', icon: <Mail size={22} />, color: 'var(--pink)', bg: 'var(--pink-light)' },
            { title: 'Our Address', val: '123 Sunshine Lane, Kids City', sub: 'Safe drop zones & ample parking', icon: <MapPin size={22} />, color: 'var(--green)', bg: 'var(--green-light)' },
            { title: 'School Hours', val: 'Mon-Fri: 8:00 AM - 4:00 PM', sub: 'Saturday Playgroup: 9 AM - 1 PM', icon: <Clock size={22} />, color: 'var(--yellow)', bg: 'var(--yellow-light)' }
          ].map((c, i) => (
            <div key={i} style={{
              background: '#ffffff',
              border: '2px solid #F3F4F6',
              borderRadius: '24px',
              padding: '1.75rem',
              textAlign: 'center',
              boxShadow: '0 8px 20px rgba(0,0,0,0.01)'
            }}>
              <div style={{
                background: c.bg,
                color: c.color,
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}>
                {c.icon}
              </div>
              <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 800 }}>
                {c.title}
              </h4>
              <p style={{ margin: '0 0 0.25rem 0', fontSize: '16px', fontWeight: '800', color: '#1F2937' }}>
                {c.val}
              </p>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>
                {c.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Layout split: Form vs Map */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          alignItems: 'stretch'
        }}>
          {/* Form Container */}
          <div style={{
            background: '#ffffff',
            border: '2px solid #F3F4F6',
            borderRadius: '24px',
            padding: '2.5rem',
            boxShadow: '0 8px 25px rgba(0,0,0,0.01)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{
                  background: 'var(--green-light)',
                  color: 'var(--green)',
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem auto',
                  boxShadow: '0 8px 16px rgba(16, 185, 129, 0.1)'
                }}>
                  <CheckCircle size={32} strokeWidth={2.5} />
                </div>
                <h3 style={{ fontSize: '1.5rem', color: '#1F2937', margin: '0 0 0.5rem 0', fontWeight: '800', fontFamily: "'Fredoka', sans-serif" }}>
                  Message Sent Successfully!
                </h3>
                <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem', fontWeight: '600' }}>
                  Thank you for contacting R Play School. An admissions manager will review your submission and email or call you back shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn btn-primary"
                  style={{ padding: '0.75rem 2rem', borderRadius: '25px', fontWeight: '800' }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left' }}>
                <h3 style={{ fontSize: '20px', color: '#1F2937', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontFamily: "'Fredoka', sans-serif" }}>
                  <Calendar size={22} color="var(--primary)" />
                  <span>Send Us a Message</span>
                </h3>

                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: '750', color: '#1F2937', marginBottom: '0.5rem' }}>Parent Full Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter parent's full name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    style={inputStyle}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13.5px', fontWeight: '750', color: '#1F2937', marginBottom: '0.5rem' }}>Email Address *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="parent@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13.5px', fontWeight: '750', color: '#1F2937', marginBottom: '0.5rem' }}>Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (555) 000-0000" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: '750', color: '#1F2937', marginBottom: '0.5rem' }}>Program of Interest</label>
                  <select 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    style={inputStyle}
                  >
                    <option value="general">General Admissions Inquiry</option>
                    <option value="classes">Pre-K & Kindergarten Programs</option>
                    <option value="daycare">Childcare & After School Care</option>
                    <option value="feedback">Feedback & Suggestions</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13.5px', fontWeight: '750', color: '#1F2937', marginBottom: '0.5rem' }}>Your Message</label>
                  <textarea 
                    rows="4" 
                    required
                    placeholder="How can our school admissions team help you today?" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    style={{ ...inputStyle, resize: 'none', borderRadius: '12px' }}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem',
                    borderRadius: '25px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: '0.5rem',
                    fontWeight: '800'
                  }}
                >
                  {loading ? (
                    <div className="spinner" style={{ width: '20px', height: '20px', border: '2px solid #FFF', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Stylized Vector Map representation */}
          <div style={{
            background: 'var(--primary-light)',
            borderRadius: '24px',
            padding: '2rem',
            border: '2px solid rgba(46, 49, 146, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Map Background grid & drawings */}
            <svg width="100%" height="320" viewBox="0 0 400 320" style={{ overflow: 'visible' }}>
              {/* Roads */}
              <rect x="0" y="140" width="400" height="40" fill="#e2e8f0" />
              <rect x="180" y="0" width="40" height="320" fill="#e2e8f0" />
              {/* Road markings */}
              <line x1="0" y1="160" x2="400" y2="160" stroke="#ffffff" strokeWidth="2" strokeDasharray="8 8" />
              <line x1="200" y1="0" x2="200" y2="320" stroke="#ffffff" strokeWidth="2" strokeDasharray="8 8" />

              {/* Park */}
              <rect x="20" y="20" width="140" height="100" rx="12" fill="#dcfce7" stroke="#bbf7d0" strokeWidth="1.5" />
              <text x="90" y="72" textAnchor="middle" fill="#15803d" fontWeight="800" fontSize="12" fontFamily="'Quicksand', sans-serif">Central Park 🌳</text>

              {/* Residential Block */}
              <rect x="240" y="200" width="140" height="100" rx="12" fill="#fef3c7" stroke="#fde68a" strokeWidth="1.5" />
              <text x="310" y="252" textAnchor="middle" fill="#d97706" fontWeight="800" fontSize="12" fontFamily="'Quicksand', sans-serif">Shopping Center</text>

              {/* R Play School Campus */}
              <rect x="240" y="20" width="140" height="100" rx="16" fill="#ffffff" stroke="var(--primary)" strokeWidth="3" />
              
              {/* School building inside map */}
              <g transform="translate(290, 42)">
                <rect x="10" y="20" width="30" height="25" fill="var(--primary-light)" rx="4" />
                {/* Book icon shape inside building */}
                <path d="M16 23 L24 23 L24 33 L16 33 Z M24 23 L32 23 L32 33 L24 33 Z" fill="none" stroke="var(--primary)" strokeWidth="1.8" />
              </g>
              <text x="310" y="102" textAnchor="middle" fill="var(--primary)" fontWeight="900" fontSize="10.5" fontFamily="'Fredoka', sans-serif">R PLAY SCHOOL 🏫</text>

              {/* Location Pin on Clinic */}
              <g transform="translate(310, 48)">
                <path d="M 0 0 C -5 -5 -8 -10 -8 -15 C -8 -20 -5 -23 0 -23 C 5 -23 8 -20 8 -15 C 8 -10 5 -5 0 0 Z" fill="#ed1c24" stroke="#ffffff" strokeWidth="1" />
                <circle cx="0" cy="-15" r="3" fill="#ffffff" />
              </g>
              
              {/* Compass symbol in the corner */}
              <g transform="translate(45, 275)">
                <circle cx="0" cy="0" r="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
                <polygon points="0,-12 3,0 -3,0" fill="#ed1c24" />
                <polygon points="0,12 3,0 -3,0" fill="var(--primary)" />
                <text x="0" y="-17" textAnchor="middle" fontSize="8" fontWeight="800" fill="#64748b">N</text>
              </g>
            </svg>

            {/* Address tooltip */}
            <div style={{
              background: '#ffffff',
              border: '2px solid #F3F4F6',
              padding: '10px 16px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: '750',
              color: 'var(--text-dark)',
              marginTop: '15px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.02)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <MapPin size={14} color="var(--primary)" />
              <span>Right opposite to Central Park!</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '12px',
  border: '2px solid #E5E7EB',
  fontSize: '14.5px',
  outline: 'none',
  fontFamily: "'Quicksand', sans-serif",
  boxSizing: 'border-box',
  transition: 'border-color 0.2s',
  background: '#ffffff',
  fontWeight: '600'
};
