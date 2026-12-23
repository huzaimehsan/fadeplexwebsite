import type { Metadata } from "next";
import Link from "next/link";
import { AfterBooking } from "@/components/AfterBooking";
import { GetTheApp } from "@/components/GetTheApp";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { media } from "@/lib/content";
import { HowItWorks } from "@/components/HowItWorks";

export const metadata: Metadata = {
  title: "How booking works",
  description: "Search for a barber or hairstylist, check their services and prices, pick a time and send a booking request. Your professional approves it and you pay at the shop.",
  alternates: { canonical: "/how-it-works" },
};

const facts = [
  { title: "A request is not yet a booking", body: "Your professional looks at each request and approves or declines it. You see the status in the app the whole time." },
  { title: "You see the price first", body: "Each professional sets their own prices. The total for your service is on screen before you send anything." },
  { title: "You pay at the shop", body: "Settle up in person, directly with the professional who looked after you." },
];

export default function HowPage() {
  return (
    <>
      <PageHead cover="booking" alt="Stylist rinsing a man's hair at the wash basin" title="Booked in a few taps" actions={<><Link href="/get-the-app" className="btn btn-primary">Get the app</Link><a href="#how" className="btn btn-outline">See the steps</a></>}>
        <p>Find someone near you, see their prices, and ask for a time that suits you.</p>
      </PageHead>
      <HowItWorks />
      <section className="border-y border-line bg-card py-16 lg:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <Photo media={media.dryer} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] max-h-[40rem] w-full rounded-[1.75rem]" />
          <div>
          <h2 className="title mb-10">Good to know before you send</h2>
          <dl className="divide-y divide-line">
            {facts.map((f) => (
              <div key={f.title} className="py-6 first:pt-0 last:pb-0">
                <dt className="text-xl font-semibold lg:text-2xl">{f.title}</dt>
                <dd className="mt-2 max-w-xl text-soft lg:text-lg">{f.body}</dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>
      <AfterBooking />
      <p className="wrap pb-16 text-lg text-soft">Something we have not covered? <Link href="/faq" className="link">Read the FAQ</Link></p>
      <GetTheApp />
    </>
  );
}
