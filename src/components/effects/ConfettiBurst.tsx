"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** Palette pulled from the site theme. */
const CONFETTI_COLORS = [
  "#d4af4f", // gold-400
  "#e2c775", // gold-300
  "#e8b4a8", // blush-300
  "#d98d7e", // blush-400
  "#faf6ef", // cream
  "#6b4452", // deep-500
];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  spin: number;
  /** 0 = rectangle, 1 = circle */
  shape: number;
  life: number;
};

type ConfettiBurstProps = {
  /** Fires a burst on every increment (0 = idle). */
  fireCount: number;
};

/**
 * Dependency-free canvas confetti. Render once (fixed, pointer-events-none)
 * and bump `fireCount` to launch a burst. No-ops for reduced-motion users.
 */
export default function ConfettiBurst({ fireCount }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (fireCount === 0 || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Two angled cannons near the bottom corners plus a center fountain.
    const origins = [
      { x: w * 0.15, y: h * 0.85, angle: -Math.PI / 3 },
      { x: w * 0.85, y: h * 0.85, angle: (-2 * Math.PI) / 3 },
      { x: w * 0.5, y: h * 0.75, angle: -Math.PI / 2 },
    ];

    for (const origin of origins) {
      for (let i = 0; i < 60; i++) {
        const angle = origin.angle + (Math.random() - 0.5) * 0.9;
        const speed = 9 + Math.random() * 9;
        particlesRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 5 + Math.random() * 6,
          color:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.3,
          shape: Math.random() > 0.5 ? 1 : 0,
          life: 1,
        });
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const alive: Particle[] = [];

      for (const p of particlesRef.current) {
        p.vy += 0.25; // gravity
        p.vx *= 0.985; // drag
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        p.life -= 0.008;

        if (p.life <= 0 || p.y > h + 40) continue;
        alive.push(p);

        ctx.save();
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }

      particlesRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafRef.current);
  }, [fireCount, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
