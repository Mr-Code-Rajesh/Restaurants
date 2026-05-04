"use client";

import { motion } from 'framer-motion';
import { FaPlusCircle } from 'react-icons/fa';
import { useCartStore } from '../../store/useCartStore';
import { COMBOS } from '../../lib/data';

export default function ComboSection() {
  const { addItem } = useCartStore();

  return (
    <section id="combos" className="py-24 bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4 text-orange-500">Popular Combos</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Get the best value with our chef-curated meal combinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {COMBOS.map((combo, index) => (
            <motion.div
              key={combo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col sm:flex-row group"
            >
              <div className="sm:w-2/5 h-64 sm:h-auto relative overflow-hidden">
                <img 
                  src={combo.image} 
                  alt={combo.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{combo.name}</h3>
                  <ul className="text-zinc-400 space-y-1 mb-6 list-disc list-inside">
                    {combo.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-end justify-between mt-auto">
                  <div>
                    <p className="text-zinc-500 line-through text-sm">₹{combo.originalPrice}</p>
                    <p className="text-3xl font-extrabold text-white">₹{combo.price}</p>
                  </div>
                  <button
                    onClick={() => addItem({ ...combo, quantity: 1 })}
                    className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full transition-colors flex items-center justify-center shadow-lg shadow-orange-500/30"
                  >
                    <FaPlusCircle size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
