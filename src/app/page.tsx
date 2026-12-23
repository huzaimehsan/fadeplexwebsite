import type { Metadata } from "next";
import Link from "next/link";
import { AfterBooking } from "@/components/AfterBooking";
import { FadeLab } from "@/components/FadeLab";
import { FaqList } from "@/components/FaqList";
import { GetTheApp } from "@/components/GetTheApp";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Paths } from "@/components/Paths";
import { ProTeaser } from "@/components/ProTeaser";
import { ServiceIndex } from "@/components/ServiceIndex";
import { StyleGallery } from "@/components/StyleGallery";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      {site.url && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, description: site.description }) }} />
      )}
      <Hero />
      <Paths />
      <HowItWorks />
      <ServiceIndex />
      <FadeLab />
      <StyleGallery />
      <AfterBooking />
      <ProTeaser />
      <section className="bg-black py-20 lg:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="title">Before you book</h2>
            <p className="lead mt-5">Still deciding? <Link href="/faq" className="link">Read all the questions</Link></p>
          </div>
          <FaqList items={faqs.filter((f) => f.group === "Booking").slice(0, 5)} />
        </div>
      </section>
      <GetTheApp />
    </>
  );
}
