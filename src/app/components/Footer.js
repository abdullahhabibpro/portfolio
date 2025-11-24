'use client';
import { Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { useInView } from "react-intersection-observer";

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const currentYear = new Date().getFullYear();

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.footer
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
      }}
      className="py-12 bg-primary text-primary transition-colors duration-500 border-t-2 border-primary"
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-center space-x-6 mb-6">
          <motion.a
            href="https://github.com/abdullahhabibpro"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            className="p-3 border border-primary rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all duration-300"
            aria-label="View Abdullah Habib's GitHub profile"
          >
            <Github className="w-6 h-6" />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/abdullahhabibullah"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: -5 }}
            className="p-3 border border-primary rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all duration-300"
            aria-label="View Abdullah Habib's LinkedIn profile"
          >
            <Linkedin className="w-6 h-6" />
          </motion.a>
        </div>
        <motion.p
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 0.2 } }
          }}
          className="text-sm md:text-base font-mono uppercase tracking-widest text-center text-secondary"
        >
          &copy; {currentYear} Abdullah Habib. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  );
}