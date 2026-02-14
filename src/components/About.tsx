// src/components/About.tsx

"use client";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

// ✅ IMPORT YOUR IMAGE — enables auto blur placeholder + build-time optimization
import profilePic from "@/../public/images/profile.jpeg";

import { personalInfo, techStack } from "@/data/portfolio";
import TextReveal from "./TextReveal";

export default function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-primary-400 font-mono text-sm mb-4 block"
          >
            01. About Me
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display">
            <TextReveal>Turning ideas into digital reality</TextReveal>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* ========== PHOTO SECTION ========== */}
          <motion.div style={{ y: imageY }} className="relative">
            <div className="relative aspect-square max-w-md mx-auto">

              {/* Decorative tilted border behind image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: -6 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute inset-4 border-2 border-primary-500/30 rounded-2xl"
              />

              {/* ✅ MAIN IMAGE CONTAINER */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-full h-full rounded-2xl overflow-hidden glass group"
              >
                {/* =============================================
                    🖼️ YOUR PHOTO WITH BLUR PLACEHOLDER
                    ============================================= */}
                <Image
                  src={profilePic}
                  alt={`Photo of ${personalInfo.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 448px"
                  priority
                  quality={90}
                  placeholder="blur"
                  className="
                    object-cover 
                    transition-all duration-700 ease-out
                    group-hover:scale-105 
                    group-hover:brightness-110
                  "
                  style={{ objectPosition: "center top" }}
                />

                {/* Dark gradient overlay — bottom fade */}
                <div
                  className="
                    absolute inset-0 
                    bg-gradient-to-t from-dark-900/60 via-dark-900/10 to-transparent
                  "
                />

                {/* Color tint overlay — appears on hover */}
                <div
                  className="
                    absolute inset-0 
                    bg-gradient-to-br from-primary-600/20 via-transparent to-accent-cyan/20
                    opacity-0 group-hover:opacity-100 
                    transition-opacity duration-500
                  "
                />

                {/* Scanline effect overlay */}
                <div
                  className="
                    absolute inset-0 opacity-[0.03]
                    pointer-events-none
                  "
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
                  }}
                />
              </motion.div>

              {/* ✅ Floating badge — bottom right */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                className="
                  absolute -right-4 -bottom-4 z-20
                  glass rounded-2xl p-4 shadow-glow-sm
                  hover:shadow-glow-md transition-shadow duration-300
                "
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <span className="text-xl">🚀</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">5+ Years</p>
                    <p className="text-white/40 text-xs">Experience</p>
                  </div>
                </div>
              </motion.div>

              {/* ✅ Floating badge — top left */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: -20 }}
                animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                className="
                  absolute -left-4 top-8 z-20
                  glass rounded-full px-4 py-2 shadow-glow-sm
                  hover:shadow-glow-md transition-shadow duration-300
                "
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm">📍</span>
                  <span className="text-xs text-white/70">
                    {personalInfo.location}
                  </span>
                </div>
              </motion.div>

              {/* ✅ Status dot — top right */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, type: "spring" }}
                className="
                  absolute -right-2 top-4 z-20
                  glass rounded-full px-3 py-1.5
                "
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span
                      className="
                        animate-ping absolute inline-flex h-full w-full 
                        rounded-full bg-green-400 opacity-75
                      "
                    />
                    <span
                      className="
                        relative inline-flex rounded-full h-2 w-2 bg-green-400
                      "
                    />
                  </span>
                  <span className="text-[10px] text-green-400 font-medium uppercase tracking-wider">
                    Available
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ========== TEXT CONTENT SECTION ========== */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <p className="text-lg text-white/70 leading-relaxed">
                {personalInfo.description}
              </p>

              <p className="text-white/50 leading-relaxed">
                When I&apos;m not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge through
                blog posts and tech talks. I believe in writing clean, maintainable
                code and creating intuitive user experiences.
              </p>

              {/* Tech marquee */}
              <div className="pt-6">
                <p className="text-sm text-white/30 uppercase tracking-widest mb-4">
                  Technologies I work with
                </p>
                <div className="relative overflow-hidden py-3">
                  {/* Fade edges */}
                  <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-dark-900 to-transparent z-10" />
                  <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-dark-900 to-transparent z-10" />

                  <motion.div
                    animate={{ x: [0, -1920] }}
                    transition={{
                      x: {
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                      },
                    }}
                    className="flex gap-4 whitespace-nowrap"
                  >
                    {[...techStack, ...techStack, ...techStack].map(
                      (tech, i) => (
                        <span
                          key={i}
                          className="
                            px-4 py-2 rounded-full border border-white/10 
                            text-sm text-white/50 
                            hover:border-primary-500/50 hover:text-primary-400 
                            transition-colors
                          "
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </motion.div>
                </div>
              </div>

              {/* Quick info grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { label: "Location", value: personalInfo.location },
                  { label: "Email", value: personalInfo.email },
                ].map((info) => (
                  <div key={info.label} className="space-y-1">
                    <p className="text-xs text-white/30 uppercase tracking-wider">
                      {info.label}
                    </p>
                    <p className="text-white/70 text-sm">{info.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}