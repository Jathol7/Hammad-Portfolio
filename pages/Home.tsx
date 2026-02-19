
import React from 'react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO, SKILLS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen pt-24">
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-3/5 space-y-8">
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest rounded-full">
                Professional Portfolio 2026
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] text-slate-900">
                Senior Engineering <br />
                <span className="text-blue-600 underline decoration-blue-100 underline-offset-8">for the modern web.</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
                {PERSONAL_INFO.tagline} Focused on delivering clean, efficient, and user-centric frontend solutions.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/projects" className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-slate-200">
                  View Case Studies
                </Link>
                <Link to="/hire-me" className="bg-white border border-slate-200 hover:border-slate-300 text-slate-900 px-8 py-4 rounded-xl font-bold transition-all">
                  About Me
                </Link>
              </div>
            </div>
            <div className="lg:w-2/5">
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-100 rounded-3xl -z-10 rotate-3"></div>
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                  alt="Professional Profile" 
                  className="w-full h-auto rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Skills Bar */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center space-y-4">
                <div className={`text-4xl ${skill.color}`}>
                  <i className={skill.icon}></i>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{skill.name}</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase mt-1">Medium Level</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brief CTA */}
      <section className="py-32">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Proven technical leadership and delivery.</h2>
          <p className="text-lg text-slate-500 mb-10">
            I help companies scale their digital presence by implementing cutting-edge frontend architectures that are fast, accessible, and easy to maintain.
          </p>
          <Link to="/contact" className="text-blue-600 font-bold text-lg hover:underline underline-offset-4">
            Available for new opportunities →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
