"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config";
import { useBirthdayStatus } from "@/lib/birthday";
import FloatingParticles from "@/components/effects/FloatingParticles";
import CountdownUnits from "@/components/ui/CountdownUnits";

const BIRTHDAY_LABEL = new Date(siteConfig.birthdayDate).toLocaleDateString(
  "en-US",
  { weekday: "long", month: "long", day: "numeric" },
);

/**
 * Full-screen countdown gate. Until the birthday moment arrives, this is
 * all anyone sees — the site underneath stays covered and unscrollable.
 * It's prerendered (placeholders until hydration), so pre-birthday
 * visitors never glimpse the content; once the clock strikes zero it
 * fades away for good.
 */
export default function LockScreen() {
  const { secondsLeft, celebrating } = useBirthdayStatus();
  const locked = !celebrating;

  // No scrolling the covered page while the lock is up.
  useEffect(() => {
    if (!locked) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [locked]);

  return (
    <AnimatePresence initial={false}>
      {locked && (
        <motion.div
          key="lock"
          role="dialog"
          aria-modal="true"
          aria-label="Countdown to the celebration"
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 1, ease: "easeInOut" } }}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-deep-900"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,79,0.16),transparent_60%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-tr from-gold-700/15 via-transparent to-blush-500/10"
          />

          {/* Thin inset frame to match the hero's invitation feel */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-3 rounded-2xl border border-cream/10 sm:inset-5"
          />

          <FloatingParticles count={24} />

          <div className="relative z-10 mx-auto w-full max-w-3xl px-5 py-10 text-center sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            >
              <p className="font-script text-[clamp(1.9rem,5.5vw,3rem)] leading-snug text-gold-300">
                Something golden is coming
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,6.5vw,4rem)] leading-tight text-cream">
                {siteConfig.celebrantName}
              </h1>

              <span aria-hidden className="mt-6 mb-8 flex items-center justify-center gap-3">
                <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-400/70 sm:w-24" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
                <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-400/70 sm:w-24" />
              </span>

              <p className="mb-6 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-cream/60 sm:text-xs">
                The celebration unlocks in
              </p>
            </motion.div>

            <CountdownUnits secondsLeft={secondsLeft} />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-9"
            >
              <span className="rounded-full border border-gold-400/40 bg-deep-900/40 px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-200 backdrop-blur-sm sm:text-xs">
                {BIRTHDAY_LABEL}
              </span>
              <p className="mt-6 font-serif text-base italic text-cream/60 sm:text-lg">
                Come back when the clock strikes zero 💛
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
