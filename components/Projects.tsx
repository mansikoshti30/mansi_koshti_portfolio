import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 px-6 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-2">Portfolio</h2>
            <h3 className="text-4xl font-serif">Featured Work</h3>
          </div>
          <a href="https://github.com/mansikoshti30" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-neutral-400 transition-colors">
            View Github <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-6 border border-neutral-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-2xl font-bold mb-2 group-hover:text-neutral-300 transition-colors">{project.title}</h4>
                  <p className="text-neutral-400 text-sm mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-full border border-neutral-800 text-neutral-500 bg-neutral-900">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-2 rounded-full border border-neutral-800 text-neutral-500 group-hover:text-white group-hover:border-white transition-all">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;