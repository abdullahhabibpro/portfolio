'use client';

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Code, TrendingUp, Brain, Lightbulb } from "lucide-react";
import { useTheme } from '@/app/context/ThemeContext';
import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import Image from 'next/image';

const TiltCard = ({ quality, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-full"
    >
      <div className="absolute inset-0 bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
      <div className="h-full p-8 border-2 border-primary bg-primary/50 backdrop-blur-sm hover:border-accent transition-colors duration-300 relative overflow-hidden flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 flex-1 flex flex-col items-start">
          <div className="mb-6 p-4 bg-primary border border-primary/10 rounded-2xl text-accent group-hover:text-white group-hover:bg-accent transition-all duration-300 shadow-lg group-hover:scale-110 group-hover:rotate-3">
            {quality.icon}
          </div>
          <h3 className="text-xl font-black uppercase tracking-wider mb-3 group-hover:translate-x-2 transition-transform duration-300">{quality.title}</h3>
          <p className="text-secondary group-hover:text-primary transition-colors duration-300 leading-relaxed">
            {quality.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default function About() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [inViewRef, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const qualities = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Modern Tech Stack",
      desc: "Expert in React, Next.js, Node.js, and MongoDB.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Scalable Solutions",
      desc: "Building performance-optimized applications that scale.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Creative Problem Solver",
      desc: "Turning complex challenges into intuitive experiences.",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Continuous Learner",
      desc: "Embracing the latest tech trends and innovations.",
    },
  ];

  return (
    <section
      id="about"
      ref={(node) => {
        inViewRef(node);
        sectionRef.current = node;
      }}
      className="relative py-32 bg-primary text-primary overflow-hidden transition-colors duration-500 perspective-1000"
    >
      {/* Abstract Background Shape */}
      <motion.div
        style={{ y, rotate }}
        className="absolute top-0 right-0 w-[500px] h-[500px] border-[20px] border-secondary/20 rounded-full opacity-50 pointer-events-none z-0"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square">
              {/* Border accent */}
              <div className="absolute inset-0 border-4 border-accent translate-x-4 translate-y-4 z-0" />

              {/* Image container */}
              <div className="relative w-full h-full border-4 border-primary bg-secondary overflow-hidden z-10">
                <Image
                  src="/abdullahhabib.jpeg"
                  alt="Abdullah Habib - Full-Stack Developer and UI/UX Designer specializing in React, Next.js, and modern web technologies"
                  fill
                  className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  quality={90}
                />
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <span className="text-accent font-mono text-sm tracking-widest uppercase mb-2 block">Who I Am</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8">
              About <br /> Me
            </h2>
            <p className="text-xl md:text-2xl text-secondary max-w-3xl font-light leading-relaxed border-l-4 border-accent pl-6 mb-8">
              I am a <span className="font-bold text-primary">visionary developer</span> who merges code with creativity. My mission is to craft <span className="font-bold text-accent">digital masterpieces</span> that not only function flawlessly but also inspire and engage. I don&apos;t just build websites; I engineer experiences.
            </p>
            <div className="flex gap-4">
              <div className="h-2 w-20 bg-accent rounded-full" />
              <div className="h-2 w-10 bg-primary/20 rounded-full" />
              <div className="h-2 w-4 bg-primary/20 rounded-full" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {qualities.map((q, index) => (
            <TiltCard key={index} quality={q} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}