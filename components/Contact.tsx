import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" className="bg-white">
      <div className="grid lg:grid-cols-2 gap-16">

        {/* Contact Info */}
        <div>
          <h2 className="text-gold-600 font-bold uppercase tracking-widest text-sm mb-3">Hubungi Kami</h2>
          <h3 className="font-serif text-4xl md:text-5xl text-navy-900 mb-8">Amankan Masa Depan Anda. <br />Bertindak Sekarang.</h3>
          <p className="text-slate-600 text-lg mb-10 max-w-md">
            Tantangan hukum membutuhkan tindakan segera dan tegas. Hubungi kami hari ini untuk konsultasi rahasia mengenai kasus Anda.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-navy-50 p-3 rounded-full text-gold-600">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy-900 uppercase tracking-wide text-sm mb-1">Telepon</h4>
                <p className="text-slate-600 text-lg hover:text-gold-600 transition-colors cursor-pointer">+62 21 555 0198</p>
                <p className="text-slate-400 text-sm">Senin-Jumat, 08:00 - 18:00 WIB</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-navy-50 p-3 rounded-full text-gold-600">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy-900 uppercase tracking-wide text-sm mb-1">Email</h4>
                <p className="text-slate-600 text-lg hover:text-gold-600 transition-colors cursor-pointer">info@anantalaw.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-navy-50 p-3 rounded-full text-gold-600">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy-900 uppercase tracking-wide text-sm mb-1">Kantor</h4>
                <p className="text-slate-600 text-lg">Equity Tower, Lantai 45, SCBD<br />Jl. Jend. Sudirman, Jakarta 12190</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 p-8 md:p-10 rounded-sm border border-slate-200 shadow-lg"
        >
          <h4 className="font-serif text-2xl text-navy-900 mb-6">Ajukan Konsultasi</h4>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-800 uppercase tracking-wide">Nama Depan</label>
                <input type="text" className="w-full bg-white border border-slate-300 p-3 focus:outline-none focus:border-gold-500 transition-colors" placeholder="Budi" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy-800 uppercase tracking-wide">Nama Belakang</label>
                <input type="text" className="w-full bg-white border border-slate-300 p-3 focus:outline-none focus:border-gold-500 transition-colors" placeholder="Santoso" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-navy-800 uppercase tracking-wide">Alamat Email</label>
              <input type="email" className="w-full bg-white border border-slate-300 p-3 focus:outline-none focus:border-gold-500 transition-colors" placeholder="budi@contoh.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-navy-800 uppercase tracking-wide">Jenis Kasus</label>
              <select className="w-full bg-white border border-slate-300 p-3 focus:outline-none focus:border-gold-500 transition-colors text-slate-600">
                <option>Hukum Korporasi</option>
                <option>Pidana & Litigasi</option>
                <option>Hukum Keluarga</option>
                <option>Sengketa Perdata</option>
                <option>Lainnya</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-navy-800 uppercase tracking-wide">Pesan</label>
              <textarea rows={4} className="w-full bg-white border border-slate-300 p-3 focus:outline-none focus:border-gold-500 transition-colors" placeholder="Jelaskan secara singkat masalah hukum Anda..." />
            </div>

            <button type="button" className="w-full bg-gold-500 text-navy-900 font-bold uppercase tracking-widest py-4 hover:bg-gold-600 transition-colors flex items-center justify-center gap-2">
              Kirim Permintaan <ArrowRight size={18} />
            </button>
            <p className="text-xs text-slate-400 text-center mt-4">
              Semua komunikasi bersifat pribadi dan rahasia.
            </p>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;