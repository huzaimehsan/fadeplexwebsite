import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export default function NotFound() {
  return (
    <>
      <PageHead cover="faq" alt="Barber fastening a cape around a man's neck" size="tall" title="This page is not here"><p>The link may be old, or the address may have a typo.</p></PageHead>
      <div className="wrap pt-8 flex flex-col gap-3 pb-40 xs:flex-row">
        <Link href="/" className="btn btn-primary">Go to the home page</Link>
        <Link href="/services" className="btn btn-outline">Browse services</Link>
      </div>
    </>
  );
}
