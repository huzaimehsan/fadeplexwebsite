"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Phase = "open" | "leaving" | "idle";

/** Milliseconds. `least` is how long the logo always shows, `most` is how long it waits for the cover picture. */
const FIRST = { least: 1700, most: 4000 };
const CHANGE = { least: 750, most: 2500 };
const COVER_IN = 200;
const GIVE_UP = 10000;

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** Resolves when the fonts and the first picture of the page can be shown. */
function pageReady() {
  const picture = document.querySelector<HTMLImageElement>("main img");
  const painted = !picture || picture.complete
    ? Promise.resolve()
    : new Promise<void>((done) => {
        picture.addEventListener("load", () => done(), { once: true });
        picture.addEventListener("error", () => done(), { once: true });
      });
  return Promise.all([painted, document.fonts.ready]);
}

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The loading screen. It is in the first HTML, so it shows before any script runs, and it returns on every page change.
 * The logo lights up from left to right while its light line is drawn, then the screen lifts away.
 */
export function Loader() {
  const path = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("open");
  const [quick, setQuick] = useState(false);
  const [run, setRun] = useState(0);
  const shown = useRef<string | null>(null);
  const openedAt = useRef(0);
  const covering = useRef(true);

  // A new page is in place: keep the logo up until its cover can be shown, then lift.
  useBeforePaint(() => {
    const first = shown.current === null;
    const changed = shown.current !== path;
    shown.current = path;
    if (!first && changed && !covering.current) {
      // Back and forward buttons arrive here without a click.
      covering.current = true;
      openedAt.current = performance.now();
      setQuick(true);
      setRun((n) => n + 1);
      setPhase("open");
    }
    document.documentElement.dataset.covered = "";
    const { least, most } = first ? FIRST : CHANGE;
    let live = true;
    (async () => {
      await Promise.all([
        wait(Math.max(0, least - (performance.now() - openedAt.current))),
        Promise.race([pageReady(), wait(most)]),
      ]);
      if (!live) return;
      covering.current = false;
      delete document.documentElement.dataset.covered;
      setPhase("leaving");
    })();
    return () => { live = false; };
  }, [path]);

  // A click on a link to another page: cover first, then go.
  useEffect(() => {
    let go: ReturnType<typeof setTimeout>;
    let giveUp: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link || !link.href || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const to = new URL(link.href);
      if (to.origin !== location.origin || to.pathname === location.pathname) return;
      e.preventDefault();
      clearTimeout(go);
      clearTimeout(giveUp);
      covering.current = true;
      openedAt.current = performance.now();
      setQuick(true);
      setRun((n) => n + 1);
      setPhase("open");
      const from = location.pathname;
      go = setTimeout(() => router.push(to.pathname + to.search + to.hash), COVER_IN);
      giveUp = setTimeout(() => {
        if (location.pathname !== from) return;
        covering.current = false;
        setPhase("leaving");
      }, GIVE_UP);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(go);
      clearTimeout(giveUp);
      document.removeEventListener("click", onClick, true);
    };
  }, [router]);

  // In case the lift is cut short, for example in a background tab.
  useEffect(() => {
    if (phase !== "leaving") return;
    const t = setTimeout(() => setPhase("idle"), 1200);
    return () => clearTimeout(t);
  }, [phase]);

  const logo = <Image src="/brand/logo.webp" alt="" width={744} height={528} loading="eager" fetchPriority="high" sizes="400px" />;

  return (
    <>
      <div
        className="loader"
        data-phase={phase}
        data-quick={quick || undefined}
        aria-hidden="true"
        onTransitionEnd={(e) => e.target === e.currentTarget && phase === "leaving" && setPhase("idle")}
      >
        <div key={run} className="loader-mark">
          <div className="loader-dim">{logo}</div>
          <div className="loader-lit">{logo}</div>
          <div className="loader-glint">{logo}</div>
          <svg viewBox="0 0 744 528" fill="none">
            <path className="loader-line" d="M46 494Q360 430 670 494" pathLength={100} />
            <path className="loader-spark" d="M46 494Q360 430 670 494" pathLength={100} />
          </svg>
        </div>
      </div>
      <p role="status" className="sr-only">{phase === "open" ? "Loading" : ""}</p>
      <noscript><style>{".loader{display:none!important}"}</style></noscript>
    </>
  );
}
