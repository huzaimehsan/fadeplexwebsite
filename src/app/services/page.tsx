import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { GetTheApp } from "@/components/GetTheApp";
import { PageHead } from "@/components/PageHead";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Haircuts, fades, beards, line ups, kids cuts and braids",
  description: "See the services you can search for on Fadeplex, what each one means, and what to tell your barber or stylist before you book.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHead cover="services" size="tall" alt="Stylist combing back a woman's wet hair" title="Find the right hands for your hair">
        <p>What each service means, and what to tell your barber or stylist so you get the cut you pictured.</p>
      </PageHead>
      <nav aria-label="Services on this page" className="wrap pt-8 lg:pt-12">
        <ul className="flex flex-wrap gap-2.5">
          {services.map((s) => <li key={s.id}><a href={`#${s.id}`} className="chip">{s.name}</a></li>)}
        </ul>
      </nav>
      <div className="wrap py-14 lg:py-24">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid items-center gap-7 border-t border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-16">
            <Photo media={s.media} sizes="(min-width: 1024px) 36vw, 100vw" className={`aspect-[5/4] rounded-[1.75rem] lg:col-span-5 lg:aspect-[4/4.4] ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`} />
            <div className={`lg:col-span-6 ${i % 2 ? "" : "lg:col-start-7"}`}>
              <h2 id={`${s.id}-title`} className="title">{s.name}</h2>
              <p className="lead mt-5 max-w-lg text-white/90">{s.detail}</p>
              <h3 className="mt-8 text-lg font-semibold tracking-normal text-lime">What to tell your pro</h3>
              <p className="mt-1.5 max-w-lg text-soft">{s.ask}</p>
            </div>
          </section>
        ))}
        <p className="border-t border-line pt-8 text-soft">
          Services, prices and appointment lengths are set by each professional, so the menu differs from one profile to the next. <Link href="/how-it-works" className="link">See how booking works</Link>
        </p>
      </div>
      <GetTheApp />
    </>
  );
}
