'use client';

import Link from 'next/link';
import { Sun, Moon, Github, Linkedin, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '@/app/context/ThemeContext';
import { useState, useEffect } from 'react';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === 'dark';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navItems = ['about', 'skills', 'projects', 'experience', 'contact'];

  // Animation variants
  const navLinkVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const socialIconVariants = {
    hover: { y: -3, scale: 1.1 },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, x: '100%', transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 md:px-10
          ${scrolled
            ? 'bg-primary/80 shadow-lg backdrop-blur-md border-b border-primary/5'
            : 'bg-transparent'
          }
          text-primary
          `}
      >
        <div className="container mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl md:text-3xl font-black tracking-tighter relative group overflow-hidden uppercase z-50"
            onClick={() => setIsOpen(false)}
          >
            <motion.span
              initial={{ y: 0 }}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="block relative z-10"
            >
              Abdullah Habib
            </motion.span>
            <motion.span
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-0 left-0 h-1 rounded-full bg-accent origin-left"
            ></motion.span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((id, index) => (
              <motion.div
                key={id}
                initial="hidden"
                animate="visible"
                variants={navLinkVariants}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <Link
                  href={`#${id}`}
                  className="font-bold text-sm lg:text-base relative group overflow-hidden py-1 uppercase tracking-widest hover:text-accent transition-colors duration-300"
                >
                  <span className="relative z-10">
                    {id}
                  </span>
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-0.5 rounded-full bg-accent"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                </Link>
              </motion.div>
            ))}

            <div className="flex items-center gap-6 pl-6 border-l border-primary/20">
              <motion.a
                href="https://github.com/abdullahhabibpro"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-accent transition-colors duration-300"
                aria-label="GitHub"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <Github className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/abdullahhabibullah"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-accent transition-colors duration-300"
                aria-label="LinkedIn"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>

              <motion.button
                onClick={toggleTheme}
                className="p-2 rounded-full transition-all duration-300 transform hover:bg-secondary/20"
                whileHover={{ scale: 1.15, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-accent" />
                ) : (
                  <Moon className="w-5 h-5 text-accent" />
                )}
              </motion.button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg focus:outline-none relative z-50 text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.div
                  key="x-icon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-8 h-8" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu-icon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-8 h-8" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left"
          style={{ scaleX }}
        />

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={mobileMenuVariants}
              className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-xl flex flex-col justify-center items-center md:hidden"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                transition={{ delayChildren: 0.2, staggerChildren: 0.1 }}
                className="flex flex-col items-center space-y-8"
              >
                {navItems.map((id) => (
                  <motion.div key={id} variants={mobileItemVariants}>
                    <Link
                      href={`#${id}`}
                      className="text-4xl font-black uppercase tracking-tighter hover:text-accent transition-colors duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      {id}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  variants={mobileItemVariants}
                  className="flex items-center gap-8 pt-8 mt-8 border-t border-primary/10"
                >
                  <a
                    href="https://github.com/abdullahhabibpro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:text-accent transition-colors"
                  >
                    <Github className="w-8 h-8" />
                  </a>
                  <a
                    href="https://linkedin.com/in/abdullahhabibullah"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:text-accent transition-colors"
                  >
                    <Linkedin className="w-8 h-8" />
                  </a>
                  <button
                    onClick={toggleTheme}
                    className="p-2 hover:text-accent transition-colors"
                  >
                    {isDark ? <Sun className="w-8 h-8" /> : <Moon className="w-8 h-8" />}
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}