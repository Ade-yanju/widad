"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Poem() {
  const [openingLine, ...rest] = siteConfig.poem;

  return (
    <section id="poem" className="relative overflow-hidden bg-blush-50 py-24 md:py-32">
      {/* Soft corner glows */}
      <div
        aria-hidden
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold-100/60 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blush-100/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="A Few Words"
          title="For her, in verse"
          subtitle={`Written for ${siteConfig.celebrantShortName}`}
        />

        {/* Framed panel, like a page from a keepsake book */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-3xl border border-gold-200/80 bg-white/60 px-6 py-12 text-center shadow-sm backdrop-blur-sm sm:px-12 md:px-16 md:py-16"
        >
          {/* Corner accents */}
          <span aria-hidden className="absolute left-4 top-4 h-6 w-6 rounded-tl-xl border-l-2 border-t-2 border-gold-300/70" />
          <span aria-hidden className="absolute right-4 top-4 h-6 w-6 rounded-tr-xl border-r-2 border-t-2 border-gold-300/70" />
          <span aria-hidden className="absolute bottom-4 left-4 h-6 w-6 rounded-bl-xl border-b-2 border-l-2 border-gold-300/70" />
          <span aria-hidden className="absolute bottom-4 right-4 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-gold-300/70" />

          {/* Calligraphic opening line */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 font-script text-[clamp(1.75rem,5vw,2.5rem)] leading-snug text-gold-600"
          >
            {openingLine}
          </motion.p>

          {rest.map((line, index) =>
            line === "" ? (
              // Stanza break
              <div key={index} className="h-7 sm:h-8" aria-hidden />
            ) : (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="font-serif text-[clamp(1.15rem,3vw,1.5rem)] leading-relaxed text-deep-700 md:leading-loose"
              >
                {line}
              </motion.p>
            ),
          )}

          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            aria-hidden
            className="mt-10 inline-block font-serif text-3xl text-gold-500"
          >
            ❦
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
