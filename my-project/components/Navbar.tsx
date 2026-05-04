"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUtensils, FaBars, FaTimes } from 'react-icons/fa';
import { useCartStore } from '../store/useCartStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, setIsCartOpen } = useCartStore();

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Combos', href: '#combos' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center sm:items-start gap-0 group">
          <span className={`text-2xl font-black tracking-[0.2em] uppercase font-[family-name:var(--font-playfair)] ${isScrolled ? 'text-zinc-900' : 'text-white'}`}>
            Saffron
          </span>
          <span className={`text-[10px] tracking-[0.3em] uppercase font-bold -mt-1 ${isScrolled ? 'text-orange-500' : 'text-orange-400'}`}>
            Restaurant & Café
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs font-bold tracking-[0.2em] uppercase hover:text-orange-500 transition-colors ${isScrolled ? 'text-zinc-700' : 'text-white'
                }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="#reservations"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-lg shadow-orange-500/20"
          >
            Reserve Table
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden p-2 ${isScrolled ? 'text-zinc-900' : 'text-zinc-900 lg:text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-zinc-100 flex flex-col p-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-zinc-800 font-medium text-lg hover:text-orange-500"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
