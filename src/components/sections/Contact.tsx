"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-[#00f3ff]">06.</span> Let's Connect
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] mx-auto rounded"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto glass p-8 md:p-12 rounded-2xl border border-white/10"
        >
          <p className="text-center text-white/80 mb-8 font-mono">
            Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative group">
                <input type="text" id="name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00f3ff] transition-colors peer" placeholder=" " required />
                <label htmlFor="name" className="absolute left-4 top-3 text-white/50 transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#00f3ff] peer-valid:-top-6 peer-valid:text-xs peer-valid:text-[#00f3ff]">Name</label>
              </div>
              <div className="relative group">
                <input type="email" id="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00f3ff] transition-colors peer" placeholder=" " required />
                <label htmlFor="email" className="absolute left-4 top-3 text-white/50 transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#00f3ff] peer-valid:-top-6 peer-valid:text-xs peer-valid:text-[#00f3ff]">Email</label>
              </div>
            </div>
            
            <div className="relative group mt-8">
              <textarea id="message" rows={5} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00f3ff] transition-colors peer resize-none" placeholder=" " required></textarea>
              <label htmlFor="message" className="absolute left-4 top-3 text-white/50 transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:text-[#00f3ff] peer-valid:-top-6 peer-valid:text-xs peer-valid:text-[#00f3ff]">Message</label>
            </div>
            
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] rounded-lg font-bold text-white hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all flex items-center justify-center gap-2 group">
              Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
