import React from 'react';
import { PUBLICATIONS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Publications: React.FC = () => {
  return (
    <section id="publications" className="py-24 px-6 bg-neutral-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-2">Publications</h2>
          <h3 className="text-4xl font-serif">Research & Publications</h3>
        </div>

        <div className="space-y-6">
          {PUBLICATIONS.map((publication) => (
            <a 
              key={publication.id}
              href={publication.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 border border-neutral-800 rounded-lg hover:border-neutral-600 transition-all hover:bg-neutral-900/50"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-sm font-semibold text-blue-500 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10">
                      {publication.conference}
                    </span>
                    <span className="text-sm text-neutral-500">{publication.year}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-2 group-hover:text-neutral-300 transition-colors leading-relaxed">
                    {publication.title}
                  </h4>
                </div>
                <div className="p-2 rounded-full border border-neutral-800 text-neutral-500 group-hover:text-white group-hover:border-white transition-all flex-shrink-0 ml-4">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;
