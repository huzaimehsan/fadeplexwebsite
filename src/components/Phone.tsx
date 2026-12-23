import Image from "next/image";

type Props = {
  screen: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** An approved app screen inside a plain device frame. */
export function Phone({ screen, alt, className = "", sizes = "300px", priority }: Props) {
  return (
    <div className={`phone ${className}`}>
      <Image src={`/screens/${screen}.webp`} alt={alt} fill sizes={sizes} quality={85} priority={priority} className="object-cover" />
    </div>
  );
}
