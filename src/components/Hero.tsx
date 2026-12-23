import Link from "next/link";
import { Cover } from "./Cover";
import { PersonIcon, ScissorsIcon } from "./Icons";

export function Hero() {
  return (
    <Cover name="home" alt="Woman laughing in the salon chair while her stylist works behind her">
      <h1 className="tagline text-[clamp(1.9rem,10.1vw,5.5rem)] lg:text-[clamp(3.5rem,min(5.9vw,11.5svh),7rem)]">
        <span className="hero-line"><span>Find your style.</span></span>{" "}
        <span className="hero-line text-lime"><span>Book your pro.</span></span>
      </h1>
      <div className="mt-5 flex flex-col gap-6 lg:mt-7 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[34rem] text-[1.0625rem] leading-snug text-white/90 lg:text-xl">
          Fadeplex is the app for finding and booking barbers, hairstylists and grooming pros near you. Made for men and women.
        </p>
        <div className="flex flex-col gap-3 xs:flex-row">
          <Link href="/get-the-app" className="btn btn-primary"><PersonIcon />Get the app</Link>
          <Link href="/for-pros" className="btn btn-outline"><ScissorsIcon />I&rsquo;m a Barber / Stylist</Link>
        </div>
      </div>
    </Cover>
  );
}
