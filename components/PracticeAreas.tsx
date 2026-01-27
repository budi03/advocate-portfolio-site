import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Briefcase, Gavel, HeartHandshake, Shield, Users, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const practices = [
  {
    icon: Briefcase,
    title: "Hukum Korporasi",
    desc: "Nasihat strategis untuk merger, akuisisi, dan sengketa komersial bernilai tinggi."
  },
  {
    icon: Shield,
    title: "Pidana & Litigasi",
    desc: "Perlindungan agresif atas hak-hak Anda dalam investigasi kriminal dan tuntutan hukum."
  },
  {
    icon: HeartHandshake,
    title: "Hukum Keluarga",
    desc: "Panduan penuh empati melalui perceraian, hak asuh, dan pembagian aset yang kompleks."
  },
  {
    icon: Gavel,
    title: "Sengketa Perdata",
    desc: "Advokasi ruang sidang tanpa henti untuk sengketa kontrak, penipuan, dan klaim kewajiban."
  },
  {
    icon: Users,
    title: "Hukum Ketenagakerjaan",
    desc: "Mewakili eksekutif dan perusahaan dalam pesangon, diskriminasi, dan kepatuhan."
  },
  {
    icon: FileText,
    title: "Waris & Aset",
    desc: "Mengamankan warisan Anda melalui wasiat, perwalian, dan perencanaan suksesi yang teliti."
  }
];

const PracticeAreas: React.FC = () => {
  return (
    <SectionWrapper id="practice" className="bg-slate-50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-gold-600 font-bold uppercase tracking-widest text-sm mb-3">Keahlian Kami</h2>
        <h3 className="font-serif text-4xl md:text-5xl text-navy-900 mb-6">Solusi Hukum Komprehensif</h3>
        <p className="text-slate-600 text-lg">
          Kami mengkhususkan diri dalam masalah hukum kompleks di mana presisi, strategi, dan pengalaman adalah segalanya.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {practices.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -10 }}
            className="group bg-white p-8 rounded-sm shadow-sm border border-slate-100 hover:shadow-xl hover:border-gold-500/30 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-navy-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors duration-300">
              <item.icon className="w-6 h-6 text-navy-900 group-hover:text-white transition-colors duration-300" />
            </div>
            <h4 className="font-serif text-2xl text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">
              {item.title}
            </h4>
            <p className="text-slate-600 leading-relaxed text-sm">
              {item.desc}
            </p>
            <a href="#contact" className="inline-block mt-6 text-xs font-bold uppercase tracking-widest text-gold-600 group-hover:text-navy-900 underline underline-offset-4 decoration-transparent group-hover:decoration-navy-900 transition-all">
              Pelajari Lebih Lanjut
            </a>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default PracticeAreas;