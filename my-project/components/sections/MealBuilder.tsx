"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUtensils, FaPepperHot, FaPlus } from 'react-icons/fa';
import { useCartStore } from '../../store/useCartStore';

const BASES = [
  { name: 'Basmati Rice', price: 100 },
  { name: 'Hakka Noodles', price: 120 },
  { name: 'Quinoa', price: 150 },
];

const ADDONS = [
  { name: 'Grilled Chicken', price: 150 },
  { name: 'Paneer Tikka', price: 120 },
  { name: 'Roasted Veggies', price: 80 },
  { name: 'Fried Egg', price: 40 },
];

const SPICE_LEVELS = ['Mild', 'Medium', 'Spicy'];

export default function MealBuilder() {
  const { addItem } = useCartStore();
  const [selectedBase, setSelectedBase] = useState(BASES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [spiceLevel, setSpiceLevel] = useState(SPICE_LEVELS[1]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    let price = selectedBase.price;
    selectedAddons.forEach(addonName => {
      const addon = ADDONS.find(a => a.name === addonName);
      if (addon) price += addon.price;
    });
    setTotalPrice(price);
  }, [selectedBase, selectedAddons]);

  const toggleAddon = (addonName: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonName) 
        ? prev.filter(name => name !== addonName)
        : [...prev, addonName]
    );
  };

  const handleAddToCart = () => {
    addItem({
      id: `custom-meal-${Date.now()}`,
      name: "Custom Built Bowl",
      price: totalPrice,
      quantity: 1,
      options: {
        base: selectedBase.name,
        addons: selectedAddons,
        spiceLevel: spiceLevel
      }
    });
    // Reset after adding
    setSelectedBase(BASES[0]);
    setSelectedAddons([]);
    setSpiceLevel(SPICE_LEVELS[1]);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&q=80" 
              alt="Custom Meal Bowl" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-bold mb-2">Build Your Perfect Bowl</h3>
              <p className="text-lg text-white/80">Tailor every ingredient to your taste.</p>
            </div>
          </motion.div>

          {/* Builder UI */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            {/* Step 1: Base */}
            <div>
              <h4 className="text-xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                Choose Base
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {BASES.map(base => (
                  <button
                    key={base.name}
                    onClick={() => setSelectedBase(base)}
                    className={`p-4 rounded-2xl border-2 text-center transition-all ${
                      selectedBase.name === base.name 
                        ? 'border-orange-500 bg-orange-50 text-orange-700 font-bold' 
                        : 'border-zinc-200 hover:border-orange-200 text-zinc-600'
                    }`}
                  >
                    {base.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Add-ons */}
            <div>
              <h4 className="text-xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                Proteins & Veggies
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {ADDONS.map(addon => (
                  <button
                    key={addon.name}
                    onClick={() => toggleAddon(addon.name)}
                    className={`p-4 rounded-2xl border-2 text-left flex justify-between items-center transition-all ${
                      selectedAddons.includes(addon.name)
                        ? 'border-orange-500 bg-orange-50 text-orange-700 font-bold'
                        : 'border-zinc-200 hover:border-orange-200 text-zinc-600'
                    }`}
                  >
                    <span>{addon.name}</span>
                    <span className="text-sm">+₹{addon.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Spice */}
            <div>
              <h4 className="text-xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                Spice Level
              </h4>
              <div className="flex bg-zinc-100 p-1 rounded-full">
                {SPICE_LEVELS.map(level => (
                  <button
                    key={level}
                    onClick={() => setSpiceLevel(level)}
                    className={`flex-1 py-3 rounded-full text-center font-medium transition-all flex items-center justify-center gap-2 ${
                      spiceLevel === level
                        ? 'bg-white shadow-md text-orange-600'
                        : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    {level === 'Spicy' && <FaPepperHot />}
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary & Add */}
            <div className="pt-6 border-t border-zinc-200 flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">Total Price</p>
                <p className="text-4xl font-extrabold text-zinc-900">₹{totalPrice}</p>
              </div>
              <button
                onClick={handleAddToCart}
                className="bg-zinc-900 hover:bg-zinc-800 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 transition-colors"
              >
                <FaUtensils />
                Add to Order
              </button>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
