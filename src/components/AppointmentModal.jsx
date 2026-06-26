import { useState } from 'react';
import { X, Check, Calendar, ArrowRight } from 'lucide-react';

const PROGRAMS = [
  { id: 'kindergarten', name: 'Kindergarten Campus (3-4 Years)' },
  { id: 'preschool', name: 'Pre-School Program (4-5 Years)' },
  { id: 'childcare', name: 'Childcare & Playgroup (1.5-3 Years)' },
  { id: 'primary', name: 'Primary Foundation Class (5-6 Years)' },
  { id: 'school_lab', name: 'School Science Lab (4-6 Years)' }
];

export default function AppointmentModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'kindergarten',
    childAge: '3',
    date: '',
    timeSlot: 'morning',
    notes: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      program: 'kindergarten',
      childAge: '3',
      date: '',
      timeSlot: 'morning',
      notes: ''
    });
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} style={{ fontFamily: "'Quicksand', sans-serif" }}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()} style={{ borderRadius: '28px', border: '3px solid var(--primary)', maxWidth: '580px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal" style={{ background: '#F3F4F6' }}>
          <X size={20} />
        </button>

        {!isSuccess ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                marginBottom: '1rem'
              }}>
                <Calendar size={24} />
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem', fontFamily: "'Fredoka', sans-serif", color: '#1F2937' }}>Book a School Tour 🏫</h2>
              <p style={{ margin: 0, fontSize: '14.5px', color: '#6B7280', fontWeight: '600' }}>Schedule a campus visit with our admissions counselor.</p>
            </div>

            <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="name" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px' }}>Parent Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="form-control"
                  placeholder="Enter parent's full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '600' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label htmlFor="email" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="form-control"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '600' }}
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label htmlFor="phone" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="form-control"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '600' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label htmlFor="program" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Program of Interest</label>
                  <select
                    id="program"
                    name="program"
                    className="form-control"
                    value={formData.program}
                    onChange={handleInputChange}
                    style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '700' }}
                  >
                    {PROGRAMS.map(prog => (
                      <option key={prog.id} value={prog.id}>{prog.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label htmlFor="childAge" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Child's Age (Yrs)</label>
                  <input
                    type="number"
                    id="childAge"
                    name="childAge"
                    min="1.5"
                    max="6"
                    step="0.5"
                    required
                    className="form-control"
                    value={formData.childAge}
                    onChange={handleInputChange}
                    style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '700' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label htmlFor="date" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Preferred Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="form-control"
                    value={formData.date}
                    onChange={handleInputChange}
                    style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '700' }}
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label htmlFor="timeSlot" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Time Slot</label>
                  <select
                    id="timeSlot"
                    name="timeSlot"
                    className="form-control"
                    value={formData.timeSlot}
                    onChange={handleInputChange}
                    style={{ borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '700' }}
                  >
                    <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                    <option value="afternoon">Afternoon (12:00 PM - 3:00 PM)</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label htmlFor="notes" style={{ fontWeight: '750', fontSize: '13.5px', color: '#1F2937', marginBottom: '6px', display: 'block' }}>Special Requests / Notes (Optional)</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="3"
                  className="form-control"
                  placeholder="Tell us any specifics, allergies, or questions you have..."
                  value={formData.notes}
                  onChange={handleInputChange}
                  style={{ resize: 'none', borderRadius: '12px', border: '2px solid #E5E7EB', padding: '10px 14px', fontSize: '14px', fontWeight: '600' }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ width: '100%', padding: '12px', borderRadius: '25px', fontSize: '15px', fontWeight: '800' }}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner" style={{ marginRight: '8px', width: '16px', height: '16px', border: '2px solid #FFF', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', display: 'inline-block' }}></div>
                    Booking Tour Visit...
                  </>
                ) : (
                  <>
                    Book School Visit <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--green-light)',
              color: 'var(--green)',
              marginBottom: '1.5rem',
              boxShadow: '0 8px 16px rgba(16, 185, 129, 0.15)'
            }}>
              <Check size={32} strokeWidth={3} />
            </div>
            
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', fontFamily: "'Fredoka', sans-serif" }}>Campus Tour Booked!</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: '600' }}>
              Your school visit request has been received. An admissions coordinator will call you back shortly to confirm.
            </p>

            <div style={{
              backgroundColor: 'var(--primary-light)',
              borderRadius: '16px',
              padding: '1.5rem',
              textAlign: 'left',
              marginBottom: '2rem',
              border: '2px solid rgba(46, 49, 146, 0.08)'
            }}>
              <h4 style={{ margin: '0 0 1rem 0', color: 'var(--primary)', fontSize: '1.1rem', fontFamily: "'Fredoka', sans-serif" }}>Tour Summary</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', fontSize: '14.5px', fontWeight: '600' }}>
                <div><strong>Parent Name:</strong> {formData.name}</div>
                <div><strong>Program:</strong> {PROGRAMS.find(p => p.id === formData.program)?.name}</div>
                <div><strong>Child Age:</strong> {formData.childAge} Years</div>
                <div><strong>Date:</strong> {formData.date}</div>
                <div><strong>Time Slot:</strong> {formData.timeSlot === 'morning' ? 'Morning (9:00 AM - 12:00 PM)' : 'Afternoon (12:00 PM - 3:00 PM)'}</div>
              </div>
            </div>

            <button
              onClick={resetForm}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', borderRadius: '25px', fontWeight: '800' }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
