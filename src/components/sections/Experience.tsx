"use client";

import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    role: "Research Intern",
    company: "CSTAR Lab, IIIT Hyderabad",
    period: "2024 - 2026",
    description: "Research on GenAI applications in cybersecurity, focusing on LLM vulnerabilities and robust system architectures.",
  },
  {
    role: "Systems Developer Intern",
    company: "Cognizant Technology Solutions",
    period: "2022 - 2023",
    description: "Built and enhanced a Hospital Device Management System leveraging React, MongoDB, and Git to streamline medical device tracking, maintenance scheduling, and healthcare operations.",
  },
  {
    role: "Backend Engineering Intern",
    company: "Wipro Limited",
    period: "Summer 2022",
    description: "Built scalable microservices using Spring boot, improving API response times by 40%.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-[#00f3ff]">03.</span> Experience
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] mx-auto rounded"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00f3ff] via-[#bd00ff] to-transparent transform md:-translate-x-1/2"></div>

          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative flex items-center justify-between mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-row`}
            >
              <div className="absolute left-[-4px] md:left-1/2 w-2 h-2 bg-[#00f3ff] rounded-full transform md:-translate-x-1/2 shadow-[0_0_10px_#00f3ff]"></div>

              <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${index % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
                <div className="glass p-6 rounded-xl hover:border-[#00f3ff]/50 transition-colors border border-transparent group">
                  <h3 className="text-xl font-bold font-mono group-hover:text-[#00f3ff] transition-colors">{exp.role}</h3>
                  <h4 className="text-lg text-white/80 mb-2">{exp.company}</h4>
                  <span className="text-sm font-mono text-[#bd00ff] mb-4 block">{exp.period}</span>
                  <p className="text-sm text-white/70">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
