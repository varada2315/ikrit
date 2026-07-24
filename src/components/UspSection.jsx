import React from 'react';

export default function UspSection() {
  return (
    <section className="py-12 sm:py-stack-lg bg-surface">
      <div className="px-4 sm:px-margin-desktop max-w-container-max mx-auto reveal">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-stack-lg space-y-2">
          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl md:text-4xl text-on-surface">
            The Backbone of Exceptional Spaces
          </h2>
          <p className="text-on-surface-variant font-body-lg text-sm sm:text-base">
            We're not just building hardware - we're crafting the silent machinery that defines luxury living.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-stack-md">
          <div className="glass-card p-6 sm:p-stack-md rounded-2xl text-center space-y-3 sm:space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-container/20 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-4">
              <span className="material-symbols-outlined text-primary text-3xl sm:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                fitness_center
              </span>
            </div>
            <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface">Strength</h3>
            <p className="text-on-surface-variant text-xs sm:text-sm">
              High-grade steel construction capable of sustaining extreme weight loads without compromise.
            </p>
          </div>
          <div className="glass-card p-6 sm:p-stack-md rounded-2xl text-center space-y-3 sm:space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-container/20 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-4">
              <span className="material-symbols-outlined text-primary text-3xl sm:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
            </div>
            <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface">Durability</h3>
            <p className="text-on-surface-variant text-xs sm:text-sm">
              Salt-spray tested and cycle-certified to ensure 20+ years of flawless performance.
            </p>
          </div>
          <div className="glass-card p-6 sm:p-stack-md rounded-2xl text-center space-y-3 sm:space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-container/20 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-4">
              <span className="material-symbols-outlined text-primary text-3xl sm:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                precision_manufacturing
              </span>
            </div>
            <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface">Precision</h3>
            <p className="text-on-surface-variant text-xs sm:text-sm">
              Micron-level tolerances for seamless alignment and smooth operational feel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
