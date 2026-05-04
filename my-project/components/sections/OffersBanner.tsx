"use client";

import { motion } from 'framer-motion';
import { OFFERS } from '../../lib/data';

export default function OffersBanner() {
  return (
    <div className="bg-orange-500 overflow-hidden py-3">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
      >
        {/* We duplicate the offers twice to create an infinite seamless loop */}
        {[...OFFERS, ...OFFERS, ...OFFERS, ...OFFERS].map((offer, i) => (
          <div key={i} className="mx-8 text-white font-bold text-lg flex-shrink-0">
            {offer}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
