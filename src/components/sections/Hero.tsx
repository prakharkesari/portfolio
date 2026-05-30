"use client";

import { motion } from "framer-motion";
import { Mail, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Hero() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const fullText = "M.Tech CSIS at IIIT Hyderabad | ML/NLP Enthusiast | Cybersecurity Researcher";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 75);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="z-10 text-center px-4 w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-[#00f3ff] font-mono mb-6 tracking-widest text-sm md:text-base bg-white/5 inline-block px-4 py-1 rounded-full border border-white/10">
            INITIATING_SEQUENCE...
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative group inline-block"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tighter">
            Prakhar <span className="text-gradient">Kesari</span>
          </h1>
          <div className="absolute -inset-4 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500 rounded-full z-[-1]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="h-8 mb-12 mt-4"
        >
          <p className="text-lg md:text-2xl text-white/80 font-mono">
            {text}<span className="animate-pulse text-[#00f3ff]">_</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <a href="https://github.com/prakharkesari" target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:bg-[#00f3ff]/20 hover:text-[#00f3ff] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] hover:-translate-y-1 transition-all duration-300">
            <FaGithub size={24} />
          </a>
          <a href="https://linkedin.com/in/prakharkesari" target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:bg-[#00f3ff]/20 hover:text-[#00f3ff] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] hover:-translate-y-1 transition-all duration-300">
            <FaLinkedin size={24} />
          </a>
          <button
            onClick={() => {
              navigator.clipboard.writeText("prakharkesari1998@gmail.com");
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="p-4 glass rounded-full hover:bg-[#00f3ff]/20 hover:text-[#00f3ff] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] hover:-translate-y-1 transition-all duration-300 relative group"
          >
            <Mail size={24} />
            {copied && (
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#00f3ff] text-black text-xs font-bold px-2 py-1 rounded animate-in fade-in zoom-in duration-200">
                Mail Copied!
              </span>
            )}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <a href="#about" className="text-white/50 hover:text-[#00f3ff] transition-colors">
            <ChevronDown size={32} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
