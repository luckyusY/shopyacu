"use client";

import { useSyncExternalStore } from "react";
import { kigaliTime, parseKigali, type KigaliTime } from "./kigali";

// One clock for the whole page. Add ?day=2027-12-25 (or ?day=2027-12-25T21:30)
// to any address to see the shop as it will look on that day.
let current: KigaliTime | null = null;
let shift: number | null = null;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function read(): KigaliTime {
  if (shift === null) {
    const preview = parseKigali(new URLSearchParams(window.location.search).get("day"));
    shift = preview ? preview.getTime() - Date.now() : 0;
  }
  const next = kigaliTime(new Date(Date.now() + shift));
  if (!current || current.key !== next.key || current.hour !== next.hour || current.minute !== next.minute) current = next;
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  timer ??= setInterval(() => {
    const before = current;
    if (read() !== before) listeners.forEach((notify) => notify());
  }, 15_000);

  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

/** Kigali time, or `initial` while the page is still being built on the server. */
export function useNow(initial: KigaliTime): KigaliTime;
export function useNow(initial?: KigaliTime | null): KigaliTime | null;
export function useNow(initial: KigaliTime | null = null) {
  return useSyncExternalStore(subscribe, read, () => initial);
}
