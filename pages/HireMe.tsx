
import React from 'react';
import { PERSONAL_INFO } from '../constants';

const HireMe: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8">Work with <span className="text-blue-600">Hammad Arshad.</span></h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                I am currently open to new opportunities, specialized project consultancy, and Junior engineering roles. Let's build something exceptional together.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-xl">
                  <i className="fa-solid fa-code"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Technical Leadership</h4>
                  <p className="text-slate-500">Mentorship, architecture reviews, and engineering management.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-xl">
                  <i className="fa-solid fa-cube"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Product Development</h4>
                  <p className="text-slate-500">Turning complex ideas into scalable, production-ready applications.</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-900 rounded-3xl text-white space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Direct Contact</h4>
              <p className="text-2xl font-bold">{PERSONAL_INFO.email}</p>
              <p className="text-sm text-slate-400 italic">Expected reply within 24 business hours.</p>
            </div>
          </div>
          <div className="space-y-10">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <i className="fa-solid fa-file-pdf text-blue-600"></i> Curriculum Vitae
        </h3>
        
        <div className="group relative overflow-hidden rounded-[2.5rem] bg-white p-4 shadow-2xl border border-slate-100 cursor-pointer">
          
          {/* CV IMAGE DISPLAY - Replaces the text summary */}
          <div className="bg-slate-50 rounded-[2rem] overflow-hidden aspect-[1/1.4] relative">
            <img 
              src="/images/cv-image.png" 
              alt="Hammad Arshad CV Preview" 
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle Gradient Overlay to make it look professional */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.05)]"></div>
          </div>

          {/* Download overlay - remains the same but triggers the PDF download */}
          <div className="absolute inset-0 bg-blue-600/95 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-12 text-center text-white">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-blue-600 text-3xl mb-8 transform scale-75 group-hover:scale-100 transition-transform duration-500">
              <i className="fa-solid fa-download"></i>
            </div>
            <h4 className="text-3xl font-bold mb-4">Get Full Document</h4>
            <p className="text-blue-100 mb-10 max-w-xs">Detailed career history, comprehensive tech stack metrics, and professional endorsements.</p>
            
            {/* PDF DOWNLOAD LINK */}
            <a 
              href="/images/Hammad_CV.pdf" 
              download="Hammad_Arshad_CV.pdf"
              className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold transition-all shadow-xl hover:bg-slate-100 active:scale-95"
            >
              Download PDF (2.4MB)
            </a>
          </div>
        </div>
        
        <p className="text-center text-slate-400 text-sm font-semibold">Last Modified: February 18, 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HireMe;
