// src/app/page.tsx

"use client";
import { useEffect } from "react";
import Lenis from "lenis";

import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import ParticleCanvas from "@/components/ParticleCanvas";
import FloatingShapes from "@/components/FloatingShapes";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ScrollCanvas from "@/components/ScrollCanvas";                // ✅ NEW
import Projects from "@/components/Projects";
import WaveCanvas from "@/components/WaveCanvas";                    // ✅ NEW
import Experience from "@/components/Experience";
import ConstellationCanvas from "@/components/ConstellationCanvas";  // ✅ NEW
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  // Smooth scroll with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Global elements */}
      <CustomCursor />
      <ScrollProgress />
      <ParticleCanvas />
      <FloatingShapes />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main className="relative z-10">
        <Hero />

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <About />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Skills />

        {/* ✅ SCROLL-TRIGGERED CANVAS #1: Morphing Particle Geometry
            Grid → Sphere → Tornado → DNA as you scroll
            200vh tall sticky section */}
        <ScrollCanvas />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Projects />

        {/* ✅ SCROLL-TRIGGERED CANVAS #2: Wave Distortion
            Flat lines → Intense wave storm as you scroll
            150vh tall sticky section */}
        <WaveCanvas />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Experience />

        {/* ✅ SCROLL-TRIGGERED CANVAS #3: Constellation Builder
            Stars appear and connect progressively as you scroll
            180vh tall sticky section */}
        <ConstellationCanvas />

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <Contact />
      </main>

      <Footer />
    </>
  );
}