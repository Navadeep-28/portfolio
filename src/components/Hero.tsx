"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { personalInfo, socialLinks, stats } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import AnimatedCounter from "./AnimatedCounter";
import GradientBlob from "./GradientBlob";
import TextReveal from "./TextReveal";
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiArrowDown,
  FiDownload,
} from "react-icons/fi";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const socialIcons = [
    { icon: FiGithub, href: socialLinks.github, label: "GitHub" },
    { icon: FiLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
    { icon: FiInstagram, href: socialLinks.instagram, label: "Instagram" },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <GradientBlob
          className="-top-40 -left-40 opacity-30"
          color1="from-primary-600/30"
          color2="to-accent-cyan/20"
          size="w-[500px] h-[500px]"
        />
        <GradientBlob
          className="-bottom-40 -right-40 opacity-20"
          color1="from-accent-pink/30"
          color2="to-primary-600/20"
          size="w-[600px] h-[600px]"
          delay={5}
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 grid-bg opacity-50" />
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full"
      >
        <div className="flex flex-col items-center text-center">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
              </span>
              <span className="text-sm text-white/70">
                {personalInfo.available
                  ? "Available for new projects"
                  : "Currently unavailable"}
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <div className="mb-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-primary-400 font-mono mb-4"
            >
              Hi, I&apos;m
            </motion.p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold font-display leading-[0.9] mb-4">
              <TextReveal delay={0.2}>
                {personalInfo.name}
              </TextReveal>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text font-display">
                {personalInfo.title}
              </h2>
            </motion.div>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="max-w-2xl text-base md:text-lg text-white/50 leading-relaxed mb-10"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <MagneticButton
              onClick={() =>
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group relative px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-glow-md"
              strength={0.2}
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <FiArrowDown className="group-hover:translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </MagneticButton>

            <MagneticButton
              href={personalInfo.resumeUrl}
              className="group px-8 py-4 border border-white/20 hover:border-white/40 text-white font-medium rounded-full transition-all duration-300 hover:bg-white/5 flex items-center gap-2"
              strength={0.2}
            >
              <FiDownload className="group-hover:-translate-y-0.5 transition-transform" />
              Resume
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center gap-4 mb-16"
          >
            {socialIcons.map((social, i) => (
              <MagneticButton
                key={social.label}
                href={social.href}
                className="w-12 h-12 rounded-full border border-white/10 hover:border-primary-500/50 flex items-center justify-center text-white/50 hover:text-primary-400 transition-all duration-300 hover:bg-white/5 hover:shadow-glow-sm"
                strength={0.3}
              >
                <social.icon size={20} />
              </MagneticButton>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold font-display gradient-text mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-white/40">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ opacity: [1, 0], y: [0, 12] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-primary-400"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}