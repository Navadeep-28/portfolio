// src/components/ScrollCanvas.tsx

"use client";
import { useRef, useEffect, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  z: number;
  originX: number;
  originY: number;
  originZ: number;
  color: string;
  size: number;
}

export default function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const progressRef = useRef(0);
  const animationRef = useRef<number>();

  // Track scroll progress through THIS section only
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Map scroll to 0-1 progress
  const progress = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  useMotionValueEvent(progress, "change", (latest) => {
    progressRef.current = Math.max(0, Math.min(1, latest));
  });

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const getTargetPosition = useCallback(
    (
      index: number,
      total: number,
      progress: number,
      centerX: number,
      centerY: number
    ) => {
      const cols = Math.ceil(Math.sqrt(total));
      const row = Math.floor(index / cols);
      const col = index % cols;
      const spacing = 12;

      // Phase 1 (0-0.25): Flat grid
      const gridX = (col - cols / 2) * spacing;
      const gridY = (row - cols / 2) * spacing;
      const gridZ = 0;

      // Phase 2 (0.25-0.5): Sphere
      const phi = Math.acos(-1 + (2 * index) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;
      const radius = 150;
      const sphereX = radius * Math.cos(theta) * Math.sin(phi);
      const sphereY = radius * Math.sin(theta) * Math.sin(phi);
      const sphereZ = radius * Math.cos(phi);

      // Phase 3 (0.5-0.75): Tornado/Helix
      const helixAngle = (index / total) * Math.PI * 8;
      const helixRadius = 50 + (index / total) * 120;
      const helixHeight = (index / total) * 400 - 200;
      const tornadoX = helixRadius * Math.cos(helixAngle);
      const tornadoY = helixHeight;
      const tornadoZ = helixRadius * Math.sin(helixAngle);

      // Phase 4 (0.75-1.0): DNA Double Helix
      const strand = index % 2;
      const dnaAngle = (index / total) * Math.PI * 6;
      const dnaRadius = 80;
      const dnaX =
        dnaRadius * Math.cos(dnaAngle + strand * Math.PI);
      const dnaY = (index / total) * 400 - 200;
      const dnaZ =
        dnaRadius * Math.sin(dnaAngle + strand * Math.PI);

      let targetX: number, targetY: number, targetZ: number;

      if (progress < 0.25) {
        const t = progress / 0.25;
        targetX = lerp(gridX, sphereX, t);
        targetY = lerp(gridY, sphereY, t);
        targetZ = lerp(gridZ, sphereZ, t);
      } else if (progress < 0.5) {
        const t = (progress - 0.25) / 0.25;
        targetX = lerp(sphereX, tornadoX, t);
        targetY = lerp(sphereY, tornadoY, t);
        targetZ = lerp(sphereZ, tornadoZ, t);
      } else if (progress < 0.75) {
        const t = (progress - 0.5) / 0.25;
        targetX = lerp(tornadoX, dnaX, t);
        targetY = lerp(tornadoY, dnaY, t);
        targetZ = lerp(tornadoZ, dnaZ, t);
      } else {
        const t = (progress - 0.75) / 0.25;
        // DNA back to scattered
        targetX = lerp(dnaX, gridX * 2, t);
        targetY = lerp(dnaY, gridY * 2, t);
        targetZ = lerp(dnaZ, (Math.random() - 0.5) * 300, t);
      }

      return {
        x: centerX + targetX,
        y: centerY + targetY,
        z: targetZ,
      };
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let isRunning = true;

    const colors = [
      "#a855f7",
      "#c084fc",
      "#06b6d4",
      "#22d3ee",
      "#ec4899",
      "#f472b6",
      "#8b5cf6",
    ];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.scale(dpr, dpr);

      // Create particles
      const total = 400;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      particlesRef.current = Array.from({ length: total }, (_, i) => ({
        x: centerX + (Math.random() - 0.5) * 300,
        y: centerY + (Math.random() - 0.5) * 300,
        z: 0,
        originX: centerX,
        originY: centerY,
        originZ: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 2.5 + 1,
      }));
    };

    const animate = () => {
      if (!isRunning) return;

      const rect = canvas.parentElement!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const centerX = w / 2;
      const centerY = h / 2;
      const currentProgress = progressRef.current;

      ctx.clearRect(0, 0, w, h);

      const particles = particlesRef.current;
      const total = particles.length;

      // Rotation based on scroll
      const rotationAngle = currentProgress * Math.PI * 2;

      for (let i = 0; i < total; i++) {
        const p = particles[i];
        const target = getTargetPosition(i, total, currentProgress, centerX, centerY);

        // Smooth interpolation toward target
        p.x += (target.x - p.x) * 0.08;
        p.y += (target.y - p.y) * 0.08;
        p.z += (target.z - p.z) * 0.08;

        // Apply 3D rotation around Y axis
        const cosR = Math.cos(rotationAngle);
        const sinR = Math.sin(rotationAngle);
        const rotatedX = (p.x - centerX) * cosR - p.z * sinR;
        const rotatedZ = (p.x - centerX) * sinR + p.z * cosR;

        // Perspective projection
        const perspective = 600;
        const scale = perspective / (perspective + rotatedZ);
        const screenX = centerX + rotatedX * scale;
        const screenY = p.y * scale + centerY * (1 - scale);

        // Depth-based opacity and size
        const depthAlpha = Math.max(0.1, Math.min(1, scale));
        const depthSize = p.size * scale;

        // Draw particle
        ctx.beginPath();
        ctx.arc(screenX, screenY, Math.max(0.5, depthSize), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = depthAlpha * 0.8;
        ctx.fill();

        // Draw connections to nearby particles
        for (let j = i + 1; j < Math.min(i + 15, total); j++) {
          const p2 = particles[j];

          const rotatedX2 = (p2.x - centerX) * cosR - p2.z * sinR;
          const rotatedZ2 = (p2.x - centerX) * sinR + p2.z * cosR;
          const scale2 = perspective / (perspective + rotatedZ2);
          const screenX2 = centerX + rotatedX2 * scale2;
          const screenY2 = p2.y * scale2 + centerY * (1 - scale2);

          const dx = screenX - screenX2;
          const dy = screenY - screenY2;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 50) {
            ctx.beginPath();
            ctx.moveTo(screenX, screenY);
            ctx.lineTo(screenX2, screenY2);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 50) * 0.15 * depthAlpha;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    return () => {
      isRunning = false;
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [getTargetPosition]);

  // Phase labels
  const phases = [
    { label: "Grid", range: "0%" },
    { label: "Sphere", range: "25%" },
    { label: "Helix", range: "50%" },
    { label: "DNA", range: "75%" },
  ];

  return (
    <div
      ref={containerRef}
      className="relative min-h-[200vh]"
    >
      {/* Sticky canvas container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-dark-900" />

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Overlay content */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center z-10">
            <p className="text-primary-400 font-mono text-sm mb-4 animate-pulse">
              ↕ Scroll to morph
            </p>
            <h2 className="text-4xl md:text-6xl font-bold font-display gradient-text mb-2">
              Creative Canvas
            </h2>
            <p className="text-white/30 text-sm max-w-md mx-auto">
              400 particles morphing through 4 geometric phases driven by your scroll
            </p>
          </div>
        </div>

        {/* Phase indicator */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10">
          {phases.map((phase, i) => {
            const phaseProgress = i * 0.25;
            return (
              <div
                key={phase.label}
                className="flex items-center gap-3 group"
              >
                <span className="text-[10px] text-white/30 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                  {phase.label}
                </span>
                <div className="w-2 h-2 rounded-full border border-white/20 bg-transparent transition-all duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}