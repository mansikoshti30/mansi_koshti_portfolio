import React from 'react';
import { EXPERIENCE } from '../constants';
import { Download, GraduationCap, Briefcase } from 'lucide-react';

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-24 px-6 bg-neutral-950">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-2">My Journey</h2>
            <h3 className="text-4xl font-serif font-bold text-white">Experience & Education</h3>
          </div>
          <a 
            href="/Resume.pdf" 
            className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-colors shadow-lg"
            download
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        <div className="relative border-l border-neutral-800 ml-3 md:ml-6 space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 md:pl-12 group">
              {/* Timeline Dot */}
              <div className={`absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full border border-neutral-950 transition-colors ${index === 0 ? 'bg-blue-500' : 'bg-neutral-600 group-hover:bg-white'}`}></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400">
                   {exp.role.includes("Student") || exp.company.includes("College") || exp.company.includes("Institute") ? <GraduationCap size={12}/> : <Briefcase size={12}/>}
                   {exp.period}
                </span>
              </div>
              
              <h4 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                {exp.role}
              </h4>
              
              <p className="text-lg text-neutral-400 mb-4 font-serif">{exp.company}</p>
              
              <p className="text-neutral-500 leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resume;