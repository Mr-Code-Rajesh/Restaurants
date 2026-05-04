"use client";

import { motion } from 'framer-motion';
import { FaPlayCircle, FaHeart, FaComment, FaShare } from 'react-icons/fa';
import { REELS } from '../../lib/data';

export default function ReelsSection() {
  return (
    <section className="py-24 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-white mb-4">Taste The Experience</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Swipe through our latest culinary creations.
          </p>
        </div>

        {/* Reels Container */}
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar" style={{ scrollbarWidth: 'none' }}>
          {REELS.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[300px] h-[500px] md:min-w-[350px] md:h-[600px] relative rounded-3xl overflow-hidden snap-center flex-shrink-0 bg-zinc-900 group shadow-2xl"
            >
              <img 
                src={reel.videoPlaceholder} 
                alt={reel.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />
              
              {/* Fake Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FaPlayCircle size={64} className="text-white/80" />
              </div>

              {/* Reel Info */}
              <div className="absolute bottom-6 left-6 right-16">
                <h3 className="text-white font-bold text-xl mb-2">{reel.title}</h3>
                <p className="text-white/80 text-sm line-clamp-2">Our chef's special preparation. Freshly made with premium ingredients. ✨</p>
              </div>

              {/* Side Actions */}
              <div className="absolute bottom-6 right-4 flex flex-col gap-6 items-center">
                <button className="text-white hover:text-red-500 transition-colors flex flex-col items-center gap-1">
                  <FaHeart size={28} />
                  <span className="text-xs font-medium">1.2k</span>
                </button>
                <button className="text-white hover:text-blue-400 transition-colors flex flex-col items-center gap-1">
                  <FaComment size={28} />
                  <span className="text-xs font-medium">45</span>
                </button>
                <button className="text-white hover:text-green-400 transition-colors flex flex-col items-center gap-1">
                  <FaShare size={28} />
                  <span className="text-xs font-medium">Share</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
