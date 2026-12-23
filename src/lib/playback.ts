"use client";

import { useSyncExternalStore } from "react";

/**
 * One play or pause choice shared by every clip on the site. Clips start paused for people who ask
 * for reduced motion or data saving, and anyone can change it with the button on a clip.
 */
let playing: boolean | undefined;
const listeners = new Set<() => void>();

function read() {
  if (playing === undefined) {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    playing = !saveData && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return playing;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function togglePlayback() {
  playing = !read();
  listeners.forEach((l) => l());
}

/** False while rendering on the server, so the still shows first. */
export const usePlayback = () => useSyncExternalStore(subscribe, read, () => false);
