"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Terminal", href: "#terminal" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass py-4" : "bg-transparent py-6"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="text-xl font-bold font-mono tracking-tighter">
          <span className="text-white">Kesari</span>
          <span className="text-gradient">Prak</span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-white/70 hover:text-white hover:drop-shadow-[0_0_8px_rgba(0,243,255,0.8)] transition-all font-mono"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Prakhar_Kesari_Resume.pdf"
            className="px-4 py-2 text-sm font-mono text-neon-blue border border-neon-blue rounded hover:bg-neon-blue/10 transition-colors shadow-[0_0_10px_rgba(0,243,255,0.2)]"
          >
            Resume
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
