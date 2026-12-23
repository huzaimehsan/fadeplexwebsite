import Link from "next/link";
import { media } from "@/lib/content";
import { ClipButton } from "./Clip";
import { Photo } from "./Photo";
import { Phone } from "./Phone";
import { ScissorsIcon } from "./Icons";

export function ProTeaser() {
  return (
    <section className="relative isolate overflow-hidden bg-black">
      <Photo media={media.flatIron} sizes="(min-width: 1024px) 80vw, 160vw" className="absolute! inset-0 -z-10 bg-black! max-lg:h-[26rem] lg:left-[42%]" behind />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/75 to-black/20 max-lg:h-[26rem] max-lg:via-black/40 lg:left-[42%] lg:bg-linear-to-r lg:from-black lg:via-transparent lg:to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-56 bg-linear-to-t from-black to-transparent lg:block" />
      <ClipButton className="right-5 top-24 lg:top-auto lg:right-12 lg:bottom-12" />
      <div className="wrap grid items-center gap-12 pt-64 pb-20 lg:min-h-[52rem] lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div>
          <h2 className="display max-w-xl">Your chair, on your terms</h2>
          <p className="lead mt-6 max-w-lg text-white/85">For women and men behind the chair, in barbershops and salons. Set your own services, prices and hours. Approve the requests you want, block the time you need, and let your clips bring people in.</p>
          <Link href="/for-pros" className="btn btn-outline mt-9"><ScissorsIcon />See how it works for pros</Link>
        </div>
        <div className="flex justify-center gap-5 lg:hidden">
          <Phone screen="B07_Booking_requests" alt="Booking requests screen where a professional can approve or decline each one" sizes="280px" className="w-[41vw] max-w-[17rem] lg:mt-24" />
          <Phone screen="B11_Schedule_Week" alt="Weekly schedule screen showing booked, free and closed time" sizes="280px" className="mt-10 w-[41vw] max-w-[17rem] lg:mt-0 lg:mb-24" />
        </div>
      </div>
    </section>
  );
}
