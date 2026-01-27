import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center bg-navy-900 overflow-hidden">

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80"
          alt="Law Office Library"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-navy-900/40" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center">

        {/* Text Content */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 mb-6 border-l-2 border-gold-500 pl-4">
              <span className="text-gold-400 tracking-[0.2em] uppercase text-sm font-semibold">
                Est. 2008
              </span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-medium leading-[1.1] mb-8">
              Membela Hak, <br />
              Menjaga <span className="text-gold-500 italic">Integritas</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-10 max-w-lg">
              Mitra hukum terpercaya untuk litigasi tingkat tinggi, hukum korporasi, dan perlindungan aset. Ketika reputasi adalah segalanya, pilih Ananta & Rekan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gold-500 text-navy-900 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-gold-400 transition-colors"
              >
                Konsultasi Gratis <ChevronRight size={16} />
              </motion.a>
              <motion.a
                href="#practice"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white/20 text-white font-semibold uppercase tracking-widest text-sm flex items-center justify-center hover:bg-white/5 transition-colors"
              >
                Layanan Kami
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Lawyer Image / Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden md:block relative h-full min-h-[500px]"
        >
          {/* Abstract decorative elements */}
          <div className="absolute top-10 right-10 w-64 h-64 border border-gold-500/30 rounded-full" />
          <div className="absolute bottom-10 left-10 w-40 h-40 border border-white/10 rounded-full" />

          {/* Portrait */}
          <div className="relative z-10 w-full h-[600px] rounded-sm overflow-hidden shadow-2xl border-r-4 border-b-4 border-gold-500/50">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Ananta Yuna Attorney"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900 to-transparent h-32" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Gulir</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-gold-500 to-white/0" />
      </motion.div>
    </section>
  );
};

export default Hero;