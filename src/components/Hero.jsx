import React from 'react';
import { ArrowDownRight, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

const reveal = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: (i = 0) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }
  })
};




export default function Hero() {
  return (
    <section
      id="hero"
      className="section-snap relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(198,249,31,0.04), transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(97,218,251,0.03), transparent 50%), #05080A' }}
    >
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(198,249,31,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(198,249,31,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center min-h-[80vh]">

          {/* ── Left: Text Content ── */}
          <div className="lg:col-span-6 xl:col-span-7">
            <motion.div variants={reveal} initial="hidden" animate="visible" custom={0} className="flex items-center gap-3 mb-8">
              <div className="relative">
                <div className="w-2 h-2 bg-[#c6f91f] rounded-full" />
                <div className="absolute inset-0 w-2 h-2 bg-[#c6f91f] rounded-full" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
              </div>
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/40">Available for opportunities</span>
            </motion.div>

            <motion.h1 variants={reveal} initial="hidden" animate="visible" custom={1}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light tracking-tighter leading-[1.05] mb-4">
              Ram<br />Kaithwas
            </motion.h1>

            <motion.div variants={reveal} initial="hidden" animate="visible" custom={2} className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#c6f91f]/40" />
              <span className="text-xs tracking-[0.25em] uppercase text-[#c6f91f] font-medium">MERN Stack Developer</span>
            </motion.div>

            <motion.p variants={reveal} initial="hidden" animate="visible" custom={3}
              className="text-lg font-light text-white/60 leading-relaxed max-w-lg mb-10">
              Crafting full-stack web applications with MongoDB, Express, React &amp; Node.js.
              Passionate about building scalable, performant digital experiences.
            </motion.p>

            <motion.div variants={reveal} initial="hidden" animate="visible" custom={4} className="flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 bg-[#c6f91f] text-black text-xs font-medium tracking-wide uppercase py-4 px-8 hover:bg-white transition-colors">
                View Projects <ArrowDownRight size={16} />
              </a>
              <a href="https://ramjianonmyous.github.io/My_Portfolio/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#c6f91f] text-black text-xs font-medium tracking-wide uppercase py-4 px-8 hover:bg-white transition-colors">
                Resume
              </a>
            </motion.div>
          </div>

          {/* ── Right: Orbit ── */}
          <div className="lg:col-span-6 xl:col-span-5 hidden lg:flex items-center justify-center">
            <div className="relative w-[380px] h-[380px]">
              <div className="absolute inset-0 border border-white/[0.04] rounded-full" />
              <div className="absolute inset-[-40px] border border-white/[0.06] rounded-full" />
              <div className="absolute inset-[-80px] border border-dashed border-white/[0.04] rounded-full" style={{ animation: 'spin-slow 30s linear infinite' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 bg-[#c6f91f]/5 border border-[#c6f91f]/20 rounded-full flex items-center justify-center" style={{ animation: 'glow-pulse 3s ease-in-out infinite' }}>
                  <span className="text-3xl font-geist font-bold text-[#c6f91f]">RK</span>
                </div>
              </div>
              {/* ── Ring 1 (20s CW): MongoDB + AWS ── */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 20s linear infinite' }}>
                  <div className="w-12 h-12 rounded-full bg-[#4DB33D]/10 border border-[#4DB33D]/30 flex items-center justify-center p-2.5" style={{ boxShadow: '0 0 14px rgba(77,179,61,0.2)' }}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-full h-full object-contain" draggable="false" />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 20s linear infinite', animationDelay: '-10s' }}>
                  <div className="w-12 h-12 rounded-full bg-[#FF9900]/10 border border-[#FF9900]/30 flex items-center justify-center p-3" style={{ boxShadow: '0 0 14px rgba(255,153,0,0.2)' }}>
                    <Cloud size={24} className="text-[#FF9900]" />
                  </div>
                </div>
              </div>

              {/* ── Ring 2 (25s CCW): React + HTML ── */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 25s linear infinite reverse' }}>
                  <div className="w-12 h-12 rounded-full bg-[#61DAFB]/10 border border-[#61DAFB]/30 flex items-center justify-center p-2.5" style={{ boxShadow: '0 0 14px rgba(97,218,251,0.2)' }}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-full h-full object-contain" draggable="false" />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 25s linear infinite reverse', animationDelay: '-12.5s' }}>
                  <div className="w-12 h-12 rounded-full bg-[#E34F26]/10 border border-[#E34F26]/30 flex items-center justify-center p-2.5" style={{ boxShadow: '0 0 14px rgba(227,79,38,0.2)' }}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5" className="w-full h-full object-contain" draggable="false" />
                  </div>
                </div>
              </div>

              {/* ── Ring 3 (16s CW): Node.js + CSS + Azure/Intune ── */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 16s linear infinite' }}>
                  <div className="w-12 h-12 rounded-full bg-[#339933]/10 border border-[#339933]/30 flex items-center justify-center p-2.5" style={{ boxShadow: '0 0 14px rgba(51,153,51,0.2)' }}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-full h-full object-contain" draggable="false" />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 16s linear infinite', animationDelay: '-5.33s' }}>
                  <div className="w-12 h-12 rounded-full bg-[#1572B6]/10 border border-[#1572B6]/30 flex items-center justify-center p-2.5" style={{ boxShadow: '0 0 14px rgba(21,114,182,0.2)' }}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3" className="w-full h-full object-contain" draggable="false" />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ animation: 'orbit 16s linear infinite', animationDelay: '-10.67s' }}>
                  <div className="w-12 h-12 rounded-full bg-[#0078D4]/10 border border-[#0078D4]/30 flex items-center justify-center p-2.5" style={{ boxShadow: '0 0 14px rgba(0,120,212,0.2)' }}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" alt="Azure / Intune" className="w-full h-full object-contain" draggable="false" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] uppercase text-white/20">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
