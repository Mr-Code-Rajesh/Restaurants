"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaGlassCheers } from 'react-icons/fa';

const WHATSAPP_NUMBER = "+916383168050";

export default function EventBookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    eventType: 'Birthday Party',
    guests: '20',
    date: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I'm interested in booking an event:\n\n*Name:* ${formData.name}\n*Event Type:* ${formData.eventType}\n*Guests:* ${formData.guests}\n*Requested Date:* ${formData.date}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="py-24 bg-zinc-900 text-white relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <FaGlassCheers size={56} className="text-orange-500 mb-6" />
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Host Your <span className="text-orange-500">Events</span> With Us</h2>
            <p className="text-xl text-zinc-400 mb-8">
              From corporate gatherings to intimate celebrations, we provide the perfect setting and gourmet catering for your special moments.
            </p>
            <ul className="space-y-4 text-zinc-300">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-500 text-sm">✓</div>
                Customizable Menu Options
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-500 text-sm">✓</div>
                Dedicated Event Coordinator
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-500 text-sm">✓</div>
                Premium Sound & Lighting
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-800 p-8 sm:p-10 rounded-[3rem] border border-zinc-700 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-white"
                  placeholder="Enter your name"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Event Type</label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-white"
                  >
                    <option>Birthday Party</option>
                    <option>Corporate Event</option>
                    <option>Wedding Celebration</option>
                    <option>Private Dinner</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Est. Guests</label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-white"
                    placeholder="20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Requested Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg shadow-orange-500/20 mt-4"
              >
                <FaWhatsapp size={24} />
                Inquire via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
