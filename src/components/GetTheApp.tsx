import Image from "next/image";
import { site } from "@/lib/site";
import { StoreButtons } from "./StoreButtons";

/** Closing call to action, set like the approved splash screen. */
export function GetTheApp({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const Title = heading;
  return (
    <section id="get-the-app" className="relative isolate overflow-hidden bg-black">
      <div className="arc -z-10 -top-[78%] -left-[95%] h-full w-[260%] rotate-[162deg] lg:-top-[34%] lg:-left-[45%] lg:w-[120%] lg:rotate-[158deg]" aria-hidden="true" />
      <div className="arc -z-10 top-[92%] -right-[110%] h-full w-[260%] lg:top-[80%] lg:-right-[50%] lg:w-[130%] -rotate-[24deg]" aria-hidden="true" />
      <div className="wrap flex flex-col items-center py-28 text-center lg:py-40">
        <Image src="/brand/logo.webp" alt="Fadeplex" width={744} height={528} sizes="340px" className="h-auto w-64 lg:w-80" />
        <Title className="tagline mt-10 text-[clamp(1.9rem,8.6vw,5.5rem)] lg:text-[clamp(3rem,5.6vw,5.5rem)]">
          Find your style. <span className="block text-lime">Book your pro.</span>
        </Title>
        <p className="lead mt-6 max-w-lg text-white/85">{site.appIsLive ? "Get Fadeplex on your phone and send your first booking request." : "The app is on its way. Download links will appear here as soon as it is live."}</p>
        <StoreButtons className="mt-9 [&_ul]:justify-center" />
      </div>
    </section>
  );
}
