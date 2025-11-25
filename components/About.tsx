import React, { useState } from 'react';
import { Download } from 'lucide-react';

const About: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="about" className="py-24 px-6 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-12">About Me</h2>
        
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Profile Image Column */}
          <div 
            className="md:col-span-4 relative group"
            onMouseEnter={() => setIsHovered(true)}
          >
            <div className="relative overflow-hidden rounded-lg aspect-[3/4] border border-neutral-800">
              <img 
                src="/profile.jpg" 
                alt="Mansi Pradip Koshti" 
                className={`object-cover w-full h-full transition-all duration-700 ${
                  isHovered ? 'grayscale-0' : 'grayscale'
                }`}
              />
            </div>
            <div className="absolute -inset-2 border border-neutral-800 -z-10 rounded-lg group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
          </div>

          {/* Bio Column */}
          <div className="md:col-span-8 space-y-8">
            <h3 className="text-3xl md:text-5xl font-serif leading-tight">
              Bridging the gap between Geospatial Data and AI
            </h3>
            <div className="text-neutral-400 leading-relaxed space-y-4 text-lg">
              <p>
                I'm a <strong>Geospatial Data Developer</strong> who loves building smart, automated solutions for complex spatial problems. I completed my MTech in <strong>Geoinformatics</strong> from <strong>IIT Kanpur</strong> as a Gold Medalist.

              </p>
              <p>
                I work on designing end-to-end geospatial workflows and automation pipelines for drone imagery, photogrammetry outputs, LiDAR data, and infrastructure analytics. I also build GeoAI-driven tools that make mapping and spatial analysis faster, smoother, and more reliable.
              </p>
              <p>
                I enjoy solving real-world location intelligence challenges, optimizing spatial algorithms, and exploring how AI can unlock deeper insights from geospatial data.
              </p>
            </div>
            <a
            >
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;