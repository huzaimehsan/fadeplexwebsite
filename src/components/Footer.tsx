import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const columns = [
  { title: "For customers", links: [["/services", "Services"], ["/how-it-works", "How it works"], ["/get-the-app", "Get the app"]] },
  { title: "For professionals", links: [["/for-pros", "Barbers, stylists and salons"], ["/women", "Women pros"], ["/for-pros#setup", "Set up your profile"], ["/for-pros#plan", "Plans"]] },
  { title: "Help and legal", links: [["/faq", "FAQ"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"]] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-black pt-16 pb-32 lg:pb-14">
      <div className="wrap relative grid gap-12 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Image src="/brand/logo.webp" alt="Fadeplex" width={372} height={264} sizes="190px" className="h-auto w-44" />
          <p className="mt-5 max-w-xs text-soft">Find and book barbers, hairstylists and grooming professionals. Made for men and women.</p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-base font-semibold tracking-normal">{c.title}</h2>
              <ul className="mt-3">
                {c.links.map(([href, label]) => (
                  <li key={href}><Link href={href} className="inline-block py-1.5 text-soft hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <p className="wrap relative mt-14 text-sm text-soft">
        © {new Date().getFullYear()} {site.legalEntity ?? site.name}. Names, prices and ratings inside the app screens are sample data. Photos and videos do not show Fadeplex customers or professionals.
      </p>
    </footer>
  );
}
