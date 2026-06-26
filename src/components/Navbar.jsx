import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X, ShoppingBag } from 'lucide-react';
import { Logo } from './SVGIllustrations';

export default function Navbar({ currentPage = 'home', onNavigate, onBookClick, cartItemsCount = 0, onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Our Classes', id: 'classes' },
    { name: 'Campuses', id: 'campuses' },
    { name: 'Teachers', id: 'teachers' },
    { name: 'Shop/Courses', id: 'shop' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 900,
      background: '#ffffff',
      borderBottom: '2px solid #F3F4F6',
      padding: '12px 24px',
      transition: 'all 0.3s ease',
      boxShadow: isScrolled ? '0 8px 30px rgba(0, 0, 0, 0.05)' : 'none',
      fontFamily: "'Quicksand', sans-serif"
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')} 
          style={{ 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Logo size={48} showText={true} />
        </div>

        {/* Desktop Links */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px'
        }} className="hidden md:flex">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <a 
                key={link.id} 
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`nav-link ${isActive ? 'active' : ''}`}
                style={{
                  fontFamily: "'Quicksand', sans-serif",
                  fontWeight: '750',
                  fontSize: '15px',
                  color: isActive ? 'var(--primary)' : '#4B5563',
                  textDecoration: 'none',
                  position: 'relative',
                  padding: '6px 0',
                  transition: 'color 0.2s'
                }}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Action Button, Cart Drawer & Hamburger Toggle */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          {/* Admissions Bag (Cart Trigger) */}
          <button 
            onClick={onOpenCart}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)',
              padding: '10px',
              borderRadius: '50%',
              backgroundColor: '#EEF0FC',
              transition: 'all 0.2s',
              boxShadow: '0 4px 6px rgba(46, 49, 146, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.backgroundColor = '#E2E6FA';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.backgroundColor = '#EEF0FC';
            }}
            title="Open School Bag"
          >
            <ShoppingBag size={20} />
            {cartItemsCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--pink)',
                color: '#FFF',
                fontSize: '11px',
                fontWeight: '900',
                padding: '2px 7px',
                borderRadius: '50%',
                border: '2px solid #FFF',
                boxShadow: '0 2px 8px rgba(244, 63, 94, 0.3)'
              }}>
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* Book Tour Button */}
          <button 
            onClick={onBookClick}
            className="btn btn-primary"
            style={{
              padding: '0.65rem 1.4rem',
              fontSize: '14.5px',
              borderRadius: '25px',
              fontWeight: '800',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Calendar size={16} />
            <span className="sm:inline-block">Book Tour 🏫</span>
          </button>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#1f2937',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              backgroundColor: mobileMenuOpen ? '#f3f4f6' : 'transparent'
            }}
            className="md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: '#ffffff',
          padding: '24px',
          borderBottom: '2px solid #f3f4f6',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: '0 10px 20px rgba(0,0,0,0.04)',
          zIndex: 899,
          animation: 'fadeIn 0.2s ease-out'
        }}>
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <a 
                key={link.id} 
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate(link.id);
                }}
                style={{
                  textDecoration: 'none',
                  color: isActive ? 'var(--primary)' : '#4B5563',
                  fontWeight: isActive ? '800' : '600',
                  fontSize: '16px',
                  padding: '8px 0',
                  borderBottom: '1px solid #f9fafb',
                  fontFamily: "'Quicksand', sans-serif"
                }}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}
