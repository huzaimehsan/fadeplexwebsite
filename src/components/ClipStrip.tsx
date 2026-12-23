import type { Media } from "@/lib/content";
import { Photo } from "./Photo";

/** A row of upright clips with short captions. Swipes sideways on phones. */
export function ClipStrip({ title, lead, items }: { title: string; lead?: string; items: { tag: string; media: Media }[] }) {
  return (
    <section className="overflow-x-clip bg-black py-20 lg:py-28">
      <div className="wrap">
        <h2 className="title max-w-2xl">{title}</h2>
        {lead && <p className="lead mt-5 max-w-xl">{lead}</p>}
      </div>
      <ul tabIndex={0} aria-label={title} className="no-bar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 lg:mx-auto lg:grid lg:w-[min(100%-6rem,84rem)] lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
        {items.map((it) => (
          <li key={it.tag} className="relative aspect-[4/5] w-[68vw] max-w-80 shrink-0 snap-start overflow-hidden rounded-[1.5rem] lg:w-auto lg:max-w-none">
            <Photo media={it.media} sizes="(min-width: 1024px) 24vw, 68vw" className="h-full w-full" />
            <span className="tag absolute bottom-4 left-4">{it.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
