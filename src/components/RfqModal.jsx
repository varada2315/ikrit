import React, { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';

export default function RfqModal({ isOpen, onClose, cartItems }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    partnerType: 'Dealer / Retailer',
    quantityNeeds: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content bg-surface-container-low border border-white/10 text-on-surface max-w-lg" onClick={(e) => e.stopPropagation()}>
        <button className="absolute right-5 top-5 text-gray-400 hover:text-white" onClick={onClose}>
          <X size={24} />
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <CheckCircle size={56} className="text-primary-container mx-auto mb-4" />
            <h2 className="text-2xl font-bold font-display-lg mb-2">Quote Request Submitted!</h2>
            <p className="text-sm text-on-surface-variant">
              Thank you! Our iKRiT relationship manager will contact you at <strong>{formData.email || 'your email'}</strong> with wholesale tier pricing within 2 business hours.
            </p>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-extrabold font-display-lg mb-1">
              Request Hardware Quotation
            </h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Official wholesale pricing & bulk distribution inquiry for iKRiT Hardware.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1 text-gray-300">Company / Business Name *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Apex Modular Kitchens Ltd" 
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-container"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-gray-300">Contact Person *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Full Name" 
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-container"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1 text-gray-300">Phone Number *</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="9024575192" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-container"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-gray-300">Email Address *</label>
                <input 
                  type="email" 
                  required 
                  placeholder="sales@ikrit.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-container"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-gray-300">Partnership Category</label>
                <select 
                  value={formData.partnerType}
                  onChange={(e) => setFormData({ ...formData, partnerType: e.target.value })}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-container"
                >
                  <option value="Dealer / Retailer">Dealer / Retail Hardware Store</option>
                  <option value="OEM Furniture Manufacturer">OEM Furniture Manufacturer</option>
                  <option value="Interior Architect">Interior Architect / Contractor</option>
                  <option value="Bulk Export">Bulk Export Distributor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-gray-300">Requirements & Estimated Quantities</label>
                <textarea 
                  rows="3" 
                  placeholder="e.g. Need 500 pairs 45mm MS telescopic channels and 1,000 3D soft-close hinges per month..."
                  value={formData.quantityNeeds}
                  onChange={(e) => setFormData({ ...formData, quantityNeeds: e.target.value })}
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-container"
                ></textarea>
              </div>

              <button type="submit" className="primary-btn w-full py-3.5 text-sm font-bold mt-2 rounded-xl">
                <Send size={16} /> Send Quote Inquiry Now
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
