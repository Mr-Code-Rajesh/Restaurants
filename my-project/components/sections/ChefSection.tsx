"use client";

import { motion } from 'framer-motion';

export default function ChefSection() {
  return (
    <section id="about" className="py-24 bg-[#141414] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side with Decorative Elements */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-sm overflow-hidden aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=800&q=80" 
                alt="Chef at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay" />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-8 -right-8 z-20 bg-orange-500 text-zinc-900 p-8 rounded-full shadow-2xl flex flex-col items-center justify-center text-center leading-none"
            >
              <span className="text-3xl font-black font-[family-name:var(--font-playfair)]">25+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Years of<br/>Expertise</span>
            </motion.div>

            {/* Decorative frame */}
            <div className="absolute top-10 left-10 -right-10 -bottom-10 border border-orange-500/30 -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-xs">Our Story</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 font-[family-name:var(--font-playfair)] leading-tight">
              Culinary Art <br />
              <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">Mastered</span>
            </h2>

            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed font-[family-name:var(--font-playfair)] italic">
              <p>
                "Cooking is not just about ingredients; it's about the soul you pour into every plate. At Saffron, we don't just serve food—we craft experiences that linger in your memory long after the last bite."
              </p>
              <p className="text-base not-italic font-sans text-zinc-500">
                Founded in 2015, Saffron began with a simple mission: to bring authentic, high-end flavours to a contemporary setting. Our head chef, with decades of experience in Michelin-starred kitchens, leads a team dedicated to precision, passion, and perfection.
              </p>
            </div>

            <div className="mt-12 flex flex-col gap-2">
              <p className="text-white font-bold text-2xl font-[family-name:var(--font-playfair)]">Chef Marcus Vane</p>
              <p className="text-orange-500 text-xs font-bold uppercase tracking-widest">Executive Chef & Founder</p>
              <div className="mt-4 flex items-center gap-4">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Signature_of_Gordon_Ramsay.svg" 
                  alt="Signature" 
                  className="h-12 invert opacity-50 grayscale"
                />
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
