"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const PARTICLE_COLORS = ["#e2c775", "#d4af4f", "#e8b4a8", "#f8eed3"];

/**
 * Seeded PRNG (mulberry32) — the particle layout looks random but is
 * identical on server and client, so prerendered HTML hydrates cleanly.
 */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Soft golden dust drifting upward across the hero. */
export default function FloatingParticles({ count = 18 }: { count?: number }) {
  const prefersReducedMotion = useReducedMotion();

  const particles = useMemo(() => {
    const rand = mulberry32(20260718); // her birthday, fittingly
    return Array.from({ length: count }, () => ({
      left: rand() * 100,
      size: 3 + rand() * 5,
      delay: rand() * 12,
      duration: 10 + rand() * 14,
      drift: (rand() - 0.5) * 80,
      color: PARTICLE_COLORS[Math.floor(rand() * PARTICLE_COLORS.length)],
    }));
  }, [count]);

  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: -12,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
          animate={{
            y: ["0vh", "-108vh"],
            x: [0, p.drift],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
