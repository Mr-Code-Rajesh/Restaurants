"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaWhatsapp, FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';

export default function OrderSidebar() {
  const { 
    items, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeItem, 
    getTotalPrice, 
    getWhatsAppMessage 
  } = useCartStore();

  const handleOrder = () => {
    const url = getWhatsAppMessage();
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
                Your Order
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-zinc-200 rounded-full transition-colors"
              >
                <FaTimes size={20} className="text-zinc-500" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-400 space-y-4">
                  <div className="w-24 h-24 bg-zinc-100 rounded-full flex items-center justify-center">
                    <FaWhatsapp size={40} className="text-zinc-300" />
                  </div>
                  <p className="text-lg">Your order is empty</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-orange-500 font-medium hover:underline"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b border-zinc-100 pb-6 last:border-0">
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-zinc-900">{item.name}</h3>
                        <p className="font-bold text-orange-500">₹{item.price * item.quantity}</p>
                      </div>
                      
                      {/* Options */}
                      {item.options && (
                        <div className="text-sm text-zinc-500 mb-3 space-y-1">
                          {item.options.base && <p>Base: {item.options.base}</p>}
                          {item.options.addons && item.options.addons.length > 0 && (
                            <p>Add-ons: {item.options.addons.join(", ")}</p>
                          )}
                          {item.options.spiceLevel && <p>Spice: {item.options.spiceLevel}</p>}
                        </div>
                      )}

                      {/* Quantity & Delete */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3 bg-zinc-100 rounded-full px-3 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:text-orange-500 transition-colors"
                          >
                            <FaMinus size={12} />
                          </button>
                          <span className="font-medium w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:text-orange-500 transition-colors"
                          >
                            <FaPlus size={12} />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-zinc-400 hover:text-red-500 transition-colors p-2"
                        >
                          <FaTrash size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-zinc-50 border-t border-zinc-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-medium text-zinc-600">Total Amount</span>
                  <span className="text-2xl font-bold text-zinc-900">₹{getTotalPrice()}</span>
                </div>
                <button
                  onClick={handleOrder}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-orange-500/20"
                >
                  <FaWhatsapp size={24} />
                  Order via WhatsApp
                </button>
                <p className="text-center text-sm text-zinc-500 mt-4">
                  You can review your order on WhatsApp before sending.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
