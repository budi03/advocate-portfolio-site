import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 text-slate-900 font-sans selection:bg-gold-500 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <PracticeAreas />
        <Testimonials />
        <Contact />
      </main>
      <footer className="bg-navy-900 text-slate-400 py-8 text-center border-t border-navy-700">
        <div className="container mx-auto px-4">
          <p className="text-sm font-light">
            © {new Date().getFullYear()} Ananta & Rekan Law Firm. Hak Cipta Dilindungi. <br />
            <span className="text-xs opacity-60 mt-2 block">Iklan Advokat. Hasil masa lalu tidak menjamin hasil serupa di masa depan.</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;