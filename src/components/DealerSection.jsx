import React from 'react';

export default function DealerSection({ onPartnerClick }) {
  return (
    <section id="dealers" className="py-12 sm:py-stack-lg bg-surface-container relative">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-[240px] sm:text-[400px] text-primary rotate-12">handshake</span>
      </div>
      <div className="px-4 sm:px-margin-desktop max-w-container-max mx-auto reveal">
        <div className="glass-card p-6 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl border-primary/20 overflow-hidden relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-stack-lg items-center">
            <div className="space-y-4 sm:space-y-stack-md">
              <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl md:text-4xl text-on-surface">
                Empowering Dealers and Manufacturers
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant font-normal leading-relaxed">
                Join our global network of professional distributors. We offer exclusive wholesale pricing, marketing support, and priority supply chains for volume orders.
              </p>
              <ul className="space-y-3 font-mono-data text-xs sm:text-sm">
                <li className="flex items-center gap-3 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-primary text-base sm:text-lg">check_circle</span> Exclusive Bulk Pricing
                </li>
                <li className="flex items-center gap-3 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-primary text-base sm:text-lg">check_circle</span> Priority Shipping &amp; Logistics
                </li>
                <li className="flex items-center gap-3 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-primary text-base sm:text-lg">check_circle</span> Dedicated Relationship Managers
                </li>
              </ul>
              <button 
                className="primary-btn w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base"
                onClick={onPartnerClick}
              >
                Partner With Us
              </button>
            </div>
            <div className="relative h-60 sm:h-80 md:h-[350px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover" 
                alt="Business handshake between professionals in hardware showroom" 
                src="/images/ikrit_dealer_handshake.jpg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
