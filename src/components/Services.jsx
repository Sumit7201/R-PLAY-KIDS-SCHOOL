import React, { useState } from 'react';
import { Baby, Sparkles, Shield, MapPin, Apple, Calendar, Check } from 'lucide-react';

const SERVICES_DATA = [
  {
    id: 'daycare',
    title: 'Daycare & After School Care',
    description: 'A cozy, safe, and nurturing environment for toddlers and infants. Perfect for working parents looking for flexible, trustworthy care and sensory activities.',
    icon: <Baby size={28} />,
    colorClass: 'blue',
    features: ['Padded Safety Sleep Zones', 'Nutritious Meals & Snacks', 'Sensory Play Circles', '1:4 Nurturing Care Ratio'],
    price: 'Part-time / Full-time'
  },
  {
    id: 'smart-class',
    title: 'Smart Kids Classrooms',
    description: 'Modern classrooms equipped with interactive learning tools, digital play stations, and early childhood literacy tools to make learning fun and engaging.',
    icon: <Sparkles size={28} />,
    colorClass: 'purple',
    features: ['Digital Play Whiteboards', 'Phonics & Speech Labs', 'Kid-Safe STEM Kits', 'Visual Math Blocks'],
    price: 'Curriculum-Integrated'
  },
  {
    id: 'playgrounds',
    title: 'Indoor Soft Playgrounds',
    description: 'Fully child-proofed indoor playground featuring soft-play structures, slides, and ball pits. Great for physical development and active playtime.',
    icon: <Shield size={28} />,
    colorClass: 'green',
    features: ['Safety Certified Flooring', 'Climbing Blocks & Slides', 'Interactive Ball Pool', 'Guided Gym Activities'],
    price: 'Included in Admission'
  },
  {
    id: 'transport',
    title: 'Safe Transport Fleet',
    description: 'GPS-enabled school vans and buses with dedicated female bus assistants to ensure safe door-to-door pickup and drop-off for your kids.',
    icon: <MapPin size={28} />,
    colorClass: 'red',
    features: ['Real-time GPS Tracking', 'Experienced Verified Drivers', 'On-bus Care Assistant', 'First-Aid & Speed Governor'],
    price: 'Optional Service'
  },
  {
    id: 'meals',
    title: 'Organic & Nutritious Meals',
    description: 'Dietitian-approved healthy meal plans prepared fresh daily in our hygienic in-house kitchen, keeping young children energized and active.',
    icon: <Apple size={28} />,
    colorClass: 'yellow',
    features: ['Fresh Fruits & Veggies', 'Hygienic Organic Prep', 'Nut-Free Safety Rules', 'Kid-Friendly Yummy Menus'],
    price: 'Dietitian Approved'
  }
];

export default function Services({ onBookClick }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="services" className="section-padding" style={{ backgroundColor: '#ffffff', fontFamily: "'Quicksand', sans-serif" }}>
      <div className="container">
        
        {/* Section Title */}
        <div className="section-title-wrapper" style={{ textAlign: 'center', marginBottom: '40px' }}>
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
            OUR FACILITIES
          </span>
          <h2 style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '38px',
            color: '#1F2937',
            margin: '0 0 10px 0',
            fontWeight: '800'
          }}>
            Why Parents Trust R Play School
          </h2>
          <p style={{ fontSize: '16px', color: '#6B7280', fontWeight: '600' }}>
            We provide a premium, feature-rich environment designed for your child's ultimate safety, growth, and joy.
          </p>
          <div className="section-underline" style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto', borderRadius: '4px' }}></div>
        </div>

        {/* Services Grid */}
        <div className="services-grid animate-fade-in" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          marginTop: '40px'
        }}>
          {SERVICES_DATA.map((service) => (
            <div 
              key={service.id} 
              className={`service-card ${service.colorClass}`}
              onClick={() => setSelectedService(service)}
              style={{
                background: '#FFF',
                border: '2px solid #F3F4F6',
                borderRadius: '24px',
                padding: '30px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="service-icon-circle" style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                backgroundColor: `var(--${service.colorClass}-light)`,
                color: `var(--${service.colorClass === 'blue' ? 'primary' : service.colorClass === 'green' ? 'green' : service.colorClass === 'red' ? 'red' : service.colorClass === 'purple' ? 'purple' : 'yellow'})`
              }}>
                {service.icon}
              </div>
              <h3 className="service-card-title" style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: '18px',
                color: '#1f2937',
                margin: '0 0 10px 0',
                fontWeight: '700'
              }}>{service.title}</h3>
              <p style={{ fontSize: '13.5px', color: '#6B7280', margin: 0, lineHeight: 1.5 }}>
                Click to explore amenities & safety checklist
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Service Details Drawer/Modal */}
      {selectedService && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(5px)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }} onClick={() => setSelectedService(null)}>
          <div style={{
            background: '#FFF',
            borderRadius: '28px',
            maxWidth: '550px',
            width: '100%',
            padding: '40px',
            position: 'relative',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            animation: 'scaleUp 0.25s ease-out'
          }} onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedService(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#F3F4F6',
                border: 'none',
                cursor: 'pointer',
                color: '#4B5563',
                padding: '6px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '20px', lineHeight: 1 }}>&times;</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: '56px', 
                height: '56px', 
                borderRadius: '50%',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                backgroundColor: `var(--${selectedService.colorClass}-light)`,
                color: `var(--${selectedService.colorClass === 'blue' ? 'primary' : selectedService.colorClass === 'green' ? 'green' : selectedService.colorClass === 'red' ? 'red' : selectedService.colorClass === 'purple' ? 'purple' : 'yellow'})`
              }}>
                {selectedService.icon}
              </div>
              <div style={{ textAlign: 'left' }}>
                <h3 style={{ margin: 0, fontSize: '22px', fontFamily: "'Fredoka', sans-serif" }}>{selectedService.title}</h3>
                <span style={{ 
                  fontSize: '11px', 
                  fontWeight: '800', 
                  color: 'var(--primary)',
                  backgroundColor: 'var(--primary-light)',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  display: 'inline-block',
                  marginTop: '4px',
                  textTransform: 'uppercase'
                }}>
                  Status: {selectedService.price}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '14.5px', color: '#6B7280', marginBottom: '24px', lineHeight: 1.6, textAlign: 'left' }}>
              {selectedService.description}
            </p>

            <h4 style={{ margin: '0 0 12px 0', fontSize: '15px', fontWeight: '800', textAlign: 'left', color: '#1F2937' }}>Amenities & Safety Checklist:</h4>
            <ul style={{ 
              listStyle: 'none', 
              padding: 0, 
              margin: '0 0 30px 0', 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '12px',
              textAlign: 'left'
            }}>
              {selectedService.features.map((feature, idx) => (
                <li key={idx} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  fontSize: '13.5px',
                  color: '#4B5563',
                  fontWeight: '600'
                }}>
                  <div style={{ 
                    color: 'var(--green)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    backgroundColor: 'var(--green-light)',
                    borderRadius: '50%',
                    padding: '3px'
                  }}>
                    <Check size={12} strokeWidth={3} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button 
                onClick={() => {
                  setSelectedService(null);
                  onBookClick();
                }}
                className="btn btn-primary" 
                style={{ flex: 2, padding: '12px', borderRadius: '25px', fontSize: '14.5px', fontWeight: '800' }}
              >
                <Calendar size={16} />
                Inquire Admissions 🏫
              </button>
              <button 
                onClick={() => setSelectedService(null)}
                style={{
                  flex: 1,
                  background: '#F3F4F6',
                  color: '#4B5563',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '25px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
