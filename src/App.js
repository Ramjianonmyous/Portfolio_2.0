import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MernStack from './components/MernStack';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative">
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')", opacity: 0.15 }}
      />
      <Navbar />
      <Hero />
      <About />
      <MernStack />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
