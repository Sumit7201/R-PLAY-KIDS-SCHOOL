import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';
import CartDrawer from './components/CartDrawer';
import './App.css';

// Lazy-load subpages to reduce initial bundle size and speed up FCP
const AboutPage = lazy(() => import('./components/AboutPage'));
const TeachersPage = lazy(() => import('./components/TeachersPage')); // Renders preschool teachers list
const ContactPage = lazy(() => import('./components/ContactPage'));
const ClassesPage = lazy(() => import('./components/ClassesPage'));
const DemosSection = lazy(() => import('./components/DemosSection'));
const WooCommerceSection = lazy(() => import('./components/WooCommerceSection'));

// A friendly, clean school gates fallback spinner
const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    gap: '15px'
  }}>
    <div className="spinner" style={{
      width: '40px',
      height: '40px',
      border: '4px solid var(--primary)',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    }} />
    <p style={{
      fontWeight: '700',
      color: 'var(--primary)',
      fontSize: '18px',
      fontFamily: "'Fredoka', sans-serif"
    }}>
      Opening R Play School Gates... 🎒🎨
    </p>
  </div>
);

// Inline lightweight loader for async homepage sections
const SectionLoader = () => (
  <div style={{
    padding: '60px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent'
  }}>
    <div className="spinner" style={{
      width: '32px',
      height: '32px',
      border: '3.5px solid var(--primary-light)',
      borderTopColor: 'var(--primary)',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    }} />
  </div>
);

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Smooth scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Cart operations
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + product.quantity } 
            : item
        );
      }
      return [...prevItems, product];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'about':
        return (
          <Suspense fallback={<LoadingFallback />}>
            <AboutPage />
          </Suspense>
        );
      case 'teachers':
        return (
          <Suspense fallback={<LoadingFallback />}>
            <TeachersPage onBookClick={() => setIsAppointmentOpen(true)} />
          </Suspense>
        );
      case 'classes':
        return (
          <Suspense fallback={<LoadingFallback />}>
            <ClassesPage onAddToCart={handleAddToCart} />
          </Suspense>
        );
      case 'campuses':
        return (
          <Suspense fallback={<LoadingFallback />}>
            <DemosSection />
          </Suspense>
        );
      case 'shop':
        return (
          <Suspense fallback={<LoadingFallback />}>
            <WooCommerceSection onAddToCart={handleAddToCart} />
          </Suspense>
        );
      case 'contact':
        return (
          <Suspense fallback={<LoadingFallback />}>
            <ContactPage />
          </Suspense>
        );
      case 'home':
      default:
        return (
          <>
            <Hero 
              onBookClick={() => setIsAppointmentOpen(true)} 
              onClassesClick={() => setCurrentPage('classes')} 
            />
            <Features />
            <Suspense fallback={<SectionLoader />}>
              <DemosSection />
            </Suspense>
            <Services onBookClick={() => setIsAppointmentOpen(true)} />
            <Suspense fallback={<SectionLoader />}>
              <WooCommerceSection onAddToCart={handleAddToCart} />
            </Suspense>
          </>
        );
    }
  };

  return (
    <>
      <Navbar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onBookClick={() => setIsAppointmentOpen(true)}
        cartItemsCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />
      
      <main style={{ flex: 1 }}>
        {renderContent()}
      </main>

      <Footer onNavigate={setCurrentPage} />

      <AppointmentModal 
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </>
  );
}

export default App;
