"use client";

import { motion } from 'framer-motion';
import { FaWhatsapp, FaUtensils, FaStar, FaArrowRight } from 'react-icons/fa';
import { useCartStore } from '../../store/useCartStore';

export default function HeroSection() {
  const { setIsCartOpen } = useCartStore();

  const stats = [
    { label: 'Google Rating', value: '4.9★' },
    { label: 'Happy Guests', value: '12K+' },
    { label: 'Menu Items', value: '80+' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-a-chef-preparing-a-dish-4081-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-b from-black/80 via-black/40 to-[#141414]" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-orange-500 font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
            Est. 2015 — Fine Dining & Café
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white leading-tight tracking-tight mb-8 font-[family-name:var(--font-playfair)]">
            Where Every Dish <br/> 
            Tells a <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">Story</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            An extraordinary culinary journey through bold flavours, artisan brews, and unforgettable moments crafted just for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a 
              href="#menu"
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-orange-500/20"
            >
              <FaUtensils size={18} />
              Explore Menu
            </a>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition flex items-center justify-center gap-2 border border-white/20"
            >
              <FaWhatsapp size={22} className="text-[#25D366]" />
              Order Now
            </button>
          </div>

          {/* Stats Grid - Centered */}
          <div className="grid grid-cols-3 gap-4 md:gap-16 max-w-4xl mx-auto border-t border-white/10 pt-10">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-5xl font-black text-orange-500 font-[family-name:var(--font-playfair)] leading-none mb-2">{stat.value}</p>
                <p className="text-[10px] md:text-sm text-zinc-400 uppercase tracking-[0.2em] font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}
