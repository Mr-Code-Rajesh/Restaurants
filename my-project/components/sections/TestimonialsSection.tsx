"use client";

import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { TESTIMONIALS } from '../../lib/data';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-zinc-900 mb-4">What Our Guests Say</h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            We take pride in every meal we serve. Here are some words from our regular diners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-zinc-50 p-8 rounded-[2rem] relative group hover:bg-zinc-100 transition-colors"
            >
              <FaQuoteLeft className="text-orange-200 text-4xl mb-4 group-hover:text-orange-300 transition-colors" />
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={i < testimonial.rating ? 'text-orange-500' : 'text-zinc-200'}
                    size={16}
                  />
                ))}
              </div>
              <p className="text-zinc-700 italic mb-6 leading-relaxed">
                "{testimonial.review}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center font-bold text-orange-600">
                  {testimonial.name.charAt(0)}
                </div>
                <h4 className="font-bold text-zinc-900">{testimonial.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
