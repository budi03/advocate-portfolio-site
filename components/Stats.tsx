import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "300+", label: "Kasus Dimenangkan" },
  { value: "Rp 10M+", label: "Aset Klien Diamankan" },
  { value: "7", label: "Tahun Pengalaman" },
  { value: "24/7", label: "Dukungan Klien" },
];

const Stats: React.FC = () => {
  return (
    <section className="bg-navy-900 py-16 border-y border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <h4 className="text-3xl md:text-5xl font-serif text-gold-400 font-bold mb-2">
                {stat.value}
              </h4>
              <p className="text-slate-400 text-sm uppercase tracking-widest font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;