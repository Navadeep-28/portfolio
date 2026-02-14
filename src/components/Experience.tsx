"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { experience, education } from "@/data/portfolio";
import TextReveal from "./TextReveal";

export default function Experience() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [activeId, setActiveId] = useState(experience[0].id);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="section-padding relative"
    >
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-primary-400 font-mono text-sm mb-4 block"
          >
            04. Experience
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display">
            <TextReveal>Where I&apos;ve worked</TextReveal>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Company tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0"
          >
            {experience.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setActiveId(exp.id)}
                className={`relative text-left px-6 py-4 rounded-xl transition-all duration-300 whitespace-nowrap lg:whitespace-normal ${
                  activeId === exp.id
                    ? "bg-primary-600/10 text-white"
                    : "text-white/40 hover:text-white/70 hover:bg-white/5"
                }`}
                data-cursor-hover
              >
                {activeId === exp.id && (
                  <motion.div
                    layoutId="experience-indicator"
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary-500 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="font-medium">{exp.company}</span>
                <span className="block text-xs text-white/30 mt-1">
                  {exp.period}
                </span>
              </button>
            ))}
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {experience
              .filter((exp) => exp.id === activeId)
              .map((exp) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="glass rounded-2xl p-8 md:p-10"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-primary-400 font-medium">
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="animated-underline"
                        data-cursor-hover
                      >
                        @ {exp.company}
                      </a>
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-white/40">
                      <span>{exp.period}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {exp.description.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 text-white/60"
                      >
                        <span className="text-primary-400 mt-1.5 flex-shrink-0">
                          ▹
                        </span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-primary-500/10 text-xs font-mono text-primary-400 border border-primary-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </motion.div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold font-display mb-8 text-white/80">
            🎓 Education
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, i) => (
              <div key={i} className="glass rounded-2xl p-6 glow-border">
                <h4 className="text-lg font-bold text-white mb-1">
                  {edu.degree}
                </h4>
                <p className="text-primary-400 font-medium mb-1">{edu.school}</p>
                <p className="text-sm text-white/40 mb-3">{edu.year}</p>
                <p className="text-sm text-white/50">{edu.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}