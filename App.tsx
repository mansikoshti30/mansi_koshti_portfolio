import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Contact from './components/Contact';

function App() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900 text-white selection:bg-blue-500 selection:text-white">
      <Navbar />
      
      <div className="flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Projects />
        <Publications />
        <Contact />
      </div>
    </main>
  );
}

export default App;