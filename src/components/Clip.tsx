"use client";

import { useEffect, useRef, useState } from "react";
import { togglePlayback, usePlayback } from "@/lib/playback";

type Props = {
  /** Path of the .mp4 in /public. */
  src: string;
  /** Loaded instead of `src` on narrow screens. */
  narrowSrc?: string;
  focus?: string;
  className?: string;
  /** Leave out the pause button. A clip behind other content needs a ClipButton placed above that content. */
  bare?: boolean;
  buttonClassName?: string;
};

/**
 * A silent, looping clip laid over its still. The file is only downloaded once the clip is close to
 * the screen, and it stops when it scrolls away. If it cannot play, the still stays.
 */
export function Clip({ src, narrowSrc, focus, className = "", bare, buttonClassName = "right-4 bottom-4" }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const playing = usePlayback();
  const [near, setNear] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (playing && near) {
      if (!el.getAttribute("src")) el.src = narrowSrc && matchMedia("(max-width: 63.99rem)").matches ? narrowSrc : src;
      // iOS checks the property, and React does not write the muted attribute.
      el.muted = true;
      el.play().catch(() => {});
    } else el.pause();
  }, [playing, near, src, narrowSrc]);

  return (
    <>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setShown(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${shown ? "" : "opacity-0"} ${className}`}
        style={{ objectPosition: focus }}
      />
      {!bare && <ClipButton className={buttonClassName} />}
    </>
  );
}

/** Pauses or plays every clip on the site. */
export function ClipButton({ className = "" }: { className?: string }) {
  const playing = usePlayback();
  return (
    <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause videos" : "Play videos"} className={`clip-button absolute z-10 ${className}`}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
      </svg>
    </button>
  );
}
