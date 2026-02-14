"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects, socialLinks } from "@/data/portfolio";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";
import { FiExternalLink, FiGithub, FiArrowRight } from "react-icons/fi";

export default function Projects() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [filter, setFilter] = useState<"all" | "featured">("all");

  const filteredProjects =
    filter === "featured" ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" ref={containerRef} className="section-padding relative">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div className="mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-primary-400 font-mono text-sm mb-4 block"
          >
            03. Selected Work
          </motion.span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display">
              <TextReveal>Projects I&apos;ve built</TextReveal>
            </h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="flex gap-2"
            >
              {(["all", "featured"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    filter === f
                      ? "bg-primary-600 text-white shadow-glow-sm"
                      : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                  }`}
                  data-cursor-hover
                >
                  {f === "all" ? "All Projects" : "Featured"}
                </button>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Projects */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative"
                data-cursor-hover
              >
                <div className="relative glass rounded-2xl overflow-hidden glow-border">
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative h-64 md:h-96 overflow-hidden">
                      <motion.div
                        animate={{ scale: hoveredId === project.id ? 1.05 : 1 }}
                        transition={{ duration: 0.6 }}
                        className="absolute inset-0"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-dark-900/40 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
                      </motion.div>
                      <div className="absolute top-4 left-4 px-3 py-1 glass rounded-full text-xs font-mono text-primary-400">
                        {project.year}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-10 flex flex-col justify-center">
                      <span
                        className="text-sm font-mono mb-2 block"
                        style={{ color: project.color }}
                      >
                        {project.subtitle}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold font-display mb-4 text-white group-hover:text-primary-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-white/50 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-white/5 text-xs font-mono text-white/50 border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-4">
                        <MagneticButton
                          href={project.liveUrl}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium rounded-full transition-all duration-300 hover:shadow-glow-sm"
                          strength={0.2}
                        >
                          <FiExternalLink size={16} />
                          Live Demo
                        </MagneticButton>
                        <MagneticButton
                          href={project.githubUrl}
                          className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 hover:border-white/40 text-white text-sm font-medium rounded-full transition-all duration-300 hover:bg-white/5"
                          strength={0.2}
                        >
                          <FiGithub size={16} />
                          Code
                        </MagneticButton>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredId === project.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
                    style={{
                      background: `linear-gradient(90deg, ${project.color}, transparent)`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <MagneticButton
            href={socialLinks.github}
            className="group inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors"
            strength={0.15}
          >
            View all projects on GitHub
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}