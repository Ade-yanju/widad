"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config";

/**
 * A single shared 1-second clock. All subscribers (countdown, welcome
 * gate, playlist) share one interval; the server snapshot is null so
 * prerendered HTML shows stable placeholders and hydrates cleanly.
 */
const listeners = new Set<() => void>();
let intervalId: ReturnType<typeof setInterval> | null = null;

function subscribeToClock(onTick: () => void) {
  listeners.add(onTick);
  intervalId ??= setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(onTick);
    if (listeners.size === 0 && intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };
}

const getClientSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

export type BirthdayStatus = {
  /** Unix seconds, or null before hydration / during prerender. */
  now: number | null;
  /** Seconds until the birthday moment (negative once passed). */
  secondsLeft: number | null;
  /** True once the birthday moment has been reached (stays true). */
  celebrating: boolean;
  /** True only on the birthday calendar date itself (any year). */
  isBirthdayToday: boolean;
  target: Date;
};

const target = new Date(siteConfig.birthdayDate);

export function useBirthdayStatus(): BirthdayStatus {
  const now = useSyncExternalStore(
    subscribeToClock,
    getClientSnapshot,
    getServerSnapshot,
  );

  const secondsLeft =
    now === null ? null : Math.floor(target.getTime() / 1000) - now;
  const celebrating = secondsLeft !== null && secondsLeft <= 0;

  let isBirthdayToday = false;
  if (celebrating && now !== null) {
    const today = new Date(now * 1000);
    isBirthdayToday =
      today.getMonth() === target.getMonth() &&
      today.getDate() === target.getDate();
  }

  return { now, secondsLeft, celebrating, isBirthdayToday, target };
}
