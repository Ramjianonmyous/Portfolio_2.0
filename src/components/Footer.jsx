import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 bg-[#05080A] footer-snap">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[#c6f91f] rounded-sm flex items-center justify-center text-black font-bold text-[10px] font-geist">R</div>
            <span className="font-geist font-medium text-xs tracking-wide text-white/50">RAM KAITHWAS</span>
          </div>
          <div className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Ram Kaithwas. Built with MERN. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
