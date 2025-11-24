'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '@/app/context/ThemeContext';
import { Briefcase, Dot } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';

const experiences = [
  {
    company: 'Self-Employed',
    role: 'Full-Stack Developer',
    period: '2024 - Present',
    achievements: [
      'Developed and deployed scalable full-stack web applications, from concept to production.',
      'Engineered responsive and accessible user interfaces using React and Next.js.',
      'Implemented robust backend APIs with Node.js and Express.js, integrating MongoDB databases.',
      'Managed secure user authentication, optimized media delivery, and deployed to cloud platforms.',
      'Translated complex business requirements into intuitive and efficient software solutions.'
    ],
    icon: <Briefcase className="w-6 h-6" />,
    skills: ['Next.js', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Tailwind CSS', 'Framer Motion', 'NextAuth.js', 'Cloudinary']
  },
];

export default function Experience() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="experience"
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
            <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">Career Path</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
              Professional <br /> Journey
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-secondary max-w-md text-right md:text-left">
              My path through the tech landscape, highlighting key experiences and growth.
            </p>
          </div>
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-6 md:left-0 top-0 h-full w-0.5 bg-accent transform -translate-x-1/2"
          />
          <div className="absolute left-6 md:left-0 top-0 h-full w-0.5 bg-primary/10 transform -translate-x-1/2 -z-10" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-16 md:pl-12"
              >
                {/* Timeline Dot & Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                  className="absolute left-6 md:left-0 top-0 w-12 h-12 bg-primary border-2 border-accent rounded-full flex items-center justify-center transform -translate-x-1/2 z-10 shadow-xl"
                >
                  <div className="text-accent">
                    {exp.icon}
                  </div>
                </motion.div>

                {/* Experience Card */}
                <div className="group border-l-4 border-transparent hover:border-accent pl-8 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                    <div>
                      <h3 className="text-3xl font-black uppercase tracking-tight group-hover:text-accent transition-colors duration-300">{exp.role}</h3>
                      <p className="text-xl font-bold text-secondary">{exp.company}</p>
                    </div>
                    <div className="px-4 py-2 border border-primary/20 bg-secondary/5 rounded-full">
                      <p className="font-mono text-sm font-bold">{exp.period}</p>
                    </div>
                  </div>

                  <h4 className="text-sm font-mono uppercase tracking-widest mb-4 text-secondary">Key Achievements</h4>
                  <ul className="space-y-3 mb-8">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Dot className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-secondary leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills used */}
                  <div>
                    <h4 className="text-sm font-mono uppercase tracking-widest mb-4 text-secondary">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="text-xs px-3 py-1 border border-primary/20 font-mono uppercase tracking-wider hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}