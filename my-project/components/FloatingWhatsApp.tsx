"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaShoppingCart } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';

export default function FloatingWhatsApp() {
  const { items, setIsCartOpen } = useCartStore();
  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* WhatsApp Button - Bottom Left */}
      <a
        href="https://wa.me/916383168050"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      >
        <FaWhatsapp size={28} />
        <span className="absolute left-full ml-4 bg-white text-zinc-900 px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Chat with us
        </span>
      </a>

      {/* Cart Button - Bottom Right */}
      <AnimatePresence>
        {cartItemCount > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-6 right-6 z-50 bg-orange-500 text-zinc-900 p-4 rounded-full shadow-2xl flex items-center justify-center"
          >
            <div className="relative">
              <FaShoppingCart size={24} />
              <span className="absolute -top-4 -right-4 bg-red-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#141414]">
                {cartItemCount}
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
