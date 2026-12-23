import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Fadeplex, for customers, barbers, hairstylists and press.",
  alternates: { canonical: "/contact" },
};

const rows = [
  { title: "Help with a booking", body: "To change or ask about an appointment, message your professional in the app first. They manage their own schedule.", email: site.contact.customerEmail },
  { title: "Barbers, stylists and salons", body: "Questions about getting listed, your profile, your team or a plan.", email: site.contact.proEmail },
  { title: "Press and partnerships", body: "Interviews, brand assets and working together.", email: site.contact.pressEmail },
];

export default function Contact() {
  return (
    <>
      <PageHead cover="contact" alt="Stylist working on a man's natural curls" size="tall" title="Get in touch"><p>Many answers are already in the <Link href="/faq" className="link">FAQ</Link>. For anything else, start here.</p></PageHead>
      <div className="wrap pt-10 pb-24 lg:pt-16 lg:pb-40">
        <dl className="border-t border-line">
          {rows.map((r) => (
            <div key={r.title} className="grid gap-3 border-b border-line py-8 lg:grid-cols-[1.1fr_1.3fr_auto] lg:items-center lg:gap-12 lg:py-10">
              <dt className="text-2xl font-bold tracking-tight lg:text-3xl">{r.title}</dt>
              <dd className="text-soft lg:text-lg">{r.body}</dd>
              <dd className="lg:text-right">
                {r.email ? <a href={`mailto:${r.email}`} className="link">{r.email}</a> : <span className="pending inline-block">Email address coming soon</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
