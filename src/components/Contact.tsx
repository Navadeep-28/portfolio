// src/components/Contact.tsx

"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, socialLinks } from "@/data/portfolio";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";
import GradientBlob from "./GradientBlob";
import toast from "react-hot-toast";
import {
  FiMail,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiSend,
  FiLoader,
} from "react-icons/fi";

export default function Contact() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ UPDATED — Netlify Forms submission (no backend needed)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contact",
          ...formData,
        }).toString(),
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: FiMail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: FiMapPin,
      label: "Location",
      value: personalInfo.location,
      href: "#",
    },
  ];

  const socials = [
    { icon: FiGithub, href: socialLinks.github, label: "GitHub" },
    { icon: FiLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
    { icon: FiInstagram, href: socialLinks.instagram, label: "Instagram" },
  ];

  return (
    <section
      id="contact"
      ref={containerRef}
      className="section-padding relative overflow-hidden"
    >
      {/* ✅ ADDED — Hidden form for Netlify detection */}
      <form name="contact" data-netlify="true" hidden>
        <input type="text" name="name" />
        <input type="email" name="email" />
        <input type="text" name="subject" />
        <textarea name="message"></textarea>
      </form>

      {/* Background */}
      <GradientBlob
        className="-top-40 -right-40 opacity-10"
        size="w-[600px] h-[600px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-primary-400 font-mono text-sm mb-4 block"
          >
            05. Get In Touch
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
            <TextReveal>Let&apos;s work together</TextReveal>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-white/50 text-lg"
          >
            Have a project in mind or just want to chat? I&apos;d love to hear
            from you. Fill out the form below or reach out directly.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12">
          {/* ✅ UPDATED — Added name and data-netlify to form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            name="contact"
            data-netlify="true"
            className="glass rounded-2xl p-8 md:p-10 space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/40 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 outline-none transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm text-white/40 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 outline-none transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/40 mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 outline-none transition-all duration-300"
                placeholder="Project Inquiry"
              />
            </div>

            <div>
              <label className="block text-sm text-white/40 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 outline-none transition-all duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* ✅ FIXED — No more nested buttons */}
            <MagneticButton
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto group relative px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-medium rounded-xl overflow-hidden transition-all duration-300 hover:shadow-glow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              strength={0.1}
            >
              {isSubmitting ? (
                <>
                  <FiLoader className="animate-spin" size={18} />
                  Sending...
                </>
              ) : (
                <>
                  <FiSend size={18} />
                  Send Message
                </>
              )}
            </MagneticButton>
          </motion.form>

          {/* Contact info sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="space-y-6"
          >
            {/* Contact cards */}
            {contactInfo.map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="glass rounded-2xl p-6 flex items-center gap-4 group hover:border-primary-500/30 transition-all duration-300 block"
                data-cursor-hover
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                  <info.icon className="text-primary-400" size={20} />
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider">
                    {info.label}
                  </p>
                  <p className="text-white/70 font-medium">{info.value}</p>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div className="glass rounded-2xl p-6">
              <p className="text-xs text-white/30 uppercase tracking-wider mb-4">
                Follow Me
              </p>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <MagneticButton
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 rounded-xl border border-white/10 hover:border-primary-500/50 flex items-center justify-center text-white/50 hover:text-primary-400 transition-all duration-300 hover:bg-white/5"
                    strength={0.3}
                  >
                    <social.icon size={20} />
                  </MagneticButton>
                ))}
              </div>
            </div>

            {/* Decorative card */}
            <div className="glass rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">💡</div>
              <p className="text-white/70 font-medium mb-1">
                Prefer email?
              </p>
              <p className="text-sm text-white/40">
                Drop me a line at{" "}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-primary-400 animated-underline"
                  data-cursor-hover
                >
                  {personalInfo.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}