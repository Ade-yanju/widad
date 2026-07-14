"use client";

import { AnimatePresence, motion } from "framer-motion";

/**
 * The animated days/hours/minutes/seconds grid, shared by the
 * full-screen lock and the countdown section. Pass the seconds
 * remaining (null before hydration renders stable placeholders).
 */
export default function CountdownUnits({
  secondsLeft,
}: {
  secondsLeft: number | null;
}) {
  const timeLeft =
    secondsLeft === null || secondsLeft <= 0
      ? null
      : {
          days: Math.floor(secondsLeft / 86_400),
          hours: Math.floor(secondsLeft / 3_600) % 24,
          minutes: Math.floor(secondsLeft / 60) % 60,
          seconds: secondsLeft % 60,
        };

  const units = [
    { label: "Days", value: timeLeft?.days },
    { label: "Hours", value: timeLeft?.hours },
    { label: "Minutes", value: timeLeft?.minutes },
    { label: "Seconds", value: timeLeft?.seconds },
  ];

  return (
    <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 md:gap-5">
      {units.map((unit, index) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
          className="rounded-2xl bg-gradient-to-b from-gold-400/40 via-gold-400/10 to-transparent p-px"
        >
          <div className="rounded-[calc(1rem-1px)] bg-deep-800/90 px-3 py-6 text-center backdrop-blur-sm sm:py-8">
            <div
              className="relative h-12 overflow-hidden sm:h-14 md:h-20"
              aria-live="off"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={unit.value ?? "placeholder"}
                  initial={{ y: "60%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute inset-0 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-none tabular-nums text-gold-300"
                >
                  {/* Em dashes before hydration keep server/client HTML identical */}
                  {unit.value === undefined
                    ? "—"
                    : String(unit.value).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-2 text-[0.6rem] font-medium uppercase tracking-[0.25em] text-cream/60 sm:text-xs">
              {unit.label}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
