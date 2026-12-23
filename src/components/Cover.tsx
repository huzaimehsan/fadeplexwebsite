import { getImageProps } from "next/image";
import type { ReactNode } from "react";
import { Clip } from "./Clip";

const heights = {
  full: "min-h-[max(100svh,42rem)] lg:min-h-[max(100svh,46rem)]",
  tall: "min-h-[38rem] lg:min-h-[max(82svh,40rem)]",
  short: "min-h-[27rem] lg:min-h-[max(58svh,30rem)]",
};

// On phones the text sits below the picture, so longer introductions leave it less room.
const videoHeights = { full: "h-[64%]", tall: "h-[80%]", short: "h-full" };

type Props = {
  /** Uses /media/video/cover-{name}.mp4, and cover-{name}-phone.mp4 on narrow screens. */
  name: string;
  /** Describes the opening shot. */
  alt: string;
  size?: keyof typeof heights;
  children: ReactNode;
};

/** The video cover that opens every page. Phones get their own taller cut in the upper part of the cover. */
export function Cover({ name, alt, size = "full", children }: Props) {
  const file = `/media/video/cover-${name}`;
  const still = { alt, fill: true, sizes: "100vw", quality: 75, loading: "eager", fetchPriority: "high" } as const;
  const { props: wide } = getImageProps({ ...still, src: `${file}.webp` });
  const { props: phone } = getImageProps({ ...still, src: `${file}-phone.webp` });

  return (
    <section className={`relative isolate flex flex-col justify-end overflow-hidden bg-black ${heights[size]}`}>
      <div className={`absolute inset-x-0 top-0 lg:h-full ${videoHeights[size]}`}>
        <picture>
          <source media="(min-width: 64rem)" srcSet={wide.srcSet} sizes="100vw" />
          <img {...phone} alt={alt} className="object-cover object-[50%_25%] lg:object-[85%_25%]" />
        </picture>
        <Clip src={`${file}.mp4`} narrowSrc={`${file}-phone.mp4`} className="object-[50%_25%] lg:object-[85%_25%]" buttonClassName="right-5 top-24 lg:top-auto lg:right-12 lg:bottom-40" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black from-2% via-black/45 via-32% to-black/5 to-65% lg:from-0% lg:via-black/45 lg:via-30% lg:to-transparent lg:to-62%" />
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-black/75 via-black/40 via-40% to-transparent to-68% lg:block" />
      </div>
      <div className={`wrap relative pt-40 ${size === "full" ? "pb-28 lg:pb-14" : "pb-10 lg:pb-14"}`}>{children}</div>
    </section>
  );
}
