"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  return (
    <footer className="relative py-12 border-t border-white/10 bg-[#000000]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex space-x-6 mb-8"
        >
          <a href="https://github.com/prakharkesari" className="text-white/50 hover:text-[#00f3ff] transition-colors"><FaGithub size={20} /></a>
          <a href="https://linkedin.com/in/prakharkesari" className="text-white/50 hover:text-[#00f3ff] transition-colors"><FaLinkedin size={20} /></a>
          {/* <a href="#" className="text-white/50 hover:text-[#00f3ff] transition-colors"><FaTwitter size={20} /></a> */}
          <button 
            onClick={() => {
              navigator.clipboard.writeText("prakharkesari1998@gmail.com");
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="text-white/50 hover:text-[#00f3ff] transition-colors relative"
          >
            <Mail size={20} />
            {copied && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#00f3ff] text-black text-xs font-bold px-2 py-1 rounded whitespace-nowrap animate-in fade-in zoom-in duration-200">
                Copied!
              </span>
            )}
          </button>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/50 font-mono text-sm text-center"
        >
          {/* Built with Next.js, Tailwind & Framer Motion.<br/> */}
          &copy; {new Date().getFullYear()} Prakhar Kesari. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}
