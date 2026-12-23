"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { CalendarIcon, HomeIcon, ListIcon, PersonIcon, ScissorsIcon } from "./Icons";

const dock = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/services", label: "Services", Icon: ListIcon },
  { href: "/how-it-works", label: "Booking", Icon: CalendarIcon },
  { href: "/for-pros", label: "For pros", Icon: ScissorsIcon },
  { href: "/women", label: "Women pros", Icon: PersonIcon },
];

export function Header() {
  const path = usePathname();
  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  return (
    <header className="absolute inset-x-0 top-0 z-40 lg:fixed">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/85 to-transparent" />
      <div className="wrap relative flex h-20 items-center justify-between lg:h-24">
        <Link href="/" aria-label="Fadeplex home" className="shrink-0">
          <Image src="/brand/logo.webp" alt="" width={372} height={264} priority sizes="110px" className="h-14 w-auto lg:h-[4.5rem]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)} className="py-2 font-medium text-white/85 transition-colors hover:text-white aria-[current=page]:text-lime">
              {n.label}
            </Link>
          ))}
          <Link href="/get-the-app" className="btn btn-primary min-h-12! px-6! text-base!">Get the app</Link>
        </nav>
        <Link href="/get-the-app" className="btn btn-primary min-h-11! px-5! text-[0.9375rem]! lg:hidden">Get the app</Link>
      </div>
    </header>
  );
}

/** Phone and tablet navigation, modelled on the app's own tab bar. */
export function Dock() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 rounded-t-[2rem] border-t border-[#4a4f4a] bg-black/95 px-3 pt-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] lg:hidden">
      <ul className="mx-auto flex max-w-md justify-between">
        {dock.map(({ href, label, Icon }) => {
          const on = path === href;
          return (
            <li key={href} className="flex-1">
              <Link href={href} aria-current={on ? "page" : undefined} className={`flex min-h-12 flex-col items-center justify-center gap-1 text-[0.75rem] leading-none ${on ? "font-semibold text-lime" : "text-white"}`}>
                <Icon width={22} height={22} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
