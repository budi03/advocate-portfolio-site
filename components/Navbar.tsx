import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Scale, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Tentang Kami", href: "#about" },
    { name: "Layanan", href: "#practice" },
    { name: "Testimoni", href: "#testimonials" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-navy-900/90 backdrop-blur-md shadow-lg py-4 border-b border-white/10"
          : "bg-transparent py-6"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-gold-500 p-1.5 rounded-sm">
            <Scale className="text-navy-900 w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-lg leading-tight tracking-wide font-bold uppercase transition-colors ${isScrolled ? "text-slate-100" : "text-white"}`}>
              Ananta
            </span>
            <span className={`text-[10px] tracking-[0.2em] uppercase font-medium ${isScrolled ? "text-gold-400" : "text-slate-300"}`}>
              & Rekan
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-gold-400 ${isScrolled ? "text-slate-300" : "text-slate-200"
                }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold text-sm uppercase tracking-wide rounded-sm transition-all hover:shadow-[0_0_15px_rgba(197,160,89,0.4)]"
          >
            Konsultasi
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-navy-900 border-t border-white/10 absolute w-full"
        >
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-gold-400 font-serif text-xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 px-6 py-3 bg-gold-500 text-navy-900 text-center font-bold uppercase tracking-wide"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Jadwalkan Konsultasi
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;