import React from 'react';
import { PRODUCT_CATEGORIES } from '../data/products';

export default function BentoGrid({ onSelectCategory }) {
  return (
    <section id="products" className="py-12 sm:py-stack-lg bg-surface-container-lowest border-t border-white/5">
      <div className="px-4 sm:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-stack-lg reveal gap-3">
          <div className="space-y-1.5">
            <span className="font-mono-data text-xs font-semibold text-primary tracking-widest uppercase">
              Official Collection
            </span>
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight">
              Signature Product Lines
            </h2>
          </div>
          <a 
            className="text-primary hover:underline font-bold text-xs sm:text-sm flex items-center gap-1.5" 
            href="#catalog"
          >
            Explore Specifications <span className="material-symbols-outlined text-base">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-gutter reveal">
          {PRODUCT_CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className={`${cat.colSpan} group relative h-[320px] sm:h-[380px] md:h-[420px] glass-card rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105 bg-cover bg-center" 
                style={{ backgroundImage: `url('${cat.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent opacity-85" />
              <div className="absolute bottom-0 left-0 p-5 sm:p-stack-md z-10 space-y-2">
                <span className="bg-primary-container text-white font-mono-data text-[10px] uppercase font-bold px-3 py-1 rounded-full inline-block">
                  Official iKRiT Product
                </span>
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-on-surface text-xl sm:text-2xl md:text-3xl">{cat.name}</h3>
                <p className="text-on-surface-variant max-w-lg text-xs sm:text-sm">{cat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
