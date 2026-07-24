import React, { useState } from 'react';
import { OFFICIAL_PRODUCTS, FOOTNOTE_NOTES } from '../data/products';
import { Check, Plus } from 'lucide-react';

export default function ProductCatalog({ onAddToCart }) {
  const channelData = OFFICIAL_PRODUCTS.telescopicChannel;
  const hingeData = OFFICIAL_PRODUCTS.hydraulicHinge;

  const [selectedChannelSize, setSelectedChannelSize] = useState(14);
  const [selectedHingeDegree, setSelectedHingeDegree] = useState('0°');
  const [addedChannel, setAddedChannel] = useState(false);
  const [addedHinge, setAddedHinge] = useState(false);

  const calculateChannelPrice = (size) => size * channelData.ratePerInch;

  const handleAddChannel = () => {
    const item = {
      id: `channel-${selectedChannelSize}`,
      name: `${channelData.name} - ${selectedChannelSize}" Pair`,
      specs: `Material: ${channelData.material} | Finish: ${channelData.finish} | ${selectedChannelSize}" Length`,
      price: `₹${calculateChannelPrice(selectedChannelSize)} / pair`,
      image: channelData.image,
      quantity: 1
    };
    onAddToCart(item);
    setAddedChannel(true);
    setTimeout(() => setAddedChannel(false), 1500);
  };

  const handleAddHinge = () => {
    const selectedModel = hingeData.models.find(m => m.degree === selectedHingeDegree);
    const item = {
      id: `hinge-${selectedHingeDegree}`,
      name: `${hingeData.name} (${selectedHingeDegree} ${selectedModel.type})`,
      specs: `Material: ${hingeData.material} | ${hingeData.weightSpec} | Model ${selectedHingeDegree}`,
      price: `₹${hingeData.pricePerPc} / PC`,
      image: hingeData.image,
      quantity: 1
    };
    onAddToCart(item);
    setAddedHinge(true);
    setTimeout(() => setAddedHinge(false), 1500);
  };

  return (
    <section id="catalog" className="py-12 sm:py-stack-lg bg-surface border-t border-white/5">
      <div className="px-4 sm:px-margin-desktop max-w-container-max mx-auto space-y-10 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="font-mono-data text-xs font-semibold text-primary tracking-widest uppercase">
            Official iKRiT Product Catalog
          </span>
          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-4xl md:text-5xl text-on-surface tracking-tight">
            Hardware Specifications & Pricing
          </h2>
          <p className="text-on-surface-variant font-['Inter'] text-sm sm:text-base font-normal">
            Direct manufacturer specification catalog & maximum retail pricing structure.
          </p>
        </div>

        {/* PRODUCT 1: MS TELESCOPIC CHANNEL */}
        <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border-primary/20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            
            {/* Left Image & Badges */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-6 sm:h-8 bg-primary-container rounded-full inline-block" />
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl sm:text-2xl md:text-3xl text-on-surface">
                  {channelData.name}
                </h3>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-surface-container-low border border-white/10 p-4 sm:p-6 flex items-center justify-center">
                <img 
                  src={channelData.image} 
                  alt={channelData.name}
                  className="w-full max-h-52 sm:max-h-72 object-contain filter drop-shadow-2xl" 
                />
              </div>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {channelData.badges.map((badge, idx) => (
                  <div key={idx} className="border border-red-500/30 rounded-xl p-2.5 sm:p-3 text-center bg-red-500/5">
                    <div className="text-primary font-bold text-[11px] sm:text-xs">{badge.label}</div>
                    <div className="text-on-surface-variant text-[9px] sm:text-[10px] uppercase font-mono-data">{badge.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Specifications & Size Table */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              
              {/* Spec Table */}
              <div className="bg-surface-container-low rounded-2xl border border-white/10 p-4 sm:p-6 space-y-2.5 sm:space-y-3 font-mono-data text-xs sm:text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-on-surface-variant">Material</span>
                  <span className="font-bold text-on-surface">{channelData.material}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-on-surface-variant">Finish</span>
                  <span className="font-bold text-on-surface">{channelData.finish}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-on-surface-variant">Weight</span>
                  <span className="font-bold text-on-surface">{channelData.weightSpec}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Feature</span>
                  <span className="font-bold text-primary">{channelData.feature}</span>
                </div>
              </div>

              {/* Size Selector Grid */}
              <div>
                <div className="bg-black text-white py-2.5 px-4 rounded-t-xl font-bold uppercase tracking-wider text-center text-xs font-['Plus_Jakarta_Sans']">
                  AVAILABLE SIZES
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 bg-surface-container-low p-3 sm:p-4 border-x border-b border-white/10 rounded-b-xl">
                  {channelData.sizes.map((size) => (
                    <button
                      key={size}
                      className={`py-2.5 sm:py-3 rounded-lg font-bold font-mono-data text-xs sm:text-sm transition-all ${
                        selectedChannelSize === size
                          ? 'bg-primary-container text-white shadow-lg ring-2 ring-primary'
                          : 'bg-white/5 text-on-surface hover:bg-white/10'
                      }`}
                      onClick={() => setSelectedChannelSize(size)}
                    >
                      {size}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Price & Action Row */}
              <div className="border border-red-500/30 rounded-2xl p-4 sm:p-6 bg-red-500/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-[11px] sm:text-xs text-on-surface-variant font-mono-data uppercase">
                    MRP (PER INCH): <strong className="text-white">₹28 PER INCH</strong>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-primary font-['Plus_Jakarta_Sans'] mt-1">
                    ₹{calculateChannelPrice(selectedChannelSize)} <span className="text-xs text-on-surface-variant font-normal">({selectedChannelSize}" Pair)</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-on-surface-variant mt-1">
                    {channelData.formulaNote}
                  </div>
                </div>

                <button 
                  className="primary-btn w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm"
                  onClick={handleAddChannel}
                >
                  {addedChannel ? (
                    <>
                      <Check size={16} /> Added {selectedChannelSize}" Pair
                    </>
                  ) : (
                    <>
                      <Plus size={16} /> Add {selectedChannelSize}" Pair
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>


        {/* PRODUCT 2: HYDRAULIC CLIPON 3D AUTO HINGES */}
        <div className="glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border-primary/20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            
            {/* Left Image & 1 Set Breakdown */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-6 sm:h-8 bg-primary-container rounded-full inline-block" />
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-xl sm:text-2xl md:text-3xl text-on-surface">
                  {hingeData.name}
                </h3>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-surface-container-low border border-white/10 p-4 sm:p-6 flex items-center justify-center">
                <img 
                  src={hingeData.image} 
                  alt={hingeData.name}
                  className="w-full max-h-52 sm:max-h-72 object-contain filter drop-shadow-2xl" 
                />
              </div>

              {/* 1 SET INCLUDES Box */}
              <div className="border border-red-500/40 rounded-2xl p-3.5 sm:p-4 bg-red-500/5 relative">
                <span className="absolute -top-2.5 left-3 sm:left-4 bg-red-600 text-white font-bold text-[9px] sm:text-[10px] uppercase px-2.5 py-0.5 rounded">
                  1 SET INCLUDES
                </span>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mt-2 text-center font-mono-data text-[10px] sm:text-xs">
                  <div className="bg-surface-container-low p-2 rounded-lg border border-white/5">
                    <div className="font-bold text-white text-[11px] sm:text-xs">2 PC HINGES</div>
                    <div className="text-[8px] sm:text-[9px] text-on-surface-variant">iKRiT Stamped</div>
                  </div>
                  <div className="bg-surface-container-low p-2 rounded-lg border border-white/5">
                    <div className="font-bold text-white text-[11px] sm:text-xs">SCREWS</div>
                    <div className="text-[8px] sm:text-[9px] text-on-surface-variant">Wood Screws</div>
                  </div>
                  <div className="bg-surface-container-low p-2 rounded-lg border border-white/5">
                    <div className="font-bold text-white text-[11px] sm:text-xs">COVERS</div>
                    <div className="text-[8px] sm:text-[9px] text-on-surface-variant">SS Arm Caps</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Specifications & Degree Model Table */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              
              {/* Spec Table */}
              <div className="bg-surface-container-low rounded-2xl border border-white/10 p-4 sm:p-6 space-y-2.5 sm:space-y-3 font-mono-data text-xs sm:text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-on-surface-variant">Item</span>
                  <span className="font-bold text-on-surface text-right">{hingeData.name}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-on-surface-variant">Material</span>
                  <span className="font-bold text-on-surface">{hingeData.material}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-on-surface-variant">Weight</span>
                  <span className="font-bold text-on-surface">{hingeData.weightSpec}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">1 Set Includes</span>
                  <span className="font-bold text-primary text-right">{hingeData.setBreakdown}</span>
                </div>
              </div>

              {/* Model Degree Selection Table */}
              <div className="rounded-2xl border border-white/10 overflow-hidden bg-surface-container-low">
                <div className="grid grid-cols-3 bg-black text-white py-2.5 px-3 font-bold uppercase text-[10px] sm:text-xs tracking-wider text-center">
                  <div>MODEL (DEGREE)</div>
                  <div>DESCRIPTION</div>
                  <div>MRP (PER PC)</div>
                </div>
                
                {hingeData.models.map((model) => (
                  <div 
                    key={model.degree}
                    className={`grid grid-cols-3 p-3 sm:p-4 items-center border-t border-white/10 cursor-pointer transition-all ${
                      selectedHingeDegree === model.degree
                        ? 'bg-primary-container/20 border-l-4 border-l-primary-container'
                        : 'hover:bg-white/5'
                    }`}
                    onClick={() => setSelectedHingeDegree(model.degree)}
                  >
                    <div className="font-extrabold text-base sm:text-xl text-primary font-['Plus_Jakarta_Sans'] text-center">
                      {model.degree}
                    </div>
                    <div className="text-[11px] sm:text-xs text-on-surface font-mono-data text-center">
                      {model.type}
                    </div>
                    <div className="font-extrabold text-sm sm:text-lg text-white text-center font-['Plus_Jakarta_Sans']">
                      ₹{model.mrp}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-surface-container-low p-4 sm:p-6 rounded-2xl border border-white/10">
                <div className="text-center sm:text-left">
                  <div className="text-[11px] sm:text-xs text-on-surface-variant font-mono-data uppercase">
                    Selected Model: <strong className="text-white">{selectedHingeDegree} Crank Hinge</strong>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-primary font-['Plus_Jakarta_Sans'] mt-1">
                    ₹{hingeData.pricePerPc} <span className="text-xs text-on-surface-variant font-normal">PER PC</span>
                  </div>
                </div>

                <button 
                  className="primary-btn w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm"
                  onClick={handleAddHinge}
                >
                  {addedHinge ? (
                    <>
                      <Check size={16} /> Added {selectedHingeDegree} Hinge
                    </>
                  ) : (
                    <>
                      <Plus size={16} /> Add {selectedHingeDegree} Hinge
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* OFFICIAL FOOTNOTE NOTES */}
        <div className="bg-surface-container-low border border-white/10 rounded-2xl p-4 sm:p-6 font-mono-data text-[11px] sm:text-xs text-on-surface-variant flex flex-col md:flex-row justify-between gap-3 sm:gap-4">
          <div className="space-y-1">
            <strong className="text-white uppercase font-bold">NOTE:</strong>
            <ul className="list-disc list-inside space-y-1">
              <li>All prices are MRP (Maximum Retail Price).</li>
              <li>GST as applicable.</li>
            </ul>
          </div>
          <div className="space-y-1 border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-6">
            <ul className="list-disc list-inside space-y-1">
              <li>Prices are subject to change without prior notice.</li>
              <li className="text-primary font-bold">Bulk order pricing available. Please contact us.</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
