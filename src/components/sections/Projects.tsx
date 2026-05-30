"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    title: "POSIX Shell Implementation",
    description: "A fully functional Unix shell written in C supporting pipes, redirection, background processes, and custom built-in commands.",
    tech: ["C", "Linux", "Systems Programming"],
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "RAG-based AI Assistant",
    description: "An intelligent document querying system utilizing Retrieval-Augmented Generation with LangChain, Pinecone, and OpenAI.",
    tech: ["Python", "LangChain", "Vector DB", "React"],
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "CIS Compliance Checker",
    description: "Automated security auditing tool that verifies system configurations against CIS Benchmarks using bash and Python.",
    tech: ["Bash", "Python", "Security", "Linux"],
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Fake News Detection",
    description: "Deep learning model built to classify and detect fake news articles with 94% accuracy using NLP techniques.",
    tech: ["PyTorch", "NLP", "Machine Learning"],
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-[#00f3ff]">04.</span> Featured Projects
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] mx-auto rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-xl overflow-hidden group hover:shadow-[0_0_20px_rgba(0,243,255,0.15)] transition-all duration-500 border border-white/5 hover:border-[#00f3ff]/30"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-[#00f3ff]/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold font-mono group-hover:text-[#00f3ff] transition-colors">{project.title}</h3>
                  <div className="flex gap-3">
                    {/* <a href={project.github} className="text-white/70 hover:text-[#00f3ff] transition-colors"><FaGithub size={20} /></a> */}
                    {/* <a href={project.demo} className="text-white/70 hover:text-[#00f3ff] transition-colors"><ExternalLink size={20} /></a> */}
                  </div>
                </div>
                <p className="text-white/70 text-sm mb-6 h-16">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-mono px-3 py-1 bg-white/5 rounded-full text-[#bd00ff] border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
