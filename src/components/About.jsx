import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/about.jpg';

export default function About() {
  return (
    <section id="about" className="section-snap relative min-h-screen flex items-center" style={{ background: '#080B0E' }}>
      <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-20 w-px h-[200%] bg-gradient-to-b from-transparent via-[#c6f91f]/10 to-transparent -rotate-12 origin-top" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <img
                src={aboutImg}
                alt="Ram Kaithwas"
                className="w-full max-w-sm aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#c6f91f]/15 -z-10" />
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 bg-[#0B0F13] border border-white/10 px-4 py-3 hidden lg:block">
                <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-2">Stack</div>
                <div className="flex gap-1.5">
                  <span className="text-[#4DB33D] font-geist font-bold text-sm">M</span>
                  <span className="text-[#8CC84B] font-geist font-bold text-sm">E</span>
                  <span className="text-[#61DAFB] font-geist font-bold text-sm">R</span>
                  <span className="text-[#339933] font-geist font-bold text-sm">N</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c6f91f] mb-6 block">01 — About</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1] mb-8">
              Developer,<br />designer &amp;<br /><span className="text-[#c6f91f]">problem solver.</span>
            </h2>
            <p className="text-lg font-light text-white/60 leading-relaxed mb-6">
              I'm Ram Kaithwas — a MERN stack developer who believes in writing clean, maintainable code that solves real problems.
            </p>
            <p className="text-lg font-light text-white/60 leading-relaxed mb-10">
              From building real-time applications with React to designing RESTful APIs with Express and Node.js, I bring ideas to life with modern JavaScript.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
              <div className="border-l border-[#c6f91f]/30 pl-5">
                <div className="text-3xl font-light text-[#c6f91f] font-geist">6 <span className="text-lg font-light">Months+</span></div>
                <div className="text-[10px] text-white/40 tracking-wider uppercase mt-1">Experience</div>
              </div>
              <div className="border-l border-white/10 pl-5">
                <div className="text-3xl font-light text-white/80 font-geist">12+</div>
                <div className="text-[10px] text-white/40 tracking-wider uppercase mt-1">Projects</div>
              </div>
              <div className="border-l border-white/10 pl-5">
                <div className="text-3xl font-light text-white/80 font-geist">150+</div>
                <div className="text-[10px] text-white/40 tracking-wider uppercase mt-1">DSA Solved</div>
              </div>
              <div className="border-l border-white/10 pl-5">
                <div className="text-3xl font-light text-white/80 font-geist">7</div>
                <div className="text-[10px] text-white/40 tracking-wider uppercase mt-1">Certificates</div>
              </div>
            </div>
            <a href="#mern" className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-[#c6f91f] hover:gap-3 transition-all group">
              Explore my stack <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
