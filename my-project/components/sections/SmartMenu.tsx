"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaStar, FaArrowRight } from 'react-icons/fa';
import { useCartStore } from '../../store/useCartStore';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../lib/data';

export default function SmartMenu() {
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0]);
  const { addItem } = useCartStore();

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-[#141414] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-xs">Our Menu</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-playfair)]">
              Curated for <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">Every Craving</span>
            </h2>
          </div>
          <a 
            href="#reservations" 
            className="border border-zinc-700 hover:border-orange-500 px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-3 group"
          >
            Order Now
            <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-8 border-b border-zinc-800 mb-12">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`relative pb-4 text-sm font-bold tracking-widest uppercase transition-all ${
                activeTab === category ? 'text-orange-500' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {activeTab === category && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                />
              )}
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#1a1a1a] rounded-sm overflow-hidden border border-zinc-800/50 hover:border-zinc-700 transition-all group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Single Tag System */}
                  {item.tag && (
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 text-[10px] font-black tracking-widest uppercase rounded-sm backdrop-blur-md ${
                        item.tag === 'Popular' ? 'bg-[#3d301d] text-[#fbbf24]' :
                        item.tag === "Chef's Pick" ? 'bg-[#3d1d1d] text-[#f87171]' :
                        item.tag === 'New' ? 'bg-[#1d2d3d] text-[#60a5fa]' :
                        'bg-[#3d2a1d] text-[#fb923c]' // Trend
                      }`}>
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex gap-1 mb-3 text-orange-500/80">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={10} fill={i < (item.rating || 5) ? "currentColor" : "none"} className={i < (item.rating || 5) ? "" : "stroke-zinc-600"} />
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] mb-2 group-hover:text-orange-500 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-zinc-500 text-xs mb-6 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-orange-500 font-bold text-xl font-[family-name:var(--font-playfair)]">₹{item.price}</span>
                      <span className="text-zinc-600 text-[10px] ml-1 uppercase tracking-tighter">/ plate</span>
                    </div>
                    <button
                      onClick={() => addItem({ ...item, quantity: 1 })}
                      className="bg-orange-500 hover:bg-orange-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg shadow-orange-500/10 active:scale-90"
                    >
                      <FaPlus size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
