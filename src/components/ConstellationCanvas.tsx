// src/components/ConstellationCanvas.tsx

"use client";
import { useRef, useEffect, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface Star {
  x: number;
  y: number;
  baseSize: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  revealAt: number; // scroll progress at which this star appears
  connections: number[]; // indices of connected stars
  color: string;
}

export default function ConstellationCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const progressRef = useRef(0);
  const animationRef = useRef<number>();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const progress = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  useMotionValueEvent(progress, "change", (latest) => {
    progressRef.current = Math.max(0, Math.min(1, latest));
  });

  const initStars = useCallback((w: number, h: number) => {
    const colors = ["#a855f7", "#c084fc", "#06b6d4", "#22d3ee", "#ec4899", "#ffffff"];
    const count = 80;
    const stars: Star[] = [];

    // Create stars with staggered reveal times
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w * 0.8 + w * 0.1,
        y: Math.random() * h * 0.8 + h * 0.1,
        baseSize: Math.random() * 2.5 + 0.8,
        twinkleSpeed: Math.random() * 2 + 1,
        twinkleOffset: Math.random() * Math.PI * 2,
        revealAt: Math.random() * 0.7, // reveal between 0-70% scroll
        connections: [],
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Build constellation connections (connect nearby stars)
    for (let i = 0; i < stars.length; i++) {
      const connectionCount = Math.floor(Math.random() * 3) + 1;
      const distances: { index: number; dist: number }[] = [];

      for (let j = 0; j < stars.length; j++) {
        if (i === j) continue;
        const dx = stars[i].x - stars[j].x;
        const dy = stars[i].y - stars[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          distances.push({ index: j, dist });
        }
      }

      distances.sort((a, b) => a.dist - b.dist);
      stars[i].connections = distances
        .slice(0, connectionCount)
        .map((d) => d.index);
    }

    starsRef.current = stars;
  }, []);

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
      initStars(rect.width, rect.height);
    };

    const animate = (timestamp: number) => {
      if (!isRunning) return;

      const time = timestamp * 0.001;
      const p = progressRef.current;
      const rect = canvas.parentElement!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const stars = starsRef.current;

      ctx.clearRect(0, 0, w, h);

      // Draw connections first (behind stars)
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (p < star.revealAt + 0.1) continue;

        const starVisibility = Math.min(1, (p - star.revealAt) / 0.15);

        for (const connIdx of star.connections) {
          const other = stars[connIdx];
          if (p < other.revealAt + 0.1) continue;

          const otherVisibility = Math.min(1, (p - other.revealAt) / 0.15);
          const connectionAlpha =
            Math.min(starVisibility, otherVisibility) * 0.3;

          // Connection reveal — draws line progressively
          const connectionProgress = Math.min(
            1,
            (p - Math.max(star.revealAt, other.revealAt) - 0.1) / 0.15
          );

          if (connectionProgress <= 0) continue;

          const dx = other.x - star.x;
          const dy = other.y - star.y;
          const endX = star.x + dx * connectionProgress;
          const endY = star.y + dy * connectionProgress;

          // Animated dash
          const dashOffset = time * 20;

          ctx.beginPath();
          ctx.setLineDash([4, 6]);
          ctx.lineDashOffset = -dashOffset;
          ctx.moveTo(star.x, star.y);
          ctx.lineTo(endX, endY);

          const gradient = ctx.createLinearGradient(
            star.x,
            star.y,
            endX,
            endY
          );
          gradient.addColorStop(0, star.color);
          gradient.addColorStop(1, other.color);

          ctx.strokeStyle = gradient;
          ctx.globalAlpha = connectionAlpha * connectionProgress;
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Draw stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Star visibility based on scroll progress
        const visibility = Math.min(1, Math.max(0, (p - star.revealAt) / 0.1));
        if (visibility <= 0) continue;

        // Twinkle effect
        const twinkle =
          0.5 +
          0.5 *
            Math.sin(
              time * star.twinkleSpeed + star.twinkleOffset
            );

        const size = star.baseSize * visibility * (0.8 + twinkle * 0.4);
        const alpha = visibility * (0.6 + twinkle * 0.4);

        // Outer glow
        const glowSize = size * 4;
        const glowGradient = ctx.createRadialGradient(
          star.x,
          star.y,
          0,
          star.x,
          star.y,
          glowSize
        );
        glowGradient.addColorStop(0, star.color);
        glowGradient.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(star.x, star.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = glowGradient;
        ctx.globalAlpha = alpha * 0.15;
        ctx.fill();

        // Core star
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = alpha;
        ctx.fill();

        // Bright center
        ctx.beginPath();
        ctx.arc(star.x, star.y, size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = alpha * 0.8;
        ctx.fill();

        // Cross sparkle for larger stars
        if (star.baseSize > 1.8 && visibility > 0.5) {
          const sparkleSize = size * 3 * twinkle;
          ctx.globalAlpha = alpha * 0.3 * twinkle;
          ctx.strokeStyle = star.color;
          ctx.lineWidth = 0.5;

          // Horizontal line
          ctx.beginPath();
          ctx.moveTo(star.x - sparkleSize, star.y);
          ctx.lineTo(star.x + sparkleSize, star.y);
          ctx.stroke();

          // Vertical line
          ctx.beginPath();
          ctx.moveTo(star.x, star.y - sparkleSize);
          ctx.lineTo(star.x, star.y + sparkleSize);
          ctx.stroke();
        }
      }

      // Progress label
      const visibleCount = stars.filter(
        (s) => p > s.revealAt
      ).length;
      const connectionCount = stars.reduce((acc, s) => {
        if (p < s.revealAt + 0.1) return acc;
        return (
          acc +
          s.connections.filter(
            (ci) => p > stars[ci].revealAt + 0.1
          ).length
        );
      }, 0);

      ctx.globalAlpha = 0.3;
      ctx.fillStyle = "#ffffff";
      ctx.font = "12px monospace";
      ctx.textAlign = "left";
      ctx.fillText(
        `Stars: ${visibleCount}/${stars.length} | Connections: ${connectionCount}`,
        20,
        h - 20
      );

      ctx.globalAlpha = 1;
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
  }, [initStars]);

  return (
    <div ref={containerRef} className="relative min-h-[180vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Dark sky background with subtle gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, #0f0a1e 0%, #0a0a0f 70%)",
          }}
        />

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center z-10 px-4">
            <p className="text-primary-400/60 font-mono text-xs mb-3 tracking-widest uppercase">
              Scroll to reveal
            </p>
            <h3 className="text-3xl md:text-5xl font-bold font-display mb-3">
              <span className="text-white/90">Building </span>
              <span className="gradient-text">Constellations</span>
            </h3>
            <p className="text-white/25 text-sm max-w-md mx-auto">
              Stars appear and connect as you scroll — forming patterns from chaos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}