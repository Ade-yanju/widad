"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Timeline() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream-dark py-24 md:py-32">
      <div
        aria-hidden
        className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-gold-100/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Her Story"
          title={`The woman behind ${siteConfig.brandName}`}
          subtitle="Founder, dreamer, doer — a journey worth celebrating"
        />

        <div className="relative">
          {/* Spine: left-aligned on mobile, centered on md+ */}
          <span
            aria-hidden
            className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-transparent via-gold-300 to-transparent md:left-1/2"
          />

          {siteConfig.milestones.map((milestone, index) => {
            const onLeft = index % 2 === 0;
            return (
              <motion.article
                key={milestone.label}
                initial={{ opacity: 0, x: onLeft ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative mb-10 pl-12 last:mb-0 md:w-1/2 md:pl-0 ${
                  onLeft
                    ? "md:mr-auto md:pr-12 md:text-right"
                    : "md:ml-auto md:pl-12"
                }`}
              >
                {/* Node on the spine */}
                <span
                  aria-hidden
                  className={`absolute top-1 flex h-8 w-8 items-center justify-center rounded-full border border-gold-300 bg-cream text-gold-500 shadow-sm ${
                    onLeft
                      ? "left-0 md:left-auto md:-right-4"
                      : "left-0 md:-left-4"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                </span>

                <span className="inline-block rounded-full border border-gold-300/80 bg-gold-50 px-3.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold-600">
                  {milestone.label}
                </span>
                <h3 className="mt-3 font-display text-[clamp(1.2rem,3vw,1.6rem)] leading-snug text-deep-800">
                  {milestone.title}
                </h3>
                <p className="mt-3 leading-relaxed text-deep-500">
                  {milestone.text}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
