"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { customerSteps as steps } from "@/lib/content";
import { useReducedMotion } from "@/lib/motion";
import { Phone } from "./Phone";

/**
 * Large screens: the phone stays put and changes screen as each step is read.
 * Phones and tablets: a swipeable row, one step per card.
 */
export function HowItWorks({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const Title = heading;
  const StepTitle = heading === "h1" ? "h2" : "h3";

  useEffect(() => {
    let revert = () => {};
    let cancelled = false;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
          ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) });
        });
        if (!reduced) {
          gsap.fromTo("[data-device]", { rotateY: -20, rotateX: 5 }, {
            rotateY: 14, rotateX: -2, ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          });
          gsap.fromTo("[data-sweep]", { rotate: -10, yPercent: 8 }, {
            rotate: 12, yPercent: -8, ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        }
      }, root);
      revert = () => ctx.revert();
    })();
    return () => { cancelled = true; revert(); };
  }, [reduced]);

  return (
    <section ref={root} id="how" className="relative overflow-x-clip bg-black py-20 lg:py-32">
      <div className="wrap max-lg:mb-9">
        <Title className="title max-w-3xl">From search to chair in five steps</Title>
        <p className="lead mt-5 max-w-xl">You choose the professional and the time. They approve it. Nothing is confirmed until they do.</p>
      </div>

      {/* Phones and tablets */}
      <ol className="no-bar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 lg:hidden" tabIndex={0} aria-label="Booking steps, scroll sideways">
        {steps.map((s, i) => (
          <li key={s.title} className="card flex w-[80vw] max-w-[21rem] shrink-0 snap-start flex-col overflow-hidden">
            <div className="p-6 pb-5">
              <p className="text-lime text-[0.9375rem] font-semibold">Step {i + 1} of {steps.length}</p>
              <StepTitle className="mt-2 text-2xl">{s.title}</StepTitle>
              <p className="mt-2 text-soft">{s.body}</p>
            </div>
            <div className="mt-auto h-[23rem] overflow-hidden px-8">
              <Phone screen={s.screen} alt={s.alt} sizes="260px" />
            </div>
          </li>
        ))}
      </ol>

      {/* Large screens */}
      <div data-steps className="wrap relative hidden grid-cols-2 lg:grid">
        <ol>
          {steps.map((s, i) => (
            <li key={s.title} data-step className="flex min-h-[72vh] flex-col justify-center">
              <div className={`transition-opacity duration-500 ${active === i ? "" : "opacity-65"}`}>
                <div className="flex gap-1.5" aria-hidden="true">
                  {steps.map((_, k) => <span key={k} className={`h-1 w-14 rounded-full ${k <= i ? "bg-lime" : "bg-[#3b403b]"}`} />)}
                </div>
                <p className="mt-4 text-soft">Step {i + 1} of {steps.length}</p>
                <StepTitle className="mt-3 text-[clamp(2rem,3.2vw,3rem)]">{s.title}</StepTitle>
                <p className="lead mt-4 max-w-md">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="relative">
          <div className="sticky top-0 flex h-screen items-center justify-center [perspective:1600px]">
            <div data-sweep className="arc top-[16%] -left-[30%] h-[120vh] w-[150%]" aria-hidden="true" />
            <div data-device className="phone relative self-center! w-[min(23rem,37vh)] [transform-style:preserve-3d]">
              {steps.map((s, i) => (
                <Image key={s.screen} src={`/screens/${s.screen}.webp`} alt={s.alt} aria-hidden={active !== i} fill quality={85} sizes="370px" className={`object-cover transition-opacity duration-500 ${active === i ? "" : "opacity-0"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
