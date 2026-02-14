"use client";
import { motion } from "framer-motion";

interface GradientBlobProps {
  className?: string;
  color1?: string;
  color2?: string;
  size?: string;
  delay?: number;
}

export default function GradientBlob({
  className = "",
  color1 = "from-primary-600/20",
  color2 = "to-accent-cyan/20",
  size = "w-96 h-96",
  delay = 0,
}: GradientBlobProps) {
  return (
    <motion.div
      className={`absolute ${size} bg-gradient-to-br ${color1} ${color2} rounded-full blur-3xl ${className}`}
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 90, 180, 270, 360],
        borderRadius: [
          "60% 40% 30% 70% / 60% 30% 70% 40%",
          "30% 60% 70% 40% / 50% 60% 30% 60%",
          "60% 40% 30% 70% / 60% 30% 70% 40%",
        ],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
        delay,
      }}
    />
  );
}