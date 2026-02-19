
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import GeminiChat from './components/GeminiChat';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import HireMe from './pages/HireMe';
import Contact from './pages/Contact';

const App: React.FC = () => {
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/hire-me" element={<HireMe />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="relative z-10 py-20 border-t border-slate-100 bg-slate-50 mt-20">
        <div className="container mx-auto px-6">
           <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2 space-y-6">
                <div className="flex items-center gap-2">
                  <div className="w-14 h-14 flex items-center justify-center"><img src="/images/Logo-3.png" alt="" /></div>
                  <span className="font-bold text-xl tracking-tight text-slate-900">Hammad Arshad<span className="text-blue-600">.</span></span>
                </div>
                <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                  Specializing in React-driven architectures and scalable frontend solutions for enterprise-grade digital products.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-900">Explore</p>
                <div className="flex flex-col gap-3 text-sm font-semibold text-slate-500">
                  <a href="/#/about" className="hover:text-blue-600 transition-colors">Philosophy</a>
                  <a href="/#/projects" className="hover:text-blue-600 transition-colors">Portfolio</a>
                  <a href="/#/hire-me" className="hover:text-blue-600 transition-colors">Inquiry</a>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-900">Social</p>
                <div className="flex flex-col gap-3 text-sm font-semibold text-slate-500">
                  <a href="https://www.linkedin.com/in/hammad-arshad-691553379/" target="_blank" rel="noopener noreferrer"className="hover:text-blue-700 transition-colors"><i className="fa-brands fa-linkedin-in"></i></a>
                  <a href="https://github.com/Jathol7" target="_blank" rel="noopener noreferrer"className="hover:text-blue-700 transition-colors"><i className="fa-brands fa-github"></i></a>
                  <a href="https://x.com/HammadArsh35129" target="_blank" rel="noopener noreferrer"className="hover:text-blue-700 transition-colors"><i className="fa-brands fa-square-x-twitter"></i></a>
                </div>
              </div>
           </div>
           <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
             <p className="text-xs font-bold text-slate-400">© 2026 Hammad Arshad. Designed for Excellence.</p>
             <div className="flex items-center gap-6">
               <span className="text-[10px] uppercase tracking-widest font-black text-slate-300 italic">LHR • ISB • SWL</span>
             </div>
           </div>
        </div>
      </footer>

      <GeminiChat />
    </div>
  );
};

export default App;
