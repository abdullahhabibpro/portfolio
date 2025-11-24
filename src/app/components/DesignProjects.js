'use client';

import { motion } from 'framer-motion';
import { Figma, ExternalLink } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import { useInView } from 'react-intersection-observer';

const project = {
  title: 'ISLAMIC SOCIAL MEDIA UI/UX',
  description:
    'A comprehensive UI/UX layout in Figma featuring a cohesive component library, modern design system, and responsive color palette for an engaging Islamic social media platform. Optimized for both mobile and desktop experiences.',
  tools: ['Figma', 'Prototyping', 'Wireframing', 'Design Systems', 'Responsive Design'],
  figmaLink:
    'https://www.figma.com/design/Nf5daik93SKT42S5HgpjQD/Untitled?node-id=60-73&t=HaZVTd9abHhxrb6A-1',
  features: [
    'Responsive Design',
    'Dark Mode Integration',
    'Component Library',
    'Interactive Prototype',
    'Design System',
    'User Research'
  ],
};

export default function DesignShowcase() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="design"
      ref={ref}
      className="relative py-24 md:py-32 bg-primary text-primary transition-colors duration-500"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20 text-center"
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">Design Showcase</span>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase">
            UI/UX <br /> Highlight
          </h2>
        </motion.div>

        {/* Project Card */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto"
        >
          <div className="group rounded-3xl bg-secondary/5 backdrop-blur-sm border border-primary/10 hover:border-accent/30 transition-all duration-500 p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Accent gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              {/* Title */}
              <div className="mb-8 md:mb-10">
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">
                  {project.title}
                </h3>
                <div className="w-24 h-1.5 bg-accent rounded-full" />
              </div>

              {/* Description */}
              <p className="text-secondary text-lg md:text-xl mb-10 md:mb-12 leading-relaxed max-w-3xl">
                {project.description}
              </p>

              {/* Features Grid */}
              <div className="mb-10 md:mb-12 p-6 rounded-2xl bg-primary/5 border border-primary/5">
                <h4 className="text-sm font-mono uppercase tracking-widest mb-6 text-accent">Key Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                  {project.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 text-sm font-medium tracking-wide"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div className="mb-10 md:mb-12">
                <h4 className="text-sm font-mono uppercase tracking-widest mb-4 text-secondary">Tools Used</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="text-xs px-4 py-2 rounded-full bg-primary/5 border border-primary/10 font-mono uppercase tracking-wider hover:bg-accent hover:text-white hover:border-accent transition-all duration-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href={project.figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative px-8 py-4 bg-primary text-primary border-2 border-accent overflow-hidden font-bold tracking-wider hover:text-white dark:hover:text-black transition-colors inline-flex items-center gap-2 justify-center rounded-none"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    VIEW IN FIGMA <Figma className="w-5 h-5" />
                  </span>
                  <div className="absolute inset-0 bg-accent scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left duration-300 ease-out" />
                </motion.a>

                <a
                  href={project.figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 text-secondary hover:text-accent transition-colors font-medium tracking-wide flex items-center gap-2 justify-center"
                >
                  OPEN PROTOTYPE <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
