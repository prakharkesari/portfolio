"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const SKILL_CATEGORIES = ["All", "Programming", "Machine Learning", "Cybersecurity"];

const SKILLS = [
  { name: "C/C++", category: "Programming", level: 90 },
  { name: "Python", category: "Programming", level: 95 },
  { name: "Java", category: "Programming", level: 85 },
  { name: "Bash", category: "Programming", level: 80 },
  { name: "ML", category: "Machine Learning", level: 85 },
  { name: "NLP", category: "Machine Learning", level: 80 },
  { name: "CV", category: "Machine Learning", level: 75 },
  { name: "GenAI & RAG", category: "Machine Learning", level: 80 },
  { name: "Cybersecurity", category: "Cybersecurity", level: 85 },
  { name: "OS", category: "Cybersecurity", level: 90 },
  { name: "CN", category: "Cybersecurity", level: 90 },
  // { name: "Node.js", category: "Backend & DevOps", level: 85 },
  // { name: "Docker & K8s", category: "Backend & DevOps", level: 80 },
  // { name: "AWS/GCP", category: "Backend & DevOps", level: 75 },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = activeCategory === "All"
    ? SKILLS
    : SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-[#bd00ff]">02.</span> Skills & Arsenal
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] mx-auto rounded"></div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-mono text-sm transition-all duration-300 border ${activeCategory === cat
                  ? "bg-[#00f3ff]/20 border-[#00f3ff] text-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.4)]"
                  : "glass border-transparent text-white/70 hover:text-white"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              key={skill.name}
              className="glass p-6 rounded-xl hover:bg-white/10 transition-all border border-transparent hover:border-[#bd00ff]/50 hover:shadow-[0_0_15px_rgba(189,0,255,0.2)] group"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-mono font-bold group-hover:text-[#00f3ff] transition-colors">{skill.name}</h3>
                <span className="text-sm text-[#bd00ff]">{skill.level}%</span>
              </div>
              <div className="w-full bg-black/50 rounded-full h-2 overflow-hidden border border-white/5">
                <motion.div
                  className="bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] h-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
