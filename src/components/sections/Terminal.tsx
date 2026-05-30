"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal as TerminalIcon } from "lucide-react";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", content: "Welcome to PK_OS v1.0.0" },
    { type: "system", content: "Type 'help' to see available commands." },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, { type: "user", content: `visitor@prakhar:~$ ${input}` }];

    switch (cmd) {
      case "help":
        newHistory.push({ type: "system", content: "Available commands: help, about, skills, projects, clear, whoami" });
        break;
      case "about":
        newHistory.push({ type: "system", content: "M.Tech CSIS student passionate about Cybersecurity and GenAI." });
        break;
      case "skills":
        newHistory.push({ type: "system", content: "C/C++, Linux, CyberSecurity, ML, Cloud..." });
        break;
      case "projects":
        newHistory.push({ type: "system", content: "POSIX Shell, RAG AI Assistant, CIS Compliance Checker." });
        break;
      case "whoami":
        newHistory.push({ type: "system", content: "You are an awesome visitor checking out my portfolio." });
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        newHistory.push({ type: "system", content: `Command not found: ${cmd}. Type 'help' for available commands.` });
    }

    setHistory(newHistory);
    setInput("");
  };

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  return (
    <section id="terminal" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono mb-4 flex items-center justify-center gap-4">
            <span className="text-[#bd00ff]">05.</span> Interactive Shell <TerminalIcon size={40} className="text-[#00f3ff]" />
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#00f3ff] to-[#bd00ff] mx-auto rounded"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto rounded-lg overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(0,243,255,0.1)] bg-[#0a0a0a] font-mono"
        >
          <div className="bg-[#1a1a1a] px-4 py-2 flex items-center gap-2 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-xs text-white/50">bash - pk_os</span>
          </div>
          
          <div className="p-6 h-80 overflow-y-auto text-sm">
            {history.map((line, i) => (
              <div key={i} className={`mb-2 ${line.type === 'system' ? 'text-[#00f3ff]' : 'text-white'}`}>
                {line.content}
              </div>
            ))}
            <div ref={endRef} />
            
            <form onSubmit={handleCommand} className="flex mt-2">
              <span className="text-green-500 mr-2">visitor@prakhar:~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none border-none text-white caret-[#00f3ff]"
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
