"use client";

import { Heart, Mail } from "lucide-react";
import { siteConfig, type SocialLink } from "@/config";

/**
 * Brand icons drawn inline — lucide-react v1 removed its brand icon set,
 * so Instagram / X / Facebook ship as small local SVGs instead.
 */
function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  const common = "h-5 w-5";
  switch (icon) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={common} aria-hidden>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={common} aria-hidden>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "mail":
      return <Mail className={common} aria-hidden />;
  }
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep-900 py-16 text-center md:py-20">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,79,0.08),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-2xl px-6">
        {/* Monogram medallion */}
        <span
          aria-hidden
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/40 bg-deep-800/80 font-display text-2xl text-gold-300 shadow-lg shadow-gold-400/10"
        >
          {siteConfig.celebrantShortName.charAt(0)}
        </span>

        <p className="font-script text-3xl text-gold-300 md:text-4xl">
          {siteConfig.brandName}
        </p>

        <p className="mx-auto mt-4 flex items-center justify-center gap-1.5 font-serif text-[clamp(1rem,2.5vw,1.15rem)] italic text-cream/70">
          {siteConfig.signOff}
          <Heart aria-hidden className="h-3.5 w-3.5 shrink-0 fill-blush-400 text-blush-400" />
        </p>

        <nav aria-label="Social links" className="mt-8 flex justify-center gap-4">
          {siteConfig.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.label}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all hover:-translate-y-1 hover:border-gold-400/60 hover:text-gold-300"
            >
              <SocialIcon icon={link.icon} />
            </a>
          ))}
        </nav>

        <span
          aria-hidden
          className="mx-auto mt-10 block h-px w-32 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
        />
        <p className="mt-6 text-xs tracking-wide text-cream/40">
          © {new Date(siteConfig.birthdayDate).getFullYear()} {siteConfig.brandName} · Celebrating{" "}
          {siteConfig.celebrantName}
        </p>
      </div>
    </footer>
  );
}
