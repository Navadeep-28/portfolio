"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/data/portfolio";
import TextReveal from "./TextReveal";
import TiltCard from "./TiltCard";

export default function Skills() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={containerRef} className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 dot-bg opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-primary-400 font-mono text-sm mb-4 block"
          >
            02. Skills & Expertise
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display">
            <TextReveal>My technical toolkit</TextReveal>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
            >
              <TiltCard
                className="h-full"
                tiltAmount={5}
                glareOpacity={0.05}
              >
                <div className="glass rounded-2xl p-8 h-full glow-border relative overflow-hidden group">
                  {/* Category header */}
                  <div className="flex items-center gap-3 mb-8">
                    <span className="text-3xl">{category.icon}</span>
                    <h3 className="text-xl font-bold text-white">
                      {category.category}
                    </h3>
                  </div>

                  {/* Skills list */}
                  <div className="space-y-5">
                    {category.items.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                          duration: 0.5,
                          delay: categoryIndex * 0.15 + skillIndex * 0.1,
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-white/70">{skill.name}</span>
                          <span className="text-xs font-mono text-primary-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={
                              isInView ? { width: `${skill.level}%` } : { width: 0 }
                            }
                            transition={{
                              duration: 1.2,
                              delay: categoryIndex * 0.15 + skillIndex * 0.1 + 0.3,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                            className="h-full rounded-full relative"
                            style={{
                              background: `linear-gradient(90deg, #a855f7, #06b6d4)`,
                            }}
                          >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-glow-sm" />
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary-600/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}