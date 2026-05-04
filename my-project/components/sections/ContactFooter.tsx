"use client";

import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaPhone, FaMapMarkerAlt, FaEnvelope, FaUtensils } from 'react-icons/fa';

export default function ContactFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-zinc-950 text-white pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">

          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-orange-500 p-3 rounded-2xl text-white">
                <FaUtensils size={24} />
              </div>
              <span className="text-3xl font-extrabold tracking-tighter">
                Liceron <span className="text-orange-500">Dine</span>
              </span>
            </div>

            <p className="text-xl text-zinc-400 mb-12 max-w-md">
              Bringing the finest gourmet experiences straight to your doorstep and heart.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-orange-500 shrink-0">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-zinc-400">123 Gourmet Avenue, Food City, 600001</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-orange-500 shrink-0">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  <p className="text-zinc-400">+91 63831 68050</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-orange-500 shrink-0">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-zinc-400">hello@licerondine.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://wa.me/916383168050" className="bg-zinc-900 p-4 rounded-2xl hover:bg-orange-500 transition-all text-white">
                <FaWhatsapp size={24} />
              </a>
              <a href="#" className="bg-zinc-900 p-4 rounded-2xl hover:bg-orange-500 transition-all text-white">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="bg-zinc-900 p-4 rounded-2xl hover:bg-orange-500 transition-all text-white">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="bg-zinc-900 p-4 rounded-2xl hover:bg-orange-500 transition-all text-white">
                <FaTwitter size={24} />
              </a>
            </div>
          </motion.div>

          {/* Right: Map Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-[3rem] overflow-hidden border border-zinc-800 shadow-2xl relative group"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.111816912345!2d80.245!3d13.065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526610!2sChennai!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </motion.div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm">
            © {currentYear} Liceron Dine. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-zinc-500">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
