import React from 'react';
import { motion } from 'framer-motion';

const stackData = [
  {
    letter: 'M', name: 'MongoDB', color: '#4DB33D', label: 'Database',
    desc: 'NoSQL database for flexible, scalable data storage. Expert in schema design, aggregation pipelines, and performance optimization.',
    skills: ['Schema Design', 'Aggregation', 'Atlas', 'Mongoose']
  },
  {
    letter: 'E', name: 'Express.js', color: '#8CC84B', label: 'Framework',
    desc: 'Minimal and flexible Node.js web application framework. Building robust REST APIs with middleware architecture and authentication.',
    skills: ['REST APIs', 'Middleware', 'JWT Auth', 'Error Handling']
  },
  {
    letter: 'R', name: 'React', color: '#61DAFB', label: 'Frontend',
    desc: 'Component-based UI library for building dynamic interfaces. Proficient in hooks, state management, and server-side rendering with Next.js.',
    skills: ['Hooks', 'Redux', 'Next.js', 'TypeScript']
  },
  {
    letter: 'N', name: 'Node.js', color: '#339933', label: 'Runtime',
    desc: 'JavaScript runtime for server-side development. Building scalable network applications with event-driven, non-blocking I/O architecture.',
    skills: ['API Design', 'Socket.io', 'Streams', 'Security']
  },
  {
    letter: 'C', name: 'Cloud Services', color: '#FF9900', label: 'Infrastructure',
    desc: 'Cloud platforms for deploying and managing applications. Experience with AWS services, Azure, and serverless architectures.',
    skills: ['AWS S3/EC2', 'Azure', 'Serverless', 'IAM']
  },
  {
    letter: 'D', name: 'DevOps & CI/CD', color: '#2496ED', label: 'Operations',
    desc: 'Streamlining development and deployment processes. Experience with Docker containerization, Git workflows, and CI/CD pipelines.',
    skills: ['Docker', 'CI/CD', 'Git Actions', 'Linux']
  }
];

export default function MernStack() {
  return (
    <section id="mern" className="section-snap relative min-h-screen flex items-center overflow-hidden" style={{ background: '#05080A' }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-geist font-bold text-[15vw] text-white/[0.02] tracking-tighter select-none pointer-events-none">
        TECH STACK
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c6f91f] mb-4 block">02 — Tech Stack</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1]">
            <span className="font-semibold">
              <span style={{ color: '#4DB33D' }}>M</span>
              <span style={{ color: '#8CC84B' }}>E</span>
              <span style={{ color: '#61DAFB' }}>R</span>
              <span style={{ color: '#339933' }}>N</span>
            </span>
            <span className="text-white/20"> + </span>
            <span style={{ color: '#FF9900' }}>Cloud</span>
            <span className="text-white/20"> & </span>
            <span style={{ color: '#2496ED' }}>Ops</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {stackData.map((tech, i) => (
            <motion.div
              key={tech.letter}
              className="group border border-white/10 p-10 hover:bg-white/[0.02] transition-all duration-500 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-geist font-bold text-xl"
                    style={{ backgroundColor: tech.color + '1a', border: `1px solid ${tech.color}4d`, color: tech.color }}
                  >
                    {tech.letter}
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.2em] uppercase text-white/30">{tech.label}</div>
                    <h3 className="text-2xl font-semibold" style={{ color: tech.color }}>{tech.name}</h3>
                  </div>
                </div>
                <p className="text-sm text-white/50 leading-relaxed mb-6">{tech.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {tech.skills.map(skill => (
                    <span key={skill} className="text-[10px] tracking-wider uppercase border border-white/10 px-3 py-1.5 text-white/50 hover:border-white/20 hover:bg-white/5 transition-all cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
