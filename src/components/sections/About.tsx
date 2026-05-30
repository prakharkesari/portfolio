"use client";

import { motion } from "framer-motion";
import { BookOpen, Cpu, Shield, User } from "lucide-react";

const ABOUT_CARDS = [
  {
    title: "Education",
    icon: <BookOpen className="text-[#00f3ff] mb-4" size={32} />,
    content: "M.Tech in CSIS at IIIT Hyderabad",
  },
  {
    title: "Development Interests",
    icon: <Cpu className="text-[#00f3ff] mb-4" size={32} />,
    content: "AI, GenAI, Backend Engineering, Distributed Systems, System Design",
  },
  {
    title: "Research Interests",
    icon: <Shield className="text-[#00f3ff] mb-4" size={32} />,
    content: "Cybersecurity, Operating Systems, Systems Programming",
  },
  {
    title: "Personal Interests",
    icon: <User className="text-[#00f3ff] mb-4" size={32} />,
    content: "Solo Travel, Trekking, Marathon, Mountains, Bike Rides, Music",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 min-h-screen relative flex items-center">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-[#00f3ff]">01.</span> About Me
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] mx-auto rounded"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-lg text-white/80 font-mono"
          >
            <p>
              Hey! I'm Prakhar, an M.Tech student at IIIT Hyderabad specializing in Computer Science and Information Security.
            </p>
            <p>
              I am passionate about building scalable, secure, and intelligent systems. My journey spans across Cyber Security, Machine Learning, and Systems Programming, allowing me to approach problems from a unique, multi-disciplinary perspective.
            </p>
            <p>
              When I'm not coding or researching, you can find me exploring the world through solo travels, trekking in the mountains, relaxing at beaches, going on long walks, and immersing myself in music.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ABOUT_CARDS.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-xl hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 border border-[#00f3ff]/20 hover:border-[#00f3ff]/50 hover:shadow-[0_0_15px_rgba(0,243,255,0.2)] group"
              >
                {card.icon}
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#00f3ff] transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-white/70">{card.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
