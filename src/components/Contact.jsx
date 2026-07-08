import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Send, CheckCircle, Github, Briefcase, Globe, Code } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const serviceID = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
    const templateID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      subject: form.subject,
      message: form.message,
      to_name: 'Ram', // Optional: add receiver name if your template uses it
    };

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      setSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      setError(err.text || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-snap relative min-h-screen flex items-center"
      style={{ background: 'radial-gradient(ellipse at bottom right, rgba(198,249,31,0.03), transparent 60%), #080B0E' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c6f91f]/20 to-transparent" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <motion.div className="lg:col-span-5" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c6f91f] mb-4 block">05 — Contact</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1] mb-6">
              Let's build<br />something<br /><span className="text-[#c6f91f]">great.</span>
            </h2>
            <p className="text-lg font-light text-white/50 leading-relaxed mb-12">
              Open to freelance projects, full-time roles, and interesting collaborations.
            </p>
            <div className="space-y-8">
              {[
                { icon: Mail, label: 'Email', value: 'ramjikaithwas@gmail.com', href: 'mailto:ramjikaithwas@gmail.com' },
                { icon: MapPin, label: 'Location', value: 'Sambhaji Nagar' },
                { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/ram-kaithwas-329419257/', href: 'https://linkedin.com/in/ram-kaithwas-329419257/' }
              ].map((item, i) => {
                const Container = item.href ? 'a' : 'div';
                const containerProps = item.href ? {
                  href: item.href,
                  target: item.href.startsWith('mailto:') ? undefined : '_blank',
                  rel: item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer',
                  className: "flex items-center gap-5 group cursor-pointer"
                } : {
                  className: "flex items-center gap-5 group"
                };

                return (
                  <Container key={i} {...containerProps}>
                    <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-[#c6f91f]/30 group-hover:bg-[#c6f91f]/5 transition-all duration-300">
                      <item.icon size={20} className="text-white/40 group-hover:text-[#c6f91f] transition-colors" />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.2em] uppercase text-white/25 mb-1">{item.label}</div>
                      <div className="text-sm text-white/70">{item.value}</div>
                    </div>
                  </Container>
                );
              })}
            </div>
            <div className="flex items-center gap-3 mt-12">
              {[
                { Icon: Github, title: 'GitHub', href: 'https://github.com/Ramjianonmyous' },
                { Icon: Briefcase, title: 'Firm', href: 'https://hydro-defend-solution.vercel.app' },
                { Icon: Globe, title: 'Personal Blog', href: 'https://reviewhub-gamma.vercel.app/' },
                { Icon: Code, title: 'LeetCode', href: 'https://leetcode.com/u/ramjikaithwas//' }
              ].map((item, i) => (
                <a key={i} href={item.href} title={item.title} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#c6f91f]/30 hover:bg-[#c6f91f]/5 transition-all group">
                  <item.Icon size={16} className="text-white/40 group-hover:text-[#c6f91f] transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div className="lg:col-span-7" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {success ? (
              <motion.div
                className="border border-[#c6f91f]/30 bg-[#c6f91f]/5 p-8 flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle size={24} className="text-[#c6f91f]" />
                <span className="text-[#c6f91f]">Message sent successfully! I'll get back to you soon.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-white/10 p-8 sm:p-10 corner-accent">
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-[#c6f91f] mb-3 block">Your Name</label>
                    <input
                      name="name" type="text" required value={form.name} onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#c6f91f]/50 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.2em] uppercase text-[#c6f91f] mb-3 block">Your Email</label>
                    <input
                      name="email" type="email" required value={form.email} onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#c6f91f]/50 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#c6f91f] mb-3 block">Subject</label>
                  <input
                    name="subject" type="text" value={form.subject} onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#c6f91f]/50 transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div className="mb-8">
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#c6f91f] mb-3 block">Message</label>
                  <textarea
                    name="message" rows="5" required value={form.message} onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder-white/15 focus:outline-none focus:border-[#c6f91f]/50 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto bg-[#c6f91f] text-black text-xs font-medium tracking-wide uppercase py-4 px-10 hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
