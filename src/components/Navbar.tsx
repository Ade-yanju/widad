"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config";

const LINKS = [
  { label: "Countdown", href: "#countdown" },
  { label: "Her Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Poem", href: "#poem" },
  { label: "Video", href: "#video" },
  { label: "Notes", href: "#notes" },
];

/**
 * Slim nav that slides in once the visitor scrolls past the hero.
 * On mobile the links live in a full-screen overlay menu.
 */
export default function Navbar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight * 0.6);
  });

  // Lock page scroll while the overlay menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const shown = visible || menuOpen;

  return (
    <>
      <motion.nav
        aria-label="Section navigation"
        initial={false}
        animate={{ y: shown ? 0 : -80, opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-[45] border-b border-gold-200/60 bg-cream/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-6">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="font-display text-lg text-deep-800 transition-colors hover:text-gold-600"
          >
            {siteConfig.brandName}
            <span aria-hidden className="ml-2 text-gold-500">
              🎂
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-deep-500 transition-colors hover:text-gold-600"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full text-deep-700 transition-colors hover:text-gold-600 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[44] flex flex-col items-center justify-center gap-2 bg-cream/97 pt-14 backdrop-blur-lg md:hidden"
          >
            <p aria-hidden className="mb-4 font-script text-3xl text-gold-500">
              {siteConfig.celebrantShortName}&rsquo;s day
            </p>
            {LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * index, duration: 0.35 }}
                className="px-8 py-2.5 font-display text-2xl text-deep-800 transition-colors hover:text-gold-600"
              >
                {link.label}
              </motion.a>
            ))}
            <span
              aria-hidden
              className="mt-6 block h-px w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
