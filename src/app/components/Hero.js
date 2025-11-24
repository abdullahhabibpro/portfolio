
'use client';

import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight, Mouse } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import { useEffect, useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import Magnetic from './Magnetic';

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef(null);

  // Mouse movement for parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring animation for mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = clientX / innerWidth - 0.5;
    const y = clientY / innerHeight - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Parallax transforms for different layers
  const x1 = useTransform(springX, [-0.5, 0.5], [-50, 50]);
  const y1 = useTransform(springY, [-0.5, 0.5], [-50, 50]);

  const x2 = useTransform(springX, [-0.5, 0.5], [100, -100]);
  const y2 = useTransform(springY, [-0.5, 0.5], [100, -100]);

  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary text-primary transition-colors duration-500 perspective-1000 pt-20 md:pt-24"
    >
      {/* Abstract 3D Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large Floating Cube (CSS 3D) */}
        <motion.div
          style={{ x: x2, y: y2, rotateX, rotateY }}
          className="absolute top-[15%] right-[5%] md:top-1/4 md:right-[10%] w-24 h-24 sm:w-32 sm:h-32 md:w-64 md:h-64 preserve-3d opacity-20 dark:opacity-40"
        >
          <div className="absolute inset-0 border-2 border-accent/30 bg-accent/5 translate-z-[25px] sm:translate-z-[50px]" />
          <div className="absolute inset-0 border-2 border-accent/30 bg-accent/5 translate-z-[-25px] sm:translate-z-[-50px]" />
          <div className="absolute inset-0 border-2 border-accent/30 bg-accent/5 rotate-y-90 translate-z-[25px] sm:translate-z-[50px]" />
          <div className="absolute inset-0 border-2 border-accent/30 bg-accent/5 rotate-y-90 translate-z-[-25px] sm:translate-z-[-50px]" />
          <div className="absolute inset-0 border-2 border-accent/30 bg-accent/5 rotate-x-90 translate-z-[25px] sm:translate-z-[50px]" />
          <div className="absolute inset-0 border-2 border-accent/30 bg-accent/5 rotate-x-90 translate-z-[-25px] sm:translate-z-[-50px]" />
        </motion.div>

        {/* Floating Sphere (Gradient Circle) */}
        <motion.div
          style={{ x: x1, y: y1 }}
          className="absolute bottom-[15%] left-[5%] md:bottom-1/4 md:left-[10%] w-32 h-32 sm:w-40 sm:h-40 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-accent to-transparent opacity-10 blur-3xl"
        />

        {/* Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px] md:bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 md:mb-8"
        >
          <span className="px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-accent/50 text-accent text-xs md:text-sm font-mono tracking-widest uppercase bg-accent/5 backdrop-blur-sm">
            Full Stack Developer
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter mb-6 md:mb-8 leading-none mix-blend-difference"
        >
          ABDULLAH
          <br />
          <span className={`text-transparent bg-clip-text bg-gradient-to-r from-accent ${theme === 'dark' ? 'to-white' : 'to-black'}`}>
            HABIB
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-2xl max-w-xl md:max-w-2xl text-secondary font-light mb-10 md:mb-12 px-4"
        >
          Crafting <span className="font-bold text-primary">immersive</span> digital experiences with
          <span className="font-bold text-accent"> Next.js</span> and
          <span className="font-bold text-accent"> React</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Magnetic>
            <Link
              href="#projects"
              className={`group relative px-8 py-4 bg-primary text-primary border-2 border-primary overflow-hidden font-bold tracking-wider  transition-colors inline-flex items-center gap-2`}
            >
              <span className="relative z-10 flex items-center gap-2">
                VIEW PROJECTS <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-primary text-primary mix-blend-difference scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
            </Link>
          </Magnetic>

          <Magnetic>
            <Link
              href="#contact"
              className="group relative px-8 py-4 bg-transparent text-primary border-2 border-primary overflow-hidden font-bold tracking-wider ${theme === 'dark' ? 'hover:text-white' : 'hover:text-black'}} transition-colors inline-flex items-center gap-2"
            >
              <span className="relative z-10">CONTACT ME</span>
              <div className="absolute inset-0 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
            </Link>
          </Magnetic>

          <Magnetic>
            <a
              href="/abdullahhabibresume.pdf"
              download
              className={`group relative px-8 py-4 bg-transparent text-primary border-2 border-primary overflow-hidden font-bold tracking-wider ${theme === 'dark' ? 'hover:text-white' : 'hover:text-black'}} transition-colors inline-flex items-center gap-2`}
            >
              <span className="relative z-10 flex items-center gap-2">
                RESUME <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] md:text-xs font-mono text-secondary uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Mouse className="w-5 h-5 md:w-6 md:h-6 text-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

