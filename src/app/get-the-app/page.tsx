import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Phone } from "@/components/Phone";
import { StoreButtons } from "@/components/StoreButtons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get the app",
  description: "Fadeplex is coming to your phone. Find barbers and hairstylists near you, compare services and prices, and request appointments.",
  alternates: { canonical: "/get-the-app" },
};

export default function GetApp() {
  return (
    <>
      <PageHead cover="app" alt="Stylist blow-drying a client's hair over a round brush" title={site.appIsLive ? "Get Fadeplex on your phone" : "Fadeplex is coming to your phone"}>
        <p>One app, whether you are booking a cut or giving one.{!site.appIsLive && " We are still building it, and the download links will go live here."}</p>
        <StoreButtons className="mt-8" />
      </PageHead>
      <section className="relative isolate overflow-hidden bg-black py-20 lg:py-32">
        <div className="arc -z-10 top-[46%] -left-[40%] h-[160vh] w-[220vw] lg:top-[30%] lg:left-[24%] lg:w-[110vw]" aria-hidden="true" />
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="title max-w-xl">Pick your side when you join</h2>
            <p className="lead mt-5 max-w-lg text-white/85">Choose customer or barber / stylist when you create your account, and the app sets itself up for you.</p>
            <ul className="mt-10 space-y-3 text-soft">
              <li>New here? <Link href="/how-it-works" className="link">See how booking works</Link></li>
              <li>Cut hair for a living? <Link href="/for-pros" className="link">See how to get listed</Link></li>
            </ul>
          </div>
          <div className="flex justify-center gap-4 lg:gap-8">
            <Phone screen="01_Welcome" alt="Fadeplex welcome screen with the logo and the line Find your style, book your pro" sizes="300px" className="w-[43vw] max-w-[18rem]" />
            <Phone screen="02_Join" alt="Join Fadeplex screen with two choices, I am a customer and I am a barber or stylist" sizes="300px" className="mt-12 w-[43vw] max-w-[18rem] lg:mt-24" />
          </div>
        </div>
      </section>
    </>
  );
}
