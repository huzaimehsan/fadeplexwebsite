"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";
import { Photo } from "./Photo";

/** Service names set large. Pointing at one brings up its picture. */
export function ServiceIndex() {
  const [active, setActive] = useState(1);

  return (
    <section className="bg-black py-20 lg:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <h2 className="title">What you can book</h2>
          <p className="lead mt-5 max-w-lg">Filter by service in the app. Every professional sets their own menu, prices and appointment times.</p>
          <ul className="mt-9 border-t border-line lg:mt-12">
            {services.map((s, i) => (
              <li key={s.id} className="border-b border-line">
                <Link
                  href={`/services#${s.id}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group flex items-center gap-5 py-4 transition-colors duration-200 lg:py-3.5 ${active === i ? "lg:text-lime" : ""}`}
                >
                  <Photo media={s.media} decorative still sizes="88px" className="h-24 w-[4.75rem] shrink-0 rounded-xl lg:hidden" />
                  <span className="lg:grid lg:w-full lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-6">
                    <span className="block text-2xl leading-tight font-bold tracking-tight lg:text-[clamp(1.75rem,2.7vw,2.5rem)]">{s.name}</span>
                    <span className="mt-1 block text-[0.9688rem] leading-snug text-soft">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:block" aria-hidden="true">
          <div className="sticky top-28 aspect-[4/5] max-h-[78vh] w-full overflow-hidden rounded-[2rem]">
            {services.map((s, i) => (
              <div key={s.id} className={`absolute inset-0 transition-[clip-path] duration-700 ease-out ${active === i ? "z-10 [clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"}`}>
                <Photo media={s.media} decorative sizes="560px" className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
