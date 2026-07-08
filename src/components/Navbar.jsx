import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'MERN Stack', href: '#mern' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-xl border-b transition-colors ${scrolled ? 'border-white/10' : 'border-white/5'}`}>
      <div className="max-w-screen-2xl mx-auto px-6 h-16 sm:h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#c6f91f] rounded-sm flex items-center justify-center text-black font-bold text-sm font-geist">R</div>
          <span className="font-geist font-semibold text-sm tracking-wide hidden sm:inline">RAM KAITHWAS</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide uppercase text-white/60 hover:text-[#c6f91f] transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#c6f91f] hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden sm:inline-flex items-center gap-2 bg-white text-black text-xs font-medium tracking-wide uppercase py-3 px-6 hover:bg-[#c6f91f] transition-colors">
            Hire Me <ArrowRight size={14} />
          </a>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-white/70">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/5 px-6 py-6">
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-white/70 hover:text-[#c6f91f] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
