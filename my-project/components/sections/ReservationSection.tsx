"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa';

export default function ReservationSection() {
  const WHATSAPP_NUMBER = "916383168050";
  const PHONE_NUMBER = "+91 63831 68050";

  const [formData, setFormData] = useState({
    name: '',
    guests: '2',
    date: '',
    time: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi! I'd like to reserve a table:\n\n*Name:* ${formData.name}\n*Guests:* ${formData.guests}\n*Date:* ${formData.date}\n*Time:* ${formData.time}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="reservations" className="relative py-32 flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1920&q=80')" }}
      />
      <div className="absolute inset-0 z-10 bg-black/70 backdrop-blur-[1px]" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-orange-500" />
              <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-xs">Table Reservation</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 font-[family-name:var(--font-playfair)] leading-tight">
              Reserve Your <br />
              <span className="text-orange-500 font-[family-name:var(--font-dancing)] italic font-medium lowercase">Perfect</span> Evening
            </h2>

            <p className="text-zinc-400 text-lg mb-10 font-[family-name:var(--font-playfair)] italic leading-relaxed">
              From intimate dinners for two to grand celebrations — we craft every occasion into an unforgettable memory.
            </p>

            <div className="flex items-center gap-6">
              <a 
                href={`tel:${WHATSAPP_NUMBER}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                  <FaPhoneAlt size={16} className="text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-1">Call for Booking</p>
                  <p className="text-white font-bold">{PHONE_NUMBER}</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-3">Your Name</label>
                  <input 
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-3">Guests</label>
                  <select 
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(num => (
                      <option key={num} value={num} className="bg-[#1a1a1a]">{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-3">Date</label>
                  <input 
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-3">Time</label>
                  <input 
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-zinc-900 py-5 rounded-sm font-black text-sm uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl shadow-orange-500/10 mt-4"
              >
                <FaWhatsapp size={20} />
                Confirm via WhatsApp
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
