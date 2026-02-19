
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">Selected <span className="text-blue-600">Case Studies.</span></h1>
          <p className="text-xl text-slate-600">A look at some of the complex engineering problems I've solved for clients and partners.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group flex flex-col space-y-6">
              <div className="overflow-hidden rounded-2xl shadow-sm border border-slate-100">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-80 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-4">
                <div className="flex gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest rounded-full">{t}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                <p className="text-slate-600 leading-relaxed">{project.description}</p>
                <div className="flex gap-6 pt-2">
                  <a href={project.link} target="_blank" rel="noopener noreferrer"className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">Live Project →</a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer"className="text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors">GitHub Repository</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
