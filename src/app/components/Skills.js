'use client';

import { motion } from 'framer-motion';
import { useTheme } from '@/app/context/ThemeContext';
import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
  SiFigma,
  SiFirebase,
  SiVercel,
  SiTypescript,
  SiPostgresql,
  SiDocker,
  SiPython,
  SiRedux
} from 'react-icons/si';

const skills = [
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'Express', icon: SiExpress, color: 'currentColor' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
  { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
  { name: 'Vercel', icon: SiVercel, color: 'currentColor' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'Redux', icon: SiRedux, color: '#764ABC' },
];

const MarqueeRow = ({ items, direction = 'left', speed = 20 }) => {
  return (
    <div className="flex overflow-hidden py-4 group relative">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-primary to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-primary to-transparent z-10" />

      <motion.div
        initial={{ x: direction === 'left' ? 0 : '-50%' }}
        animate={{ x: direction === 'left' ? '-50%' : 0 }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex gap-12 px-6 whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-3 text-2xl font-bold text-gray-400 hover:text-primary transition-colors duration-300 cursor-default"
          >
            <skill.icon
              className="w-8 h-8 transition-colors duration-300"
              style={{ color: 'inherit' }}
            />
            <span className="uppercase tracking-tighter">{skill.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function Skills() {
  const { theme } = useTheme();

  // Split skills into two rows
  const row1 = skills.slice(0, Math.ceil(skills.length / 2));
  const row2 = skills.slice(Math.ceil(skills.length / 2));

  return (
    <section id="skills" className="py-24 bg-primary text-primary transition-colors duration-500 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">
            Technologies
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
            My Tech Stack
          </h2>
          <p className="text-secondary max-w-2xl mx-auto">
            A curated list of the technologies and tools I use to build digital experiences.
          </p>
        </motion.div>
      </div>

      <div className="space-y-8">
        <MarqueeRow items={row1} direction="left" speed={30} />
        <MarqueeRow items={row2} direction="right" speed={30} />
      </div>
    </section>
  );
}