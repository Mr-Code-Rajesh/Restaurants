"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';

export default function NewsletterSection() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <section className="py-24 bg-[#1a1a1a] border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {subscribed ? (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center py-10"
            >
              <FaCheckCircle size={64} className="text-orange-500 mb-6" />
              <h3 className="text-3xl font-bold text-white font-[family-name:var(--font-playfair)] mb-2">Welcome to the Club!</h3>
              <p className="text-zinc-400">You're now on the VIP list for exclusive updates and priority bookings.</p>
            </motion.div>
          ) : (
            <>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-orange-500" />
                <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-xs">Join the Circle</span>
                <div className="w-8 h-[1px] bg-orange-500" />
              </div>
              
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-playfair)]">
                The Saffron <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">VIP Club</span>
              </h2>
              
              <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
                Be the first to know about our secret seasonal menus, celebrity chef events, and priority table access.
              </p>

              <form onSubmit={handleSubscribe} className="relative max-w-md mx-auto">
                <input 
                  type="email" 
                  required
                  placeholder="Your Email Address"
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-6 py-5 text-white focus:outline-none focus:border-orange-500 transition-colors pr-16"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 bg-orange-500 hover:bg-orange-600 text-zinc-900 px-5 rounded-sm transition-all flex items-center justify-center"
                >
                  <FaPaperPlane size={16} />
                </button>
              </form>
              
              <p className="mt-6 text-zinc-600 text-[10px] uppercase tracking-widest font-bold">
                No Spam. Just Pure Culinary Inspiration.
              </p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
