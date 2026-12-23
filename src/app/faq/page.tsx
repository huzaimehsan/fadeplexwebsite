import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { GetTheApp } from "@/components/GetTheApp";
import { PageHead } from "@/components/PageHead";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers about booking requests, prices, payment, children's cuts, and joining Fadeplex as a barber or hairstylist.",
  alternates: { canonical: "/faq" },
};

const groups = ["The app", "Booking", "For professionals"] as const;

export default function Faq() {
  return (
    <>
      {site.url && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
      )}
      <PageHead cover="faq" alt="Barber fastening a cape around a man's neck" size="tall" title="Questions, answered" />
      <div className="h-10 lg:h-16" />
      <div className="wrap space-y-16 pb-20 lg:space-y-24 lg:pb-32">
        {groups.map((g) => (
          <section key={g} className="grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <h2 className="text-3xl lg:text-4xl">{g}</h2>
            <FaqList items={faqs.filter((f) => f.group === g)} />
          </section>
        ))}
        <p className="text-lg text-soft">Did not find it? <Link href="/contact" className="link">Contact us</Link></p>
      </div>
      <GetTheApp />
    </>
  );
}
