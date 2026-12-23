import { media, type Media } from "@/lib/content";
import { Photo } from "./Photo";

const items: { tag: string; media: Media; shape: string }[] = [
  { tag: "Long and sleek", media: media.longHair, shape: "lg:col-span-4 lg:row-span-2 lg:aspect-auto" },
  { tag: "Scissor cut", media: media.scissorCut, shape: "lg:col-span-3 lg:aspect-auto" },
  { tag: "Blowout", media: media.blowout, shape: "lg:col-span-5 lg:aspect-[5/4.6]" },
  { tag: "Natural curls", media: media.naturalCurls, shape: "lg:col-span-5 lg:aspect-[5/4.4]" },
  { tag: "Beard sculpt", media: media.bigBeard, shape: "lg:col-span-3 lg:aspect-auto" },
  { tag: "Curled bob", media: media.bob, shape: "lg:col-span-4 lg:aspect-[4/4.6]" },
  { tag: "Coils", media: media.coils, shape: "lg:col-span-4 lg:aspect-[4/4.6]" },
  { tag: "Smooth bob", media: media.smoothBob, shape: "lg:col-span-4 lg:aspect-[4/4.6]" },
];

export function StyleGallery() {
  return (
    <section className="overflow-x-clip bg-black py-20 lg:py-32">
      <div className="wrap">
        <h2 className="title max-w-2xl">Start with a style you like</h2>
        <p className="lead mt-5 max-w-xl">In the app, professionals post short clips of their work. Like a clip, share it, or book straight from it.</p>
      </div>
      <ul tabIndex={0} aria-label="Style examples" className="no-bar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 lg:mx-auto lg:grid lg:w-[min(100%-6rem,84rem)] lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0">
        {items.map((it) => (
          <li key={it.tag} className={`relative aspect-[9/14] w-[68vw] max-w-80 shrink-0 snap-start overflow-hidden rounded-[1.5rem] lg:w-auto lg:max-w-none ${it.shape}`}>
            <Photo media={it.media} sizes="(min-width: 1024px) 40vw, 68vw" className="h-full w-full" />
            <span className="tag absolute bottom-4 left-4">{it.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
