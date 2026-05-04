"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const FAQS = [
  {
    question: "Do you offer valet parking?",
    answer: "Yes, we provide complimentary valet parking for all our guests at the main entrance of Saffron Restaurant & Café."
  },
  {
    question: "Can I book for large private parties?",
    answer: "Absolutely. We have a dedicated private dining area for groups of 10 to 50 people. Please use our Event Booking section or call us directly."
  },
  {
    question: "Do you have vegan and gluten-free options?",
    answer: "Yes, our menu is carefully curated to include a variety of vegan and gluten-free dishes. Check the 'VEG' and 'Trend' tags on our digital menu."
  },
  {
    question: "What is the dress code?",
    answer: "We recommend a smart-casual dress code to match the premium atmosphere of our dining experience."
  }
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#141414]">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-orange-500" />
            <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-xs">Help & Info</span>
            <div className="w-8 h-[1px] bg-orange-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-playfair)]">
            Everything You <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">Need to Know</span>
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index}
              className="border border-white/5 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-bold font-[family-name:var(--font-playfair)] text-lg">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  className="text-orange-500"
                >
                  <FaChevronDown />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white/[0.02]"
                  >
                    <p className="p-6 text-zinc-400 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
