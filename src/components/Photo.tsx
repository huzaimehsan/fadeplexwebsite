import Image from "next/image";
import type { Media } from "@/lib/content";
import { Clip } from "./Clip";

type Props = {
  media: Media;
  sizes: string;
  className?: string;
  decorative?: boolean;
  priority?: boolean;
  /** Show only the still, even if there is a clip. */
  still?: boolean;
  /** For a clip that sits behind other content: place a ClipButton above that content instead. */
  behind?: boolean;
};

/** A picture that fills its box. If the media has a clip, the clip plays over the picture. */
export function Photo({ media, sizes, className = "", decorative, priority, still, behind }: Props) {
  return (
    <div className={`relative overflow-hidden bg-card ${className}`}>
      <Image src={media.src} alt={decorative ? "" : media.alt} fill sizes={sizes} quality={85} priority={priority} className="object-cover" style={{ objectPosition: media.focus }} />
      {media.video && !still && <Clip src={media.video} focus={media.focus} bare={decorative || behind} />}
    </div>
  );
}
