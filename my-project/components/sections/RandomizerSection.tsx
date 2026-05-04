"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaDice, FaPlus } from 'react-icons/fa';
import { useCartStore } from '../../store/useCartStore';
import { MENU_ITEMS } from '../../lib/data';

export default function RandomizerSection() {
  const [randomItem, setRandomItem] = useState<typeof MENU_ITEMS[0] | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const { addItem } = useCartStore();

  const handleSuggest = () => {
    setIsSpinning(true);
    setRandomItem(null);
    
    // Simulate thinking/spinning
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * MENU_ITEMS.length);
      setRandomItem(MENU_ITEMS[randomIndex]);
      setIsSpinning(false);
    }, 800);
  };

  return (
    <section className="py-24 bg-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold text-zinc-900 mb-6">What Should I Eat?</h2>
        <p className="text-lg text-zinc-600 mb-10 max-w-2xl mx-auto">
          Can't decide? Let our culinary algorithm choose the perfect dish for your mood right now.
        </p>

        <button 
          onClick={handleSuggest}
          disabled={isSpinning}
          className={`bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-xl flex items-center justify-center gap-3 mx-auto transition-all shadow-xl shadow-orange-500/30 ${isSpinning ? 'opacity-70 scale-95' : 'hover:scale-105'}`}
        >
          <FaDice size={24} className={isSpinning ? "animate-spin" : ""} />
          {isSpinning ? 'Finding perfection...' : 'Suggest a Dish'}
        </button>

        <div className="mt-12 min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {randomItem && !isSpinning && (
              <motion.div
                key={randomItem.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl max-w-md w-full border border-orange-100 relative overflow-hidden"
              >
                {/* Decorative blob */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-orange-100 rounded-full blur-2xl" />

                <div className="relative z-10">
                  <div className="h-48 w-full rounded-2xl overflow-hidden mb-6 relative shadow-inner">
                    <img 
                      src={randomItem.image} 
                      alt={randomItem.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-4 right-4 bg-white text-zinc-900 px-3 py-1 rounded-full font-bold text-sm shadow-md">
                      ₹{randomItem.price}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-zinc-900 mb-2">{randomItem.name}</h3>
                  <p className="text-zinc-500 mb-6">{randomItem.description}</p>
                  
                  <button 
                    onClick={() => addItem({ ...randomItem, quantity: 1 })}
                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    <FaPlus />
                    I'll have this!
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
