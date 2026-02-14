"use client";
import { motion } from "framer-motion";
import { personalInfo, socialLinks, navItems } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import { FiGithub, FiLinkedin, FiInstagram, FiHeart, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { icon: FiGithub, href: socialLinks.github, label: "GitHub" },
    { icon: FiLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
    { icon: FiInstagram, href: socialLinks.instagram, label: "Instagram" },
  ];

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="text-2xl font-bold gradient-text font-display">
              {personalInfo.firstName}
              <span className="text-white">.</span>
            </span>
            <p className="text-white/40 mt-4 text-sm leading-relaxed max-w-xs">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm text-white/30 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/40 hover:text-primary-400 transition-colors py-1 animated-underline inline-block"
                  data-cursor-hover
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm text-white/30 uppercase tracking-wider mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {socials.map((social) => (
                <MagneticButton
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg border border-white/10 hover:border-primary-500/50 flex items-center justify-center text-white/40 hover:text-primary-400 transition-all duration-300"
                  strength={0.3}
                >
                  <social.icon size={18} />
                </MagneticButton>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30 flex items-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name}. Built with{" "}
            <FiHeart className="text-red-400 inline" size={14} /> using Next.js
          </p>

          {/* Scroll to top */}
          <MagneticButton
            onClick={scrollToTop}
            className="group w-10 h-10 rounded-full border border-white/10 hover:border-primary-500/50 flex items-center justify-center text-white/40 hover:text-primary-400 transition-all duration-300 hover:bg-white/5"
            strength={0.3}
          >
            <FiArrowUp
              size={18}
              className="group-hover:-translate-y-0.5 transition-transform"
            />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}