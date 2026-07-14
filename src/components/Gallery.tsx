"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { siteConfig } from "@/config";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";

const ASPECT_CLASS: Record<string, string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[9/16]",
};

export default function Gallery() {
  // Index into siteConfig.images, or null when the lightbox is closed.
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const images = siteConfig.images;

  const step = useCallback(
    (direction: 1 | -1) => {
      setLightboxIndex((current) =>
        current === null
          ? null
          : (current + direction + images.length) % images.length,
      );
    },
    [images.length],
  );

  // Keyboard navigation + scroll lock while the lightbox is open.
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, step]);

  return (
    <section id="gallery" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="The Gallery"
          title="Moments worth framing"
          subtitle="A few of our favorite memories"
        />

        {/* CSS-columns masonry — items keep their natural aspect ratios */}
        <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
          {images.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              onClick={() => setLightboxIndex(index)}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.12 }}
              aria-label={`Open photo: ${image.alt}`}
              className={`group relative mb-3 block w-full overflow-hidden rounded-xl shadow-md ring-1 ring-deep-800/5 transition-all hover:shadow-xl hover:ring-gold-300/60 sm:mb-5 sm:rounded-2xl ${ASPECT_CLASS[image.aspect]}`}
            >
              <SmartImage
                src={image.src}
                alt={image.alt}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="transition-transform duration-700 ease-out group-hover:scale-110"
                placeholderLabel={`Add ${image.src.split("/").pop()} to public/images/`}
              />
              {/* Hover veil */}
              <span className="absolute inset-0 bg-gradient-to-t from-deep-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 right-3 translate-y-2 truncate text-left font-serif text-sm italic text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-4 sm:left-4">
                {image.alt}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-deep-900/95 p-4 backdrop-blur-sm md:p-10"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-2.5 text-cream transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-3 z-10 rounded-full bg-white/10 p-2.5 text-cream transition-colors hover:bg-white/25 md:left-8 md:p-3"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>

            <motion.figure
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative h-[78vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="!object-contain"
                placeholderLabel={`Add ${images[lightboxIndex].src.split("/").pop()} to public/images/`}
              />
              <figcaption className="absolute -bottom-9 left-0 right-0 text-center font-serif text-sm italic text-cream/70">
                {images[lightboxIndex].alt} · {lightboxIndex + 1} / {images.length}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-3 z-10 rounded-full bg-white/10 p-2.5 text-cream transition-colors hover:bg-white/25 md:right-8 md:p-3"
            >
              <ChevronRight className="h-6 w-6" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
