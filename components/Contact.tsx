import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-6">What's Next?</h2>
        <h3 className="text-5xl md:text-7xl font-serif font-bold mb-8">Let's work together.</h3>
        <p className="text-neutral-400 text-lg mb-12 max-w-2xl mx-auto">
          Open to opportunities in GIS Development, Spatial Data Science, and AI/ML. 
          Feel free to reach out for collaborations or just to say hi!
        </p>

        <div className="flex justify-center gap-8 mb-16">
          <a 
            href="mailto:mansikoshti3003@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 bg-neutral-900 rounded-full hover:bg-red-600 hover:text-white transition-all"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
          <a 
            href="https://linkedin.com/in/mansikoshti30/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 bg-neutral-900 rounded-full hover:bg-[#0077b5] hover:text-white transition-all group"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a 
            href="https://github.com/mansikoshti30" 
            className="p-4 bg-neutral-900 rounded-full hover:bg-white hover:text-black transition-all"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
        </div>
        
        <div className="flex flex-col items-center gap-2 text-neutral-500 mb-12">
            <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Bangalore, India</span>
            </div>
            <span>mansikoshti3003@gmail.com | +91 9834848951</span>
        </div>

        <div className="mt-12 text-neutral-600 text-sm flex justify-center border-t border-neutral-900 pt-8">
          <p className="text-center">
            &copy; {new Date().getFullYear()} {PORTFOLIO_OWNER}. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;