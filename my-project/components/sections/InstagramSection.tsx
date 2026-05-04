"use client";

import { motion } from 'framer-motion';
import { FaInstagram, FaExternalLinkAlt } from 'react-icons/fa';
import { INSTAGRAM_POSTS } from '../../lib/data';

export default function InstagramSection() {
  // Use the images from data or fallbacks if not enough
  const posts = INSTAGRAM_POSTS || [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
    "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80",
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    "https://images.unsplash.com/photo-1506084868730-3423e9339e05?w=800&q=80",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=800&q=80",
    "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80",
  ];

  return (
    <section className="py-24 bg-[#141414] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-xs">Instagram Feed</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-playfair)] text-white">
              Follow Our <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">Journey</span>
            </h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 text-white/80 font-medium">
              <FaInstagram size={24} className="text-orange-500" />
              <span>@saffron.restaurant</span>
            </div>
            <a 
              href="https://instagram.com" 
              target="_blank"
              className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-3 text-white"
            >
              <FaInstagram size={16} />
              Follow Us
            </a>
          </div>
        </div>

        {/* Dynamic Grid with unique entrance animation */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: i * 0.05,
                ease: [0.215, 0.61, 0.355, 1]
              }}
              whileHover={{ 
                scale: 0.98,
                transition: { duration: 0.2 }
              }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <img 
                src={post} 
                alt={`Instagram Post ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay on hover */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-orange-500/80 backdrop-blur-[2px] flex items-center justify-center transition-all duration-300"
              >
                <div className="text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <FaInstagram size={32} className="mx-auto mb-2" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">View Post</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        {/* Decorative background element */}
        <div className="mt-12 flex justify-center">
          <div className="w-px h-24 bg-gradient-to-b from-orange-500 to-transparent opacity-30" />
        </div>
      </div>
    </section>
  );
}
