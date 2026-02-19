
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <div className="md:w-1/3">
            <img 
              src="/images/About-test.jpg" 
              alt="Office" 
              className="w-full rounded-2xl shadow-lg mb-8"
            />
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Location</h4>
                <p className="font-semibold">{PERSONAL_INFO.location}</p>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Experience</h4>
                <p className="font-semibold">{PERSONAL_INFO.experience}</p>
              </div>
              <div className="flex gap-4 pt-4">
                <a href="https://www.linkedin.com/in/hammad-arshad-691553379/" target="_blank" rel="noopener noreferrer"className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a href="https://github.com/Jathol7" target="_blank" rel="noopener noreferrer"className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="md:w-2/3 space-y-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Crafting digital products with <span className="text-blue-600">intent.</span>
            </h1>
            <div className="prose prose-slate max-w-none text-lg text-slate-600 leading-relaxed space-y-6">
              <p>{PERSONAL_INFO.about}</p>
              <p>
                My professional journey has been defined by a deep-seated interest in how the web can be used to solve complex problems. Over the years, I've specialized in the React JS ecosystem, becoming an advocate for component-driven development and strict type-safety with TypeScript.
              </p>
              <p>
                Whether it's an internal analytics engine or a customer-facing marketplace, I approach every project with the same rigor: performance first, user experience always.
              </p>
            </div>
            
            <div className="pt-10 border-t border-slate-100">
              <h3 className="text-2xl font-bold mb-8">Career Milestones</h3>
              <div className="space-y-8">
                {[
                  { role: 'Frontend Developer', company: 'OZ Tech Work', job:'Internship',  period: '01/01/2026 — Present' },
                  { role: 'Junior Frontend Developer', company: 'Digital Agency', job:'Internship', period: '24/11/2025 — 10/01/2026' },
                  { role: 'Web Developer', company: 'Systems Limited', job:'Internship', period: '22/09/2025 — 16/11/2025' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900">{item.role}</h4>
                      <p className="text-sm text-slate-500">{item.company}</p>
                    </div>
                    <span className="text-sm font-semibold text-slate-400">{item.period}</span>               
                    <span className="text-sm font-semibold text-slate-400">{item.job}</span>               
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
