import React from 'react';
import { X, Trash2, Send, ShoppingBag, Plus, Minus } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onSubmitRfq }) {
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="cart-drawer bg-surface-container-low text-on-surface" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-surface">
          <div className="flex items-center gap-3">
            <ShoppingBag size={22} className="text-primary-container" />
            <h3 className="font-headline-sm font-bold text-lg">Hardware Quote Cart ({totalItems})</h3>
          </div>
          <button className="text-gray-400 hover:text-white" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 text-on-surface-variant">
              <ShoppingBag size={48} className="mx-auto mb-4 text-gray-600" />
              <h4 className="font-bold text-on-surface mb-1">Your quote cart is empty</h4>
              <p className="text-xs">Browse iKRiT channels, hinges, handles, and fittings to request a dealer quote.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 border border-white/10 rounded-xl bg-white/5 items-center">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="font-bold text-sm text-on-surface">{item.name}</div>
                  <div className="text-xs text-on-surface-variant font-mono-data">{item.material}</div>
                  <div className="text-xs text-primary font-bold mt-0.5">{item.price}</div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <button 
                      className="w-6 h-6 rounded border border-white/20 bg-white/5 flex items-center justify-center text-white" 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                    <button 
                      className="w-6 h-6 rounded border border-white/20 bg-white/5 flex items-center justify-center text-white" 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <button 
                  className="text-error hover:text-red-300 p-1"
                  onClick={() => onRemoveItem(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-surface">
            <button 
              className="primary-btn w-full py-4 text-sm rounded-xl"
              onClick={onSubmitRfq}
            >
              <Send size={16} /> Submit Bulk Quote Inquiry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
