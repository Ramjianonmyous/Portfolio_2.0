import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud, Layers, BarChart3, Database, Monitor, ShieldCheck, Coffee, Calendar, GripHorizontal
} from 'lucide-react';

const certifications = [
  {
    issuer: 'Amazon Web Services',
    icon: Cloud,
    iconColor: '#FF9900',
    title: 'AWS Certified Solutions Architect — Associate',
    description: 'Expertise in designing distributed systems and deploying scalable applications on AWS infrastructure.',
    year: '2024',
    dots: [true, true, true, false],
    barColor: '#FF9900',
  },
  {
    issuer: 'Great Learning',
    icon: Layers,
    iconColor: '#8CC84B',
    title: 'Full-Stack Developer',
    description: 'Comprehensive full-stack program covering frontend, backend, databases, and deployment strategies.',
    year: '2024',
    dots: [true, true, true, true],
    barColor: '#8CC84B',
  },
  {
    issuer: 'Microsoft',
    icon: Monitor,
    iconColor: '#0078D4',
    title: 'Intune Administrator',
    description: 'Proficiency in managing endpoints, application deployment, and security policies using Microsoft Intune.',
    year: '2024',
    dots: [true, true, true, false],
    barColor: '#0078D4',
  },
  {
    issuer: 'Google',
    icon: BarChart3,
    iconColor: '#4285F4',
    title: 'Google Analytics Individual Qualification',
    description: 'Certified proficiency in Google Analytics for data-driven decision making and business insights.',
    year: '2023',
    dots: [true, true, true, false],
    barColor: '#4285F4',
  },
  {
    issuer: 'MongoDB University',
    icon: Database,
    iconColor: '#4DB33D',
    title: 'MongoDB Developer',
    description: 'Certified MongoDB developer skilled in NoSQL database design, aggregation pipelines, and optimization.',
    year: '2023',
    dots: [true, true, true, false],
    barColor: '#4DB33D',
  },
  {
    issuer: 'Meta — Coursera',
    icon: Monitor,
    iconColor: '#61DAFB',
    title: 'Front-End Developer',
    description: "Meta's professional certificate covering React, responsive design, and modern frontend best practices.",
    year: '2023',
    dots: [true, true, true, false],
    barColor: '#61DAFB',
  },
  {
    issuer: 'Cisco',
    icon: ShieldCheck,
    iconColor: '#049FD9',
    title: 'Cybersecurity Essentials',
    description: 'Foundational knowledge in cybersecurity principles, threat detection, and network defense mechanisms.',
    year: '2023',
    dots: [true, true, false, false],
    barColor: '#049FD9',
  },
  {
    issuer: 'Oracle Academy',
    icon: Database,
    iconColor: '#F80000',
    title: 'SQL & Database Design',
    description: 'Oracle Academy certification in SQL programming, relational database design, and data management.',
    year: '2022',
    dots: [true, true, false, false],
    barColor: '#F80000',
  },
];

export default function Certifications() {
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasDragged = useRef(false);
  const [dragging, setDragging] = useState(false);

  // Mouse events
  const onMouseDown = (e) => {
    isDragging.current = true;
    hasDragged.current = false;
    setDragging(true);
    startX.current = e.pageX - containerRef.current.offsetLeft;
    scrollLeft.current = containerRef.current.scrollLeft;
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) hasDragged.current = true;
    containerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    setDragging(false);
  };

  const onMouseLeave = () => {
    isDragging.current = false;
    setDragging(false);
  };

  // Touch events
  const touchStartX = useRef(0);
  const touchScrollLeft = useRef(0);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].pageX - containerRef.current.offsetLeft;
    touchScrollLeft.current = containerRef.current.scrollLeft;
  };

  const onTouchMove = (e) => {
    const x = e.touches[0].pageX - containerRef.current.offsetLeft;
    containerRef.current.scrollLeft = touchScrollLeft.current - (x - touchStartX.current) * 1.5;
  };

  const handleCardClick = (e) => {
    if (hasDragged.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      id="certifications"
      className="section-snap relative py-24 border-t border-white/5"
      style={{ background: '#080B0E' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c6f91f] mb-4 block">
              03 — Certifications
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1]">
              My Certifications
            </h2>
          </motion.div>
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-sm text-white/40 leading-relaxed">
              Drag the cards to explore my certifications and achievements.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Draggable Cards Container */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        {/* Edge Fades */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[#080B0E] to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#080B0E] to-transparent pointer-events-none z-10" />

        <div
          ref={containerRef}
          className="overflow-x-scroll no-scrollbar py-6 px-6"
          style={{ cursor: dragging ? 'grabbing' : 'grab' }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseLeave}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
        >
          <div className="flex" style={{ gap: '24px' }}>
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon;
              return (
                <div
                  key={index}
                  onClick={handleCardClick}
                  className="cert-card shrink-0 bg-[#0B0F13] border border-white/10 corner-accent group overflow-hidden"
                  style={{ width: '340px' }}
                >
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-8">
                      <div className="text-[10px] tracking-[0.2em] uppercase text-[#c6f91f]">
                        {cert.issuer}
                      </div>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          backgroundColor: cert.iconColor + '1a',
                          border: `1px solid ${cert.iconColor}33`,
                        }}
                      >
                        <IconComponent size={20} style={{ color: cert.iconColor }} />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-[#c6f91f] transition-colors leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed mb-8">
                      {cert.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-white/25">
                        <Calendar size={12} /> {cert.year}
                      </div>
                      <div className="flex items-center gap-1">
                        {cert.dots.map((filled, i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: filled ? cert.iconColor : 'rgba(255,255,255,0.1)' }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div
                    className="h-1"
                    style={{
                      background: `linear-gradient(to right, ${cert.barColor}, ${cert.barColor}33)`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Drag Hint */}
        <div className="text-center mt-4">
          <div className="inline-flex items-center gap-4 text-white/20">
            <GripHorizontal size={16} />
            <span className="text-[10px] tracking-[0.3em] uppercase">Drag to explore</span>
            <GripHorizontal size={16} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
