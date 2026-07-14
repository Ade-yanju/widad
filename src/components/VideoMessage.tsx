"use client";

import { motion } from "framer-motion";
import { Clapperboard, Heart, Pause, Play } from "lucide-react";
import { siteConfig } from "@/config";
import { useBirthdayStatus } from "@/lib/birthday";
import { useVideoPlayer } from "@/components/experience/BirthdayExperience";
import SectionHeading from "@/components/ui/SectionHeading";

/** Animated bars shown while the message plays. */
function Equalizer({ playing }: { playing: boolean }) {
  return (
    <div aria-hidden className="flex h-5 items-end gap-0.5">
      {[0.9, 0.5, 1, 0.65, 0.8].map((peak, i) => (
        <motion.span
          key={i}
          className="w-0.5 rounded-full bg-gold-400"
          animate={playing ? { height: [3, peak * 20, 3] } : { height: 3 }}
          transition={
            playing
              ? { duration: 0.7 + (i % 3) * 0.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

export default function VideoMessage() {
  const player = useVideoPlayer();
  const { isBirthdayToday } = useBirthdayStatus();
  const message = siteConfig.videoMessage;

  return (
    <section id="video" className="relative overflow-hidden bg-deep-800 py-24 md:py-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,141,126,0.1),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-2xl px-6">
        <SectionHeading
          eyebrow="Press Play"
          title="A special video message for you 🎬"
          subtitle={
            isBirthdayToday
              ? "It plays on its own today — just watch"
              : "Made with love — press play"
          }
          onDark
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`rounded-3xl bg-gradient-to-br p-px shadow-2xl transition-shadow ${
            player.isOpen
              ? "from-gold-400/80 via-gold-400/30 to-blush-400/50 shadow-gold-400/15"
              : "from-gold-400/40 via-gold-400/10 to-blush-400/25 hover:shadow-gold-400/10"
          }`}
        >
          <div className="group relative overflow-hidden rounded-[calc(1.5rem-1px)]">
          <button
            type="button"
            disabled={player.missing}
            onClick={() =>
              player.isOpen ? player.togglePlay() : player.play("theater")
            }
            aria-label={
              player.missing
                ? "Video message not added yet"
                : player.isOpen && player.isPlaying
                  ? "Pause the video message"
                  : "Play the video message"
            }
            className={`block aspect-video w-full bg-gradient-to-br from-gold-600/40 via-deep-700 to-deep-800 ${
              player.missing ? "cursor-default" : "cursor-pointer"
            }`}
          >
            {/* Big serif initial as the card's visual anchor */}
            <span
              aria-hidden
              className="absolute left-6 top-4 font-display text-8xl text-cream/10"
            >
              {siteConfig.celebrantShortName.charAt(0)}
            </span>

            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              {player.missing ? (
                <>
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-deep-900/60 text-cream/40">
                    <Clapperboard className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="max-w-xs px-4 text-center text-sm text-cream/50">
                    On its way — drop{" "}
                    <code className="rounded bg-deep-900/60 px-1.5 py-0.5 text-gold-300">
                      {message.file.split("/").pop()}
                    </code>{" "}
                    into public/videos/ and refresh
                  </span>
                </>
              ) : (
                <span
                  className={`flex h-20 w-20 items-center justify-center rounded-full text-deep-900 shadow-xl shadow-gold-400/25 transition-transform group-hover:scale-110 ${
                    player.isOpen ? "bg-gold-300" : "bg-gold-400"
                  }`}
                >
                  {player.isOpen && player.isPlaying ? (
                    <Pause className="h-8 w-8" aria-hidden />
                  ) : (
                    <Play className="ml-1 h-8 w-8" aria-hidden />
                  )}
                </span>
              )}
            </span>
          </button>

          <div className="flex items-center gap-3 bg-deep-700/70 px-6 py-4 backdrop-blur-sm">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 truncate font-display text-lg text-cream">
                {message.label}
                <Heart
                  aria-hidden
                  className="h-3.5 w-3.5 shrink-0 fill-blush-400 text-blush-400"
                />
              </p>
              <p className="truncate font-serif text-sm italic text-cream/55">
                {message.from}
              </p>
            </div>
            {player.isOpen && <Equalizer playing={player.isPlaying} />}
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
