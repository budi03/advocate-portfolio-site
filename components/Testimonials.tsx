import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Pikiran strategis Pak Ananta tidak tertandingi. Dia menangani sengketa perusahaan yang rumit dan mengamankan penyelesaian yang menguntungkan dalam hitungan minggu.",
    author: "Budi Santoso",
    role: "CEO, TechNusa Group"
  },
  {
    quote: "Selama masa tersulit dalam hidup saya, Ananta & Rekan memberikan bukan hanya pembelaan hukum yang luar biasa, tetapi juga dukungan dan bimbingan yang tulus.",
    author: "Ratna Dewi",
    role: "Klien Privat"
  },
  {
    quote: "Profesional, tajam, dan disegani di ruang sidang. Tipe pengacara yang tepat untuk berada di pihak Anda saat taruhannya tinggi.",
    author: "Hendra Wijaya",
    role: "Pengembang Properti"
  }
];

const Testimonials: React.FC = () => {
  return (
    <SectionWrapper id="testimonials" className="bg-navy-800 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-gold-400 font-bold uppercase tracking-widest text-sm mb-3">Kisah Sukses Klien</h2>
          <h3 className="font-serif text-3xl md:text-4xl text-white">Dipercaya oleh Pemimpin Industri</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-navy-900/50 backdrop-blur-sm p-8 border border-white/5 relative group hover:border-gold-500/30 transition-colors"
            >
              <Quote className="text-gold-500 w-10 h-10 mb-6 opacity-50 group-hover:opacity-100 transition-opacity" />
              <p className="text-slate-300 italic text-lg mb-8 leading-relaxed">
                "{item.quote}"
              </p>
              <div>
                <h4 className="font-serif text-xl text-white">{item.author}</h4>
                <p className="text-gold-400 text-sm uppercase tracking-wide">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;