// src/components/WaveCanvas.tsx

"use client";
import { useRef, useEffect } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function WaveCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const timeRef = useRef(0);
  const animationRef = useRef<number>();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const progress = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  useMotionValueEvent(progress, "change", (latest) => {
    progressRef.current = Math.max(0, Math.min(1, latest));
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let isRunning = true;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);
    };

    const animate = (timestamp: number) => {
      if (!isRunning) return;

      timeRef.current = timestamp * 0.001;
      const time = timeRef.current;
      const p = progressRef.current;
      const rect = canvas.parentElement!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const lineCount = 25;
      const colors = [
        { r: 168, g: 85, b: 247 },  // primary purple
        { r: 6, g: 182, b: 212 },   // cyan
        { r: 236, g: 72, b: 153 },  // pink
        { r: 139, g: 92, b: 246 },  // violet
        { r: 34, g: 211, b: 238 },  // light cyan
      ];

      for (let i = 0; i < lineCount; i++) {
        const lineProgress = i / lineCount;
        const baseY = h * 0.15 + (h * 0.7 * lineProgress);

        // Wave parameters that increase with scroll progress
        const amplitude = p * 80 * (1 + Math.sin(lineProgress * Math.PI));
        const frequency = 0.005 + p * 0.015;
        const speed = time * (0.5 + p * 2);
        const phaseOffset = lineProgress * Math.PI * 2;

        // Color interpolation
        const colorIndex = lineProgress * (colors.length - 1);
        const ci = Math.floor(colorIndex);
        const cf = colorIndex - ci;
        const c1 = colors[Math.min(ci, colors.length - 1)];
        const c2 = colors[Math.min(ci + 1, colors.length - 1)];

        const r = Math.round(c1.r + (c2.r - c1.r) * cf);
        const g = Math.round(c1.g + (c2.g - c1.g) * cf);
        const b = Math.round(c1.b + (c2.b - c1.b) * cf);

        // Line opacity — fades in from center outward
        const distFromCenter = Math.abs(lineProgress - 0.5) * 2;
        const opacity = (0.1 + p * 0.4) * (1 - distFromCenter * 0.5);

        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
        ctx.lineWidth = 1 + p * 1.5;

        const points = 200;
        for (let j = 0; j <= points; j++) {
          const x = (j / points) * w;
          const normalizedX = j / points;

          // Multiple wave layers
          const wave1 =
            Math.sin(normalizedX * Math.PI * 2 * (2 + p * 4) + speed + phaseOffset) *
            amplitude;
          const wave2 =
            Math.sin(normalizedX * Math.PI * 2 * (3 + p * 6) - speed * 0.7 + phaseOffset * 1.5) *
            amplitude *
            0.5;
          const wave3 =
            Math.cos(normalizedX * Math.PI * 2 * (1 + p * 2) + speed * 0.3 + phaseOffset * 0.8) *
            amplitude *
            0.3;

          // Edge dampening — waves are smaller at edges
          const edgeDamp =
            Math.sin(normalizedX * Math.PI) *
            Math.sin(normalizedX * Math.PI);

          const y = baseY + (wave1 + wave2 + wave3) * edgeDamp;

          if (j === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();

        // Add glow effect for middle lines when scrolled
        if (p > 0.3 && distFromCenter < 0.3) {
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity * 0.3})`;
          ctx.lineWidth = 4 + p * 4;
          ctx.stroke();
        }
      }

      // Draw particles along the waves
      if (p > 0.2) {
        const particleCount = Math.floor(p * 60);
        for (let i = 0; i < particleCount; i++) {
          const px = Math.random() * w;
          const lineIdx = Math.floor(Math.random() * lineCount);
          const lineY = h * 0.15 + (h * 0.7 * (lineIdx / lineCount));
          const normalizedX = px / w;
          const amp = p * 80 * (1 + Math.sin((lineIdx / lineCount) * Math.PI));
          const phase = (lineIdx / lineCount) * Math.PI * 2;

          const py =
            lineY +
            Math.sin(normalizedX * Math.PI * 2 * (2 + p * 4) + time * (0.5 + p * 2) + phase) *
              amp *
              Math.sin(normalizedX * Math.PI) *
              Math.sin(normalizedX * Math.PI);

          const size = Math.random() * 2 + 0.5;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(168, 85, 247, ${Math.random() * 0.5 * p})`;
          ctx.fill();
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    resize();
    animationRef.current = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    return () => {
      isRunning = false;
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-[150vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-dark-900" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center z-10">
            <h3 className="text-3xl md:text-5xl font-bold font-display text-white/90 mb-3">
              Riding the <span className="gradient-text">Wave</span>
            </h3>
            <p className="text-white/30 text-sm">
              Scroll to intensify the waveform
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}