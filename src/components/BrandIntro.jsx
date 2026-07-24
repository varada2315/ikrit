import React from 'react';

export default function BrandIntro() {
  return (
    <section id="about" className="py-12 sm:py-stack-lg bg-surface relative overflow-hidden border-t border-white/5">
      <div className="px-4 sm:px-margin-desktop max-w-container-max mx-auto reveal">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-stack-lg items-center">
          <div className="space-y-4 sm:space-y-6">
            <span className="font-mono-data text-xs font-semibold text-primary tracking-widest uppercase">
              The Heritage of Precision
            </span>
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-4xl md:text-5xl text-on-surface tracking-tight leading-tight">
              Built to Last, Made for Perfection.
            </h2>
            <p className="font-body-lg text-sm sm:text-base text-on-surface-variant font-normal leading-relaxed">
              At iKRiT, our journey began with an unwavering passion for excellence. We understand that the smallest components often bear the heaviest burdens. That's why every hinge, channel, and handle we produce is a testament to engineering mastery.
            </p>
          </div>
          <div className="relative group h-64 sm:h-96 md:h-[480px] rounded-2xl overflow-hidden glass-card">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Polished steel furniture hinge macro close-up" 
              src="/images/ikrit_macro_hinge.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
