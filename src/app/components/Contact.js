'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { useInView } from 'react-intersection-observer';

export default function Contact() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ message: '', type: '' });

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ message: 'Sending...', type: 'pending' });

    try {
      const res = await fetch('https://formsubmit.co/ajax/abdullahhabibpro@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success === 'true') {
        setStatus({ message: 'Message sent!', type: 'success' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus({ message: 'Error sending message.', type: 'error' });
    }

    setTimeout(() => {
      setStatus({ message: '', type: '' });
    }, 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 bg-primary text-primary transition-colors duration-500"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24 flex flex-col md:flex-row justify-between items-end border-b-2 border-primary pb-8"
        >
          <div>
            <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">Get In Touch</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
              Let&apos;s <br /> Connect
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-secondary max-w-md text-right md:text-left">
              Have a project in mind? Let&apos;s build something extraordinary together.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            {[
              { icon: Mail, title: 'Email', value: 'abdullahhabibpro@gmail.com', href: 'mailto:abdullahhabibpro@gmail.com' },
              { icon: Phone, title: 'Phone', value: '+92 320 3131380', href: 'tel:+923203131380' },
              { icon: Github, title: 'GitHub', value: 'github.com/abdullahhabibpro', href: 'https://github.com/abdullahhabibpro', isExternal: true },
              { icon: Linkedin, title: 'LinkedIn', value: 'linkedin.com/in/abdullahhabibullah', href: 'https://linkedin.com/in/abdullahhabibullah', isExternal: true },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                target={item.isExternal ? "_blank" : "_self"}
                rel={item.isExternal ? "noopener noreferrer" : ""}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group flex items-center gap-6 p-6 border-2 border-primary hover:bg-primary hover:text-primary transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-0" />

                <div className="relative z-10 flex items-center gap-6 w-full">
                  <div className="p-3 bg-secondary text-primary group-hover:bg-white group-hover:text-accent dark:group-hover:text-black transition-colors">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-mono uppercase tracking-wider text-secondary group-hover:text-white/80 dark:group-hover:text-black/80 transition-colors">{item.title}</h3>
                    <p className="text-xl font-bold group-hover:text-white dark:group-hover:text-black transition-colors">{item.value}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6 bg-secondary p-8 border-2 border-primary"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-mono uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-primary border-2 border-primary p-4 focus:border-accent outline-none transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-mono uppercase tracking-wider">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-primary border-2 border-primary p-4 focus:border-accent outline-none transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-mono uppercase tracking-wider">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full bg-primary border-2 border-primary p-4 focus:border-accent outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status.type === 'pending'}
              className="w-full py-4 bg-primary text-primary border-2 border-primary font-bold uppercase tracking-widest hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {status.type === 'pending' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>Send Message <Send className="w-5 h-5" /></>
              )}
            </button>

            <AnimatePresence>
              {status.message && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`flex items-center gap-2 text-sm font-bold ${status.type === 'success' ? 'text-green-600' : 'text-red-600'
                    }`}
                >
                  {status.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {status.message}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}