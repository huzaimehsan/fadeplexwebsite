import Link from "next/link";
import { ChevronIcon, PersonIcon, ScissorsIcon } from "./Icons";

/** The two choices on the approved Join screen, at full scale. */
export function Paths() {
  return (
    <section aria-label="Choose your path" className="wrap relative grid gap-4 py-10 lg:grid-cols-[1.25fr_1fr] lg:gap-5 lg:py-16">
      <Link href="/how-it-works" className="on-lime group flex min-h-64 flex-col justify-between rounded-[2rem] bg-linear-to-b from-lime-hi to-lime-lo p-7 text-black transition-shadow duration-300 hover:shadow-[0_0_80px_-16px_#8dff00] focus-visible:rounded-[2rem] lg:min-h-80 lg:p-10">
        <PersonIcon width={44} height={44} strokeWidth={1.5} />
        <span>
          <span className="flex items-center justify-between gap-4 text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none font-bold tracking-tight">I&rsquo;m a Customer <ChevronIcon width={36} height={36} className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" /></span>
          <span className="mt-3 block max-w-md text-lg leading-snug font-medium">Search nearby, watch real work, and request a time that suits you.</span>
        </span>
      </Link>
      <Link href="/for-pros" className="group flex min-h-64 flex-col justify-between rounded-[2rem] border-2 border-white bg-black p-7 transition-colors duration-300 hover:bg-card focus-visible:rounded-[2rem] lg:min-h-80 lg:p-10">
        <ScissorsIcon width={44} height={44} strokeWidth={1.5} />
        <span>
          <span className="flex items-center justify-between gap-4 text-[clamp(1.9rem,3vw,2.75rem)] leading-none font-bold tracking-tight">I&rsquo;m a Barber / Stylist <ChevronIcon width={36} height={36} className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" /></span>
          <span className="mt-3 block max-w-md text-lg leading-snug text-soft">Book, manage and grow your hair business. For women and men, in barbershops and salons.</span>
        </span>
      </Link>
    </section>
  );
}
