'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ArrowRight, Github } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';
const kahf = '/kahf.svg';
const echo = '/echo.svg';
const clipit = '/clipit.svg';

const ProjectCard = ({ project, index, range, targetScale, progress }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const { theme } = useTheme();

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }}
        className={`relative flex flex-col lg:flex-row gap-8 md:gap-12 items-center ${theme === 'dark' ? 'bg-black' : 'bg-white'}  border border-card-border p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-6xl mx-auto origin-top`}
      >
        {/* Image Section */}
        <div className="w-full lg:w-3/5 relative aspect-video overflow-hidden rounded-xl border border-primary/10 shadow-inner group">
          <div className="absolute inset-0 bg-accent/10 mix-blend-multiply z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <motion.div style={{ scale: imageScale }} className="w-full h-full">
            <Image
              src={project.image}
              alt={`${project.title} - ${project.subtitle} built with ${project.tech.join(', ')} by Abdullah Habib`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 60vw"
              quality={90}
              priority={index === 0}
            />
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="w-full lg:w-2/5 space-y-6">
          <div className="flex items-center gap-4 text-accent font-mono text-sm">
            <span>0{index + 1}</span>
            <span className="w-12 h-[1px] bg-accent"></span>
            <span>{project.year}</span>
          </div>

          <div>
            <h3 className="text-3xl md:text-5xl font-black uppercase mb-2 text-primary">{project.title}</h3>
            <p className="text-lg md:text-xl text-secondary font-light">{project.subtitle}</p>
          </div>

          <p className="text-secondary leading-relaxed text-sm md:text-base">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-xs font-mono uppercase tracking-wider text-secondary">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-6 pt-4">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors uppercase tracking-wider text-sm"
            >
              Live Demo <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors uppercase tracking-wider text-sm"
            >
              Github <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Projects() {
  const projects = [
    {
      title: 'ClipIt',
      subtitle: 'Video Sharing Platform',
      description: 'A TikTok-inspired responsive video platform with secure authentication and optimized media delivery.',
      tech: ['Next.js', 'MongoDB', 'Cloudinary'],
      image: clipit,
      link: 'https://clickitvideos.vercel.app',
      github: 'https://github.com/abdullahhabibpro/clickit.git',
      year: '2024'
    },
    {
      title: 'Echo',
      subtitle: 'Social Network',
      description: 'Real-time social platform with messaging, user profiles, and engagement features.',
      tech: ['React.js', 'Redux', 'Appwrite'],
      image: echo,
      link: 'https://echosocialweb.vercel.app',
      github: 'https://github.com/abdullahhabibpro/echo.git',
      year: '2024'
    },
    {
      title: 'Kahf',
      subtitle: 'Quran App',
      description: 'Interactive Quran reading experience with audio recitation and verse bookmarking.',
      tech: ['React.js', 'Tailwind', 'API'],
      image: kahf,
      link: 'https://kahfquran.vercel.app',
      github: 'https://github.com/abdullahhabibpro/kahf.git',
      year: '2023'
    },
  ];

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section
      id="projects"
      className="relative bg-primary text-primary transition-colors duration-500"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-24 md:pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end border-b-2 border-primary pb-8"
        >
          <div>
            <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">Selected Works</span>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase">
              Featured <br /> Projects
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-secondary max-w-md text-right md:text-left">
              A collection of digital products crafted with precision, performance, and passion.
            </p>
          </div>
        </motion.div>
      </div>

      <div ref={container} className="relative px-4 sm:px-6">
        {projects.map((project, index) => {
          const targetScale = 1 - ((projects.length - index) * 0.05);
          return (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              range={[index * 0.25, 1]}
              targetScale={targetScale}
              progress={scrollYProgress}
            />
          );
        })}
      </div>

      <div className="container mx-auto px-4 sm:px-6 pb-24 md:pb-32 text-center">
        <Link
          href="#"
          className="inline-block px-12 py-6 border-2 border-primary text-primary font-black text-xl uppercase tracking-widest hover:bg-primary hover:text-white dark:hover:text-black transition-all duration-300"
        >
          View All Archives
        </Link>
      </div>
    </section>
  );
}

