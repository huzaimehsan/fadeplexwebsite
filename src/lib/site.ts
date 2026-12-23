/**
 * Every business detail that still needs confirmation lives here.
 * `null` means "not supplied yet": the site shows a clear pending state
 * instead of a broken link. See LAUNCH-CHECKLIST.md.
 */
export const site = {
  name: "Fadeplex",
  url: process.env.NEXT_PUBLIC_SITE_URL || null,
  description:
    "Fadeplex is the app for finding and booking barbers, hairstylists and grooming professionals near you. Made for men and women.",

  /** TODO before launch: real store listing URLs. */
  stores: {
    ios: null as string | null,
    android: null as string | null,
  },

  /** TODO before launch: public contact details. */
  contact: {
    customerEmail: null as string | null,
    proEmail: null as string | null,
    pressEmail: null as string | null,
  },

  /** TODO before launch: legal entity shown in the footer and legal pages. */
  legalEntity: null as string | null,

  /** TODO before launch: set to true once the app can be downloaded. */
  appIsLive: false as boolean,
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/for-pros", label: "For pros" },
  { href: "/women", label: "Women pros" },
  { href: "/faq", label: "FAQ" },
] as const;
