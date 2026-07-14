"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

type SmartImageProps = {
  src: string;
  alt: string;
  /** next/image `sizes` hint for responsive loading. */
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Short label shown on the placeholder when the file is missing. */
  placeholderLabel?: string;
};

/**
 * next/image (fill) that degrades to a tasteful placeholder when the
 * file hasn't been dropped into /public yet, instead of a broken image.
 * The parent element must be `position: relative` with a fixed aspect.
 */
export default function SmartImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
  placeholderLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={alt}
        role="img"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blush-100 via-cream-dark to-gold-100"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/60 text-gold-600 shadow-sm">
          <ImageIcon className="h-6 w-6" aria-hidden />
        </span>
        {placeholderLabel && (
          <span className="max-w-[85%] text-center font-serif text-sm italic text-deep-500">
            {placeholderLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
