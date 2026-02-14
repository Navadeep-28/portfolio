"use client";
import { motion } from "framer-motion";

export default function FloatingShapes() {
  const shapes = [
    { size: 60, x: "10%", y: "20%", delay: 0, duration: 7, color: "border-primary-500/20" },
    { size: 40, x: "80%", y: "15%", delay: 1, duration: 9, color: "border-accent-cyan/20" },
    { size: 80, x: "70%", y: "60%", delay: 2, duration: 8, color: "border-accent-pink/20" },
    { size: 30, x: "20%", y: "70%", delay: 0.5, duration: 6, color: "border-primary-400/20" },
    { size: 50, x: "50%", y: "30%", delay: 1.5, duration: 10, color: "border-accent-cyan/15" },
    { size: 35, x: "90%", y: "80%", delay: 3, duration: 7, color: "border-primary-300/15" },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute border ${shape.color} rounded-xl`}
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
}