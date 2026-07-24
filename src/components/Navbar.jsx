import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import IkritLogo from './IkritLogo';

export default function Navbar({ cartCount, onOpenCart, onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <nav className="bg-surface/90 backdrop-blur-xl font-body-md text-body-md docking top-0 sticky border-b border-white/10 shadow-md z-50 py-2">
      <div className="flex justify-between items-center w-full px-4 sm:px-margin-desktop py-2 max-w-container-max mx-auto">
        {/* Official Brand Logo */}
        <a href="#home" className="flex items-center gap-2 text-decoration-none">
          <IkritLogo variant="dark" height={36} />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-8 items-center">
          <a className="text-primary font-bold border-b-2 border-primary pb-1 text-sm" href="#products">Products</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#about">About</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#dealers">Dealers</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="#contact">Contact</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            className="material-symbols-outlined text-on-surface-variant hover:text-primary p-2 relative"
            onClick={onOpenCart}
            title="Search Products"
          >
            search
          </button>

          <button 
            className="relative p-2 rounded-full text-on-surface hover:text-primary transition-colors"
            onClick={onOpenCart}
            title="View Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-container text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            className="primary-btn px-6 py-2.5 rounded-xl font-bold text-sm"
            onClick={onOpenQuote}
          >
            Get Quote
          </button>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex md:hidden items-center gap-3">
          <button 
            className="relative p-2 rounded-full text-on-surface bg-white/5 border border-white/10"
            onClick={onOpenCart}
            title="View Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-container text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            className="p-2 rounded-xl text-on-surface bg-white/5 border border-white/10"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-container-low border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4 font-['Plus_Jakarta_Sans'] font-bold text-base">
            <a 
              href="#products" 
              className="text-on-surface hover:text-primary py-2 border-b border-white/5"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </a>
            <a 
              href="#about" 
              className="text-on-surface hover:text-primary py-2 border-b border-white/5"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </a>
            <a 
              href="#dealers" 
              className="text-on-surface hover:text-primary py-2 border-b border-white/5"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dealers Program
            </a>
            <a 
              href="#contact" 
              className="text-on-surface hover:text-primary py-2 border-b border-white/5"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </div>

          <button 
            className="primary-btn w-full py-3.5 rounded-xl font-bold text-sm mt-4"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
          >
            Get Quote Now
          </button>
        </div>
      )}
    </nav>
  );
}
