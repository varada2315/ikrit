import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import BentoGrid from './components/BentoGrid';
import ProductCatalog from './components/ProductCatalog';
import UspSection from './components/UspSection';
import DealerSection from './components/DealerSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import RfqModal from './components/RfqModal';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRfqOpen, setIsRfqOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [toast, setToast] = useState(null);

  // Scroll reveal effect matching HTML snippet
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your quote request cart`);
  };

  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    showToast('Item removed from cart');
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-surface min-h-screen text-on-surface selection:bg-primary-container selection:text-on-primary">
      {/* Toast notification */}
      {toast && (
        <div className="toast-container">
          <div className="toast">
            <span>✓</span> {toast}
          </div>
        </div>
      )}

      {/* Header Navigation */}
      <Navbar 
        cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQuote={() => setIsRfqOpen(true)}
      />

      {/* Hero with WebGL Canvas Shader */}
      <Hero 
        onExploreClick={() => handleCategorySelect('all')}
        onDealerClick={() => {
          const el = document.getElementById('dealers');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Brand Intro ("Built to Last, Made for Perfection") */}
      <BrandIntro />

      {/* Bento Grid ("Engineered Categories") */}
      <BentoGrid onSelectCategory={handleCategorySelect} />

      {/* Hardware Product Catalog */}
      <ProductCatalog 
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onAddToCart={handleAddToCart}
      />

      {/* USP Section (Strength, Durability, Precision) */}
      <UspSection />

      {/* Dealer & Wholesale Section */}
      <DealerSection onPartnerClick={() => setIsRfqOpen(true)} />

      {/* Footer */}
      <Footer 
        onSelectCategory={handleCategorySelect}
        onOpenQuote={() => setIsRfqOpen(true)}
      />

      {/* Slide-out Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onSubmitRfq={() => {
          setIsCartOpen(false);
          setIsRfqOpen(true);
        }}
      />

      {/* RFQ / Dealer Modal */}
      <RfqModal 
        isOpen={isRfqOpen}
        onClose={() => setIsRfqOpen(false)}
        cartItems={cartItems}
      />
    </div>
  );
}
