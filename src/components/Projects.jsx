import React from 'react';
import { ArrowUpRight, ShoppingCart, MessageCircle, LayoutDashboard, NotebookPen, Bot, ShieldCheck, CreditCard, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  'shopping-cart': ShoppingCart,
  'message-circle': MessageCircle,
  'layout-dashboard': LayoutDashboard,
  'notebook-pen': NotebookPen,
  'bot': Bot,
  'shield': ShieldCheck,
  'credit-card': CreditCard,
  'lock': Lock
};

const defaultProjects = [
  {
    title: "Secure Password Manager", category: "Security / Web Utility", icon: "lock",
    description: "A zero-knowledge, end-to-end encrypted password vault. Uses AES-GCM-256 encryption, PBKDF2 key derivation, and cryptographically secure password generation to protect credentials.",
    technologies: [{ name: "React", color: "#61DAFB" }, { name: "WebCrypto API", color: "#4DB33D" }, { name: "Tailwind", color: "#38B2AC" }, { name: "LocalStorage", color: "#FF9900" }],
    upcoming: true
  },
  {
    title: "HydroDefendSolutions", category: "Company Website", icon: "shield",
    description: "Official company website for HydroDefendSolutions. Showcases services, solutions, and features a responsive UI and secure contact system.",
    technologies: [{ name: "React", color: "#61DAFB" }, { name: "Tailwind", color: "#38B2AC" }, { name: "Vercel", color: "#FFFFFF" }],
    href: "https://hydro-defend-solution.vercel.app"
  },
  {
    title: "PDFCraft", category: "SaaS / PDF Tools", icon: "layout-dashboard",
    description: "A full-stack platform for manipulating PDFs with activity tracking, local auto-save, and a dynamic user dashboard featuring a profile activity dropdown.",
    technologies: [{ name: "React", color: "#61DAFB" }, { name: "Node.js", color: "#339933" }, { name: "Express", color: "#8CC84B" }, { name: "MongoDB", color: "#4DB33D" }]
  },
  {
    title: "Review Hub", category: "Personal Blog", icon: "message-circle",
    description: "My personal blog platform for managing reviews, sharing feedback, and technical articles. Features full EmailJS integration for automated replies.",
    technologies: [{ name: "Blog", color: "#E91E63" }, { name: "React", color: "#61DAFB" }, { name: "EmailJS", color: "#FF9900" }, { name: "Tailwind", color: "#38B2AC" }],
    href: "https://reviewhub-gamma.vercel.app/"
  },
  {
    title: "AI Museum Guide Robot", category: "Robotics / AI", icon: "bot",
    description: "Smart semi-automatic robot for museum assistance. Uses Machine Learning & OpenCV for object detection, speech-to-text interaction, and ESP32 hardware control.",
    technologies: [{ name: "OpenCV", color: "#8CC84B" }, { name: "Python", color: "#3776AB" }, { name: "ML", color: "#61DAFB" }, { name: "ESP32", color: "#FF9900" }],
    href: "https://ramjianonmyous.github.io/Museum-Guide-AI-Robot/"
  },
  {
    title: "Sales Dashboard System", category: "Analytics", icon: "layout-dashboard",
    description: "Interactive dashboard for company sales analytics with real-time data visualization, role-based access, and multi-factor authentication.",
    technologies: [{ name: "API", color: "#00BCD4" }, { name: "MongoDB", color: "#4DB33D" }, { name: "Recharts", color: "#FF9900" }, { name: "Access Control", color: "#4DB33D" }],
    href: "https://zovryn-dashboard.vercel.app/"
  },
  {
    title: "Multi-Factor Authentication System", category: "Security", icon: "shield",
    description: "Secure authentication system featuring multi-factor authentication (MFA), biometric login support, and advanced session management.",
    technologies: [{ name: "Node.js", color: "#339933" }, { name: "JWT", color: "#8CC84B" }, { name: "WebAuthn", color: "#61DAFB" }]
  },
  {
    title: "Payment Gateway Integration", category: "E-Commerce", icon: "credit-card",
    description: "Seamless integration of secure payment gateways (Stripe, Razorpay) with support for subscriptions, one-time payments, and automated invoicing.",
    technologies: [{ name: "Stripe", color: "#61DAFB" }, { name: "Razorpay", color: "#528FF0" }, { name: "Node.js", color: "#339933" }]
  },
  {
    title: "Aniverse Clothing", category: "E-Commerce", icon: "shopping-cart",
    description: "Full-stack anime clothing e-commerce store featuring secure payment gateway integration (Stripe), real-time inventory, dynamic admin dashboard, and order management built with the MERN stack.",
    technologies: [{ name: "MongoDB", color: "#4DB33D" }, { name: "Express", color: "#8CC84B" }, { name: "React", color: "#61DAFB" }, { name: "Node.js", color: "#339933" }, { name: "Stripe", color: "#635BFF" }]
  },
  {
    title: "TaskForge", category: "Productivity", icon: "notebook-pen",
    description: "Collaborative project management tool with Kanban boards, team assignments, deadline tracking, and real-time notifications built on MERN.",
    technologies: [{ name: "React", color: "#61DAFB" }, { name: "Node.js", color: "#339933" }, { name: "Socket.io", color: "#FFFFFF" }, { name: "Access Control", color: "#4DB33D" }],
    href: "https://taskforge-mern.vercel.app/"
  }
];

export default function Projects() {
  const projects = defaultProjects;

  return (
    <section id="projects" className="section-snap relative min-h-screen flex items-center" style={{ background: '#05080A' }}>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#c6f91f]/[0.02] blur-3xl rounded-full pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c6f91f] mb-4 block">04 — Projects</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1]">Featured<br />Work</h2>
          </div>
          <span className="text-xs text-white/20 tracking-wide uppercase">MERN Stack Projects</span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const IconComponent = iconMap[project.icon] || ShoppingCart;
            return (
              <motion.a
                key={project._id || i}
                href={project.href || '#'}
                target={project.href ? "_blank" : undefined}
                rel={project.href ? "noopener noreferrer" : undefined}
                className="flex flex-col justify-between h-full border border-white/10 p-8 sm:p-10 relative group hover:bg-white/[0.03] hover:border-[#c6f91f]/30 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-[#c6f91f]/10 border border-[#c6f91f]/20 flex items-center justify-center">
                      <IconComponent size={16} className="text-[#c6f91f]" />
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/30">{project.category || project.subtitle}</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 flex items-center flex-wrap gap-2">
                    {project.title}
                    {project.upcoming && (
                      <span className="text-[#c6f91f] tracking-wide">(Upcoming)</span>
                    )}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed mb-6">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 items-center justify-between mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {(project.technologies || []).map((tech, j) => (
                      <span
                        key={j}
                        className="text-[10px] tracking-wider uppercase px-3 py-1.5"
                        style={{ backgroundColor: tech.color + '1a', border: `1px solid ${tech.color}33`, color: tech.color }}
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight size={24} className="text-white/20 group-hover:text-[#c6f91f] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
