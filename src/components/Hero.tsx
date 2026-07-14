"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config";
import SmartImage from "@/components/ui/SmartImage";
import FloatingParticles from "@/components/effects/FloatingParticles";

/** Staggered entrance for the headline block. */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.22, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const BIRTHDAY_LABEL = new Date(siteConfig.birthdayDate).toLocaleDateString(
  "en-US",
  { month: "long", day: "numeric" },
);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle parallax: background drifts slower than the scroll.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-deep-900"
    >
      {/* Parallax background photo (drop yours at public/images/hero.jpg) */}
      <motion.div className="absolute inset-[-12%]" style={{ y: bgY }}>
        <SmartImage
          src={siteConfig.heroImage}
          alt={`Portrait of ${siteConfig.celebrantName}`}
          sizes="100vw"
          priority
        />
      </motion.div>

      {/* Warm gradient overlays for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-900/70 via-deep-900/45 to-deep-900/90" />
      <div className="absolute inset-0 bg-gradient-to-tr from-gold-700/20 via-transparent to-blush-500/15" />

      {/* Thin inset frame for a premium, invitation-like feel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-3 rounded-2xl border border-cream/15 sm:inset-5"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-4 rounded-xl border border-gold-400/10 sm:inset-6"
      />

      <FloatingParticles count={22} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.p
          variants={item}
          className="font-script text-[clamp(2rem,6vw,3.25rem)] leading-snug text-gold-300"
        >
          Celebrating
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-2 font-display text-[clamp(2.6rem,9vw,6.5rem)] leading-[1.05] text-cream drop-shadow-lg"
        >
          {siteConfig.celebrantName}
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-7 max-w-xl font-serif text-[clamp(1.15rem,3vw,1.5rem)] italic text-cream/85"
        >
          A day as golden as the founder of{" "}
          <span className="whitespace-nowrap text-gold-300">
            {siteConfig.brandName}
          </span>
          .
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex items-center justify-center gap-4"
        >
          <span
            aria-hidden
            className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400/70 sm:w-20"
          />
          <span className="rounded-full border border-gold-400/40 bg-deep-900/40 px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-200 backdrop-blur-sm sm:text-xs">
            {BIRTHDAY_LABEL}
          </span>
          <span
            aria-hidden
            className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400/70 sm:w-20"
          />
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#countdown"
        aria-label="Scroll down to the countdown"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 p-2 text-cream/80 transition-colors hover:text-gold-300"
      >
        <motion.span
          className="flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-5 w-5" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
