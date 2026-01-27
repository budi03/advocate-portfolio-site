import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Award, BookOpen, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-white">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Image Grid */}
        <div className="relative order-2 md:order-1">
          <div className="grid grid-cols-2 gap-4">
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Courthouse"
              className="w-full h-64 object-cover rounded-sm shadow-md"
            />
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              src="https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Legal Books"
              className="w-full h-64 object-cover rounded-sm shadow-md mt-12"
            />
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-slate-50 border border-slate-100" />
        </div>

        {/* Content */}
        <div className="order-1 md:order-2">
          <h2 className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4">Tentang Ananta Yuna</h2>
          <h3 className="font-serif text-4xl md:text-5xl text-navy-900 mb-8 leading-tight">
            Advokat Teguh Penegak Keadilan dan Integritas
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6 text-lg">
            Dengan pengalaman lebih dari 7 tahun dalam litigasi tingkat tinggi, Ananta Yuna telah membangun reputasi atas dedikasi tak tergoyahkan kepada kliennya. Ia percaya bahwa representasi hukum sejati melampaui ruang sidang—ini tentang melindungi masa depan, reputasi, dan ketenangan pikiran Anda.
          </p>
          <p className="text-slate-600 leading-relaxed mb-10">
            Sebagai lulusan terbaik dari Fakultas Hukum Universitas Indonesia, Ananta mendirikan Ananta & Rekan dengan satu misi: memberikan nasihat hukum setingkat korporasi multinasional dengan sentuhan personal firma butik.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Award, label: "Terpercaya", sub: "Top Lawyer 2023" },
              { icon: BookOpen, label: "Publikasi", sub: "Pakar Hukum" },
              { icon: Scale, label: "Terbukti", sub: "98% Tingkat Sukses" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="flex flex-col gap-3 p-4 border border-slate-100 bg-slate-50 rounded-sm"
              >
                <item.icon className="text-gold-500 w-8 h-8" />
                <div>
                  <h4 className="font-serif font-bold text-navy-900">{item.label}</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">{item.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* <div className="mt-10">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Signature_sample.svg" 
              alt="Tanda Tangan" 
              className="h-12 opacity-60" 
            />
          </div> */}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;