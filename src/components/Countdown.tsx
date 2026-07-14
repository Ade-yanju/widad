"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cake, PartyPopper } from "lucide-react";
import { siteConfig } from "@/config";
import { useBirthdayStatus } from "@/lib/birthday";
import SectionHeading from "@/components/ui/SectionHeading";
import CountdownUnits from "@/components/ui/CountdownUnits";
import ConfettiBurst from "@/components/effects/ConfettiBurst";

export default function Countdown() {
  const { secondsLeft, celebrating, target } = useBirthdayStatus();
  const [manualFires, setManualFires] = useState(0);

  // `celebrating` never reverts once true, so this adds exactly one burst
  // when the celebration first appears (page load on the day, or the live
  // tick that crosses zero); the button adds more.
  const fireCount = manualFires + (celebrating ? 1 : 0);

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-deep-800 py-24 md:py-32"
    >
      {/* Faint radial glow behind the numbers */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,79,0.12),transparent_65%)]"
      />
      <ConfettiBurst fireCount={fireCount} />

      <div className="relative mx-auto max-w-5xl px-6">
        <AnimatePresence mode="wait">
          {celebrating ? (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <motion.span
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gold-400/15 text-gold-300"
              >
                <Cake className="h-10 w-10" aria-hidden />
              </motion.span>
              <p className="font-script text-[clamp(2rem,6vw,3.5rem)] text-gold-300">
                Happy Birthday,
              </p>
              <h2 className="mt-1 font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-tight text-cream">
                {siteConfig.celebrantShortName}!
              </h2>
              <p className="mx-auto mt-6 max-w-lg font-serif text-xl italic text-cream/75">
                Today is all yours. May it be every bit as beautiful as you are.
              </p>
              <button
                type="button"
                onClick={() => setManualFires((n) => n + 1)}
                className="mt-10 inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-gold-400/10 px-6 py-3 text-sm font-medium uppercase tracking-[0.2em] text-gold-200 transition-all hover:scale-105 hover:bg-gold-400/25 active:scale-95"
              >
                <PartyPopper className="h-4 w-4" aria-hidden />
                More confetti
              </button>
            </motion.div>
          ) : (
            <motion.div key="countdown" exit={{ opacity: 0, y: -20 }}>
              <SectionHeading
                eyebrow="The Big Day"
                title="Counting down the moments"
                subtitle={`Until ${siteConfig.celebrantShortName}'s birthday — ${target.toLocaleDateString(
                  "en-US",
                  { month: "long", day: "numeric" },
                )}`}
                onDark
              />
              <CountdownUnits secondsLeft={secondsLeft} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
