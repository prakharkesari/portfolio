"use client";

import { useState } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Terminal from "@/components/sections/Terminal";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <main className="flex min-h-screen flex-col items-center justify-between">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Terminal />
          <Contact />
        </main>
      )}
    </>
  );
}
