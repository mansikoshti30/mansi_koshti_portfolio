import React from 'react';
import { Database, Code, Globe, Cpu } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-neutral-900/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-16">Technical Expertise</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* GIS & Mapping */}
          <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors group">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
              <Database className="text-blue-500" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">GIS & Mapping</h3>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>ArcGIS Pro / ArcMap</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>QGIS / Global Mapper</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>ArcPy Automation</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>PostGIS / PostgreSQL</li>
            </ul>
          </div>

          {/* Programming */}
          <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors group">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-yellow-500/20 transition-colors">
              <Code className="text-yellow-500" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Programming</h3>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>Python / SQL / R</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>MATLAB / C / Java</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>PyQt6 / PyInstaller</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>VS Code / Jupyter</li>
            </ul>
          </div>

          {/* WebGIS & Cloud */}
          <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors group">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
              <Globe className="text-green-500" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">WebGIS & Cloud</h3>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>FastAPI / Flask</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>Leaflet / Mapbox</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>GeoServer</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>Google Cloud (GCP)</li>
            </ul>
          </div>

          {/* AI & Libraries */}
          <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-600 transition-colors group">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
              <Cpu className="text-purple-500" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">AI & Analysis</h3>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>GDAL / Rasterio</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>TensorFlow / PyTorch</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>OpenCV / Scikit-learn</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>PointNet / CNNs</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;