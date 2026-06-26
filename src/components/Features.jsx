import { Users, Heart, Sparkles, ShieldCheck } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <ShieldCheck size={22} />,
      title: 'Safe & Caring Environment',
      className: 'green'
    },
    {
      icon: <Heart size={22} />,
      title: 'Active Play & Learn',
      className: 'red'
    },
    {
      icon: <Users size={22} />,
      title: 'Nurturing Educators',
      className: 'blue'
    },
    {
      icon: <Sparkles size={22} />,
      title: 'Creative Arts & STEM',
      className: 'purple'
    }
  ];

  return (
    <section style={{ position: 'relative', zIndex: 10, marginTop: '-2.5rem' }}>
      <div className="container">
        <div className="features-bar" style={{
          boxShadow: '0 10px 30px rgba(46, 49, 146, 0.06)',
          borderRadius: '25px',
          border: '2px solid #FFF',
          background: '#FFF'
        }}>
          {features.map((item, index) => (
            <div key={index} className={`feature-item ${item.className}`}>
              <div className="feature-icon-wrapper">
                {item.icon}
              </div>
              <span className="feature-title" style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '15px' }}>{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
