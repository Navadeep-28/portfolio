// src/components/MagneticButton.tsx

"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
  as?: "button" | "a" | "div";       // ✅ NEW
  type?: "button" | "submit" | "reset"; // ✅ NEW
  disabled?: boolean;                   // ✅ NEW
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  strength = 0.3,
  as,         // ✅ NEW
  type,       // ✅ NEW
  disabled,   // ✅ NEW
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * strength;
    const y = (e.clientY - top - height / 2) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  // ✅ Determine which HTML element to render
  const Component = as || (href ? "a" : "button");

  // ✅ Build props based on element type
  const elementProps: Record<string, unknown> = {
    className,
    onClick,
    "data-cursor-hover": true,
  };

  if (Component === "a") {
    elementProps.href = href;
    elementProps.target = "_blank";
    elementProps.rel = "noopener noreferrer";
  }

  if (Component === "button") {
    elementProps.type = type || "button";
    elementProps.disabled = disabled;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <Component {...elementProps}>
        {children}
      </Component>
    </motion.div>
  );
}