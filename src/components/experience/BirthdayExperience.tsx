"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gift,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { siteConfig } from "@/config";
import { useBirthdayStatus } from "@/lib/birthday";
import ConfettiBurst from "@/components/effects/ConfettiBurst";
import FloatingParticles from "@/components/effects/FloatingParticles";
import LockScreen from "@/components/experience/LockScreen";

/* ────────────────────────────────────────────────────────────────
 * Video player context — one shared <video> element, so playback
 * carries over seamlessly when the player switches between its
 * floating mini mode and the full theater mode (never remounts).
 * ──────────────────────────────────────────────────────────────── */

type PlayerMode = "mini" | "theater";

type VideoPlayerContextValue = {
  /** Player is visible (the video has been started at least once). */
  isOpen: boolean;
  isPlaying: boolean;
  progress: number;
  duration: number;
  /** The video file 404'd — section shows "on its way". */
  missing: boolean;
  volume: number;
  muted: boolean;
  mode: PlayerMode;
  play: (mode?: PlayerMode) => void;
  togglePlay: () => void;
  stop: () => void;
  seek: (time: number) => void;
  changeVolume: (value: number) => void;
  toggleMute: () => void;
  setMode: (mode: PlayerMode) => void;
};

const VideoPlayerContext = createContext<VideoPlayerContextValue | null>(null);

export function useVideoPlayer(): VideoPlayerContextValue {
  const ctx = useContext(VideoPlayerContext);
  if (!ctx) {
    throw new Error("useVideoPlayer must be used inside <BirthdayExperience>");
  }
  return ctx;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

const message = siteConfig.videoMessage;

export default function BirthdayExperience({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isBirthdayToday } = useBirthdayStatus();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [missing, setMissing] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [muted, setMuted] = useState(false);
  const [mode, setMode] = useState<PlayerMode>("mini");

  // The gate is the user gesture that browsers require before media
  // can play with sound. It appears only on the birthday date itself.
  const [entered, setEntered] = useState(false);
  const [gateConfetti, setGateConfetti] = useState(0);
  const gateOpen = isBirthdayToday && !entered;

  const play = useCallback(
    (nextMode?: PlayerMode) => {
      const video = videoRef.current;
      if (!video || missing) return;
      setIsOpen(true);
      setIsPlaying(true);
      if (nextMode) setMode(nextMode);
      video.volume = volume;
      video.muted = muted;
      // Rejection means the file is missing/unplayable; the element's
      // error handler closes the player gracefully.
      video.play().catch(() => {});
    },
    [missing, volume, muted],
  );

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || !isOpen) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isOpen, isPlaying]);

  const stop = useCallback(() => {
    const video = videoRef.current;
    if (video) video.pause();
    setIsPlaying(false);
    setIsOpen(false);
    setMode("mini");
  }, []);

  const seek = useCallback((time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = time;
    setProgress(time);
  }, []);

  const changeVolume = useCallback((value: number) => {
    const video = videoRef.current;
    setVolume(value);
    setMuted(value === 0);
    if (video) {
      video.volume = value;
      video.muted = value === 0;
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    setMuted((prev) => {
      if (video) video.muted = !prev;
      return !prev;
    });
  }, []);

  const enterCelebration = useCallback(() => {
    setEntered(true);
    setGateConfetti((n) => n + 1);
    // Direct user gesture → playback with sound is permitted from here.
    // Mini mode, so the video accompanies her as she wanders the page.
    play("mini");
  }, [play]);

  const value = useMemo<VideoPlayerContextValue>(
    () => ({
      isOpen, isPlaying, progress, duration, missing, volume, muted, mode,
      play, togglePlay, stop, seek, changeVolume, toggleMute, setMode,
    }),
    [
      isOpen, isPlaying, progress, duration, missing, volume, muted, mode,
      play, togglePlay, stop, seek, changeVolume, toggleMute,
    ],
  );

  const theater = mode === "theater" && isOpen;

  // Esc leaves theater mode; lock page scroll while it's open.
  useEffect(() => {
    if (!theater) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMode("mini");
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [theater]);

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <VideoPlayerContext.Provider value={value}>
      {children}

      <ConfettiBurst fireCount={gateConfetti} />

      {/* Theater backdrop (click to minimize) */}
      <AnimatePresence>
        {theater && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMode("mini")}
            className="fixed inset-0 z-40 bg-deep-900/90 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/*
        The player container stays mounted so the <video> element never
        remounts; only its classes change between hidden/mini/theater,
        which keeps playback seamless across mode switches.
      */}
      <motion.div
        layout
        aria-label={isOpen ? message.label : undefined}
        role={theater ? "dialog" : undefined}
        aria-modal={theater || undefined}
        transition={{ layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        className={
          isOpen && !gateOpen
            ? theater
              ? "fixed inset-x-3 top-[9vh] z-50 mx-auto w-auto max-w-3xl sm:inset-x-4 md:top-[14vh]"
              : "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-40 w-[min(20rem,calc(100vw-1.5rem))] sm:right-4"
            : "pointer-events-none fixed bottom-4 right-4 z-40 w-0 opacity-0"
        }
      >
        <div
          className={`overflow-hidden border border-gold-400/30 bg-deep-900 shadow-2xl ${
            theater ? "rounded-2xl" : "rounded-xl"
          } ${isOpen && !gateOpen ? "" : "hidden"}`}
        >
          <video
            ref={videoRef}
            src={message.file}
            playsInline
            preload="none"
            onClick={togglePlay}
            onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setMissing(true);
              setIsPlaying(false);
              setIsOpen(false);
              setMode("mini");
            }}
            className="aspect-video w-full cursor-pointer bg-deep-900 object-contain"
          />

          {/* Control bar */}
          <div className="bg-deep-800/95 px-3 py-2.5">
            {/* Seek (theater only — mini shows a thin progress line) */}
            {theater ? (
              <div className="mb-2 flex items-center gap-2">
                <span className="w-10 text-right text-xs tabular-nums text-cream/60">
                  {formatTime(progress)}
                </span>
                <input
                  type="range"
                  className="player-range flex-1"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={progress}
                  onChange={(e) => seek(Number(e.target.value))}
                  style={{ "--fill": `${progressPercent}%` } as React.CSSProperties}
                  aria-label="Seek through the video"
                />
                <span className="w-10 text-xs tabular-nums text-cream/60">
                  {formatTime(duration)}
                </span>
              </div>
            ) : (
              <div className="mb-2 h-0.5 w-full overflow-hidden rounded-full bg-cream/15">
                <span
                  aria-hidden
                  className="block h-full bg-gold-400 transition-[width] duration-500 ease-linear"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-deep-900 transition-transform hover:scale-105 active:scale-95"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-cream">
                  {message.label} 💌
                </p>
                {theater && (
                  <p className="truncate text-[0.65rem] text-cream/55">
                    {message.from}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="text-cream/70 transition-colors hover:text-gold-300"
              >
                {muted ? (
                  <VolumeX className="h-4 w-4" aria-hidden />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden />
                )}
              </button>

              {theater && (
                <input
                  type="range"
                  className="player-range hidden w-20 sm:block"
                  min={0}
                  max={1}
                  step={0.01}
                  value={muted ? 0 : volume}
                  onChange={(e) => changeVolume(Number(e.target.value))}
                  style={{
                    "--fill": `${(muted ? 0 : volume) * 100}%`,
                  } as React.CSSProperties}
                  aria-label="Volume"
                />
              )}

              <button
                type="button"
                onClick={() => setMode(theater ? "mini" : "theater")}
                aria-label={theater ? "Minimize player" : "Expand player"}
                className="text-cream/70 transition-colors hover:text-gold-300"
              >
                {theater ? (
                  <Minimize2 className="h-4 w-4" aria-hidden />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden />
                )}
              </button>

              <button
                type="button"
                onClick={stop}
                aria-label="Close player"
                className="text-cream/70 transition-colors hover:text-gold-300"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Birthday welcome gate — the tap that unlocks the video */}
      <AnimatePresence>
        {gateOpen && (
          <motion.div
            key="gate"
            role="dialog"
            aria-modal="true"
            aria-label="Birthday welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-deep-900"
          >
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,79,0.18),transparent_60%)]"
            />
            <FloatingParticles count={26} />
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
              className="relative z-10 max-w-xl px-6 text-center"
            >
              <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-gold-300/80 sm:text-xs">
                Today is the day
              </p>
              <p className="font-script text-[clamp(2.2rem,7vw,4rem)] leading-snug text-gold-300">
                Happy Birthday,
              </p>
              <h1 className="mt-1 font-display text-[clamp(2.8rem,9vw,6rem)] leading-tight text-cream">
                {siteConfig.celebrantShortName}
              </h1>
              <p className="mx-auto mt-6 max-w-md font-serif text-xl italic text-cream/80">
                There&rsquo;s a video message waiting just for you. Come in —
                it&rsquo;ll play as you wander through.
              </p>
              <motion.button
                type="button"
                onClick={enterCelebration}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold-400 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-deep-900 shadow-xl shadow-gold-400/25"
              >
                <Gift className="h-5 w-5" aria-hidden />
                Begin the celebration
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen countdown gate — covers everything until the day */}
      <LockScreen />
    </VideoPlayerContext.Provider>
  );
}
