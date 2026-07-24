import React from 'react';
import IkritLogo from './IkritLogo';

export default function Footer({ onSelectCategory, onOpenQuote }) {
  return (
    <footer id="contact" className="bg-surface-container-lowest full-width border-t border-outline-variant flat no shadows">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4 sm:px-margin-desktop py-12 md:py-stack-lg max-w-container-max mx-auto">
        <div className="sm:col-span-2 md:col-span-1 space-y-3">
          <IkritLogo variant="dark" height={36} />
          <p className="text-on-surface-variant font-body-md text-xs sm:text-sm">
            Precision engineering for the modern world. Official supplier of MS Telescopic Channels & 3D Hydraulic Auto Hinges.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-on-surface text-xs uppercase tracking-wider">Products</h4>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-xs sm:text-sm" href="#catalog" onClick={() => onSelectCategory('ms-channel')}>
            MS TELESCOPIC CHANNEL (₹28/inch)
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-xs sm:text-sm" href="#catalog" onClick={() => onSelectCategory('3d-hinge')}>
            HYDRAULIC CLIPON 3D AUTO HINGES (₹300/pc)
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-on-surface text-xs uppercase tracking-wider">Quick Links</h4>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-xs sm:text-sm" href="#about">About Us</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-xs sm:text-sm" href="#dealers">Dealers Program</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-xs sm:text-sm" href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: iKRiT Hardware protects dealer identity."); }}>Privacy Policy</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-xs sm:text-sm" href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms of Service: Certified quality warranty provided."); }}>Terms of Service</a>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-on-surface text-xs uppercase tracking-wider">Contact Us</h4>
          <a className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 text-xs sm:text-sm" href="tel:9024575192">
            <span className="material-symbols-outlined text-sm">phone</span> Phone: 9024575192
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 text-xs sm:text-sm" href="mailto:sales@ikrit.com">
            <span className="material-symbols-outlined text-sm">mail</span> sales@ikrit.com
          </a>
          <div className="flex gap-4 mt-1">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-lg">brand_family</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined text-lg">camera</span>
            </a>
          </div>
        </div>
      </div>
      <div className="px-4 sm:px-margin-desktop py-6 border-t border-white/5 max-w-container-max mx-auto text-center md:text-left text-on-surface-variant text-xs">
        © 2024 iKRiT Furniture Hardware. All rights reserved.
      </div>
    </footer>
  );
}
