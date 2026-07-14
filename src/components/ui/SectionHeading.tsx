"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  /** Calligraphic kicker above the title, e.g. "The Gallery". */
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Use light text on dark section backgrounds. */
  onDark?: boolean;
};

/** Ornamental rule: line — diamond — line. */
function Ornament({ onDark }: { onDark: boolean }) {
  const line = onDark ? "via-gold-400/70" : "via-gold-400";
  return (
    <span aria-hidden className="mt-7 flex items-center justify-center gap-3">
      <span className={`h-px w-16 bg-gradient-to-r from-transparent ${line} to-gold-400/60 sm:w-24`} />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
      <span className={`h-px w-16 bg-gradient-to-l from-transparent ${line} to-gold-400/60 sm:w-24`} />
    </span>
  );
}

/** Shared animated section header: script eyebrow, serif title, ornament. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  onDark = false,
}: SectionHeadingProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mx-auto mb-12 max-w-2xl px-2 text-center md:mb-16"
    >
      <p
        className="mb-2 font-script text-[clamp(1.6rem,4vw,2.25rem)] leading-snug text-gold-500"
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-[clamp(1.75rem,5vw,3rem)] leading-tight ${
          onDark ? "text-cream" : "text-deep-800"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 font-serif text-[clamp(1.05rem,2.5vw,1.3rem)] italic ${
            onDark ? "text-cream/70" : "text-deep-500"
          }`}
        >
          {subtitle}
        </p>
      )}
      <Ornament onDark={onDark} />
    </motion.header>
  );
}
