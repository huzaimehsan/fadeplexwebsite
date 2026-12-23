import type { Metadata } from "next";
import Link from "next/link";
import { ClipButton } from "@/components/Clip";
import { ClipStrip } from "@/components/ClipStrip";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { FaqList } from "@/components/FaqList";
import { CheckIcon } from "@/components/Icons";
import { Phone } from "@/components/Phone";
import { StoreButtons } from "@/components/StoreButtons";
import { faqs, media, planGroups, setup } from "@/lib/content";

export const metadata: Metadata = {
  title: "For barbers, hairstylists and salon owners",
  description: "List your services on Fadeplex, show your work on video, approve booking requests and manage your week. For independent barbers and stylists, barbershops and salons.",
  alternates: { canonical: "/for-pros" },
};

const welcome = [
  { title: "Women who barber", body: "Your clips and reviews sit at the center of your profile, so clients choose you for the work you do." },
  { title: "Salon owners", body: "List your salon by name, with its address and map link, and set the services, prices and hours you offer." },
  { title: "Barbers, braiders and stylists", body: "Say whether you work with men, women or both, and meet the clients who are looking for exactly that." },
];

const salonTeam = [
  { title: "One salon profile", body: "Clients find the salon first, then choose the stylist who suits them." },
  { title: "A profile for each stylist", body: "Everyone keeps their own services, prices and portfolio." },
  { title: "Separate calendars", body: "Each stylist sets their own working hours and appointments." },
  { title: "One view for the owner", body: "The owner or a manager oversees the team and every booking from one account." },
];

const tools = [
  { screen: "B07_Booking_requests", alt: "Booking requests with Approve and Decline buttons", title: "You decide who is in your chair", body: "Each request shows the service, time and the client's note. Approve it or decline it. You are asked to respond within 24 hours." },
  { screen: "B11_Schedule_Week", alt: "Week view of a professional's schedule", title: "Your week at a glance", body: "See booked, free and closed time by day or week. Block out lunch or a personal hour, once or every working day." },
  { screen: "B13_My_videos_Barber", alt: "Video portfolio with six short clips", title: "Let the work speak", body: "Post up to 10 clips of 60 seconds or less. Clients can book you straight from the one that caught their eye." },
  { screen: "B18_My_reviews", alt: "Reviews screen with an average rating and written reviews", title: "Build a reputation you keep", body: "Reviews stay on your profile, next to the service each client booked." },
];

export default function ForPros() {
  return (
    <>
      <PageHead cover="pros" alt="Barber preparing a client in front of a lit mirror" title="Fill your chair with people who chose you" actions={<><a href="#plan" className="btn btn-primary">See the plans</a><a href="#setup" className="btn btn-outline">How to get listed</a></>}>
        <p>Fadeplex puts barbers, hairstylists, barbershops and salons in front of people searching nearby, and gives you the tools to run your bookings.</p>
      </PageHead>

      <section id="welcome" className="bg-black py-16 lg:py-28">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="relative pb-14 lg:pb-0">
            <Photo behind media={media.basin} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[5/4] rounded-[1.75rem] lg:mr-20" />
            <ClipButton className="top-4 left-4" />
            <Phone screen="12_Professional_profile" alt="A professional's profile as clients see it, with photo, services, prices, videos and reviews" sizes="240px" className="absolute! right-4 bottom-0 w-[34vw] max-w-[13rem] lg:right-0 lg:-bottom-12 lg:max-w-[15rem]" />
          </div>
          <div>
            <h2 className="title">Barbershops and salons, equally at home</h2>
            <dl className="mt-8 divide-y divide-line">
              {welcome.map((w) => (
                <div key={w.title} className="py-5 first:pt-0 last:pb-0">
                  <dt className="text-xl font-semibold lg:text-2xl">{w.title}</dt>
                  <dd className="mt-1.5 text-soft lg:text-lg">{w.body}</dd>
                </div>
              ))}
            </dl>
            <Link href="/women" className="btn btn-outline mt-9">See the page for women pros</Link>
          </div>
        </div>
      </section>

      <ClipStrip title="Made for the way you work" lead="Clients see your work before they see your chair. Show them what a visit with you looks like." items={[
        { tag: "Shave", media: media.shop },
        { tag: "Beard trim", media: media.trimmer },
        { tag: "The finish", media: media.brush },
        { tag: "Next client", media: media.cape },
      ]} />

      <section className="bg-black py-20 lg:py-32">
        <div className="wrap">
          <h2 className="title max-w-2xl">Run your day from your phone</h2>
          <ul tabIndex={0} aria-label="Tools for professionals" className="no-bar -mx-5 mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-px-5 px-5 pt-2 pb-4 lg:mx-0 lg:mt-16 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {tools.map((t, i) => (
              <li key={t.screen} className={`w-[66vw] max-w-[17rem] shrink-0 snap-start lg:w-auto lg:max-w-none ${i % 2 ? "lg:mt-20" : ""}`}>
                <Phone screen={t.screen} alt={t.alt} sizes="290px" className="lg:mx-auto lg:max-w-[17rem]" />
                <h3 className="mt-8 text-xl lg:text-2xl">{t.title}</h3>
                <p className="mt-2 text-soft">{t.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="setup" className="relative overflow-hidden bg-black py-20 lg:py-32">
        <div className="arc max-lg:hidden left-[30%] top-[16%] h-[150vh] w-[110%]" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="title">Get listed in four steps</h2>
            <p className="lead mt-5 max-w-lg">Choose I&rsquo;m a Barber / Stylist when you join, then the app walks you through your profile.</p>
            <ol className="mt-10">
              {setup.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-5 pb-8 last:pb-0">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-lime text-lg font-bold text-black">{i + 1}</span>
                  <div><h3 className="pt-1.5 text-xl lg:text-2xl">{s.title}</h3><p className="mt-1.5 max-w-md text-soft">{s.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <Phone screen="B01_About_you" alt="Profile setup screen, step 1 of 4, with photo, name and bio" sizes="320px" className="mx-auto w-[72vw] max-w-[20rem]" />
        </div>
      </section>

      <section id="salon-team" className="border-y border-line bg-card py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="title">One salon, every stylist</h2>
            <p className="lead mt-5 max-w-md">We are planning salon accounts, so an owner can bring the whole team onto Fadeplex together.</p>
            <p className="tag mt-6">Planned, details to be confirmed</p>
          </div>
          <dl className="grid content-start gap-x-10 gap-y-8 sm:grid-cols-2">
            {salonTeam.map((t) => (
              <div key={t.title}>
                <dt className="text-xl font-semibold lg:text-2xl">{t.title}</dt>
                <dd className="mt-1.5 text-soft">{t.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="plan" className="bg-black py-20 lg:py-32">
        <div className="wrap">
          <h2 className="title">A plan for every chair</h2>
          <p className="lead mt-5 max-w-xl">Subscribe to appear in customer search and receive booking requests. Every plan renews monthly, and you can cancel anytime.</p>
          <div className="mt-12 grid gap-14 xl:grid-cols-2 xl:gap-8">
            {planGroups.map((g) => (
              <div key={g.title} className="flex flex-col">
                <h3 className="text-2xl">{g.title}</h3>
                <p className="mt-1.5 text-soft">{g.intro}</p>
                <ul className="mt-6 grid grow gap-4 sm:grid-cols-2">
                  {g.plans.map((p) => (
                    <li key={p.name} className={`flex flex-col rounded-[1.75rem] border bg-card p-7 ${p.status === "approved" ? "border-lime" : "border-line"}`}>
                      <div className="flex min-h-8 items-center justify-between gap-3">
                        <h4 className={`text-xl font-semibold ${p.status === "approved" ? "text-lime" : ""}`}>{p.name}</h4>
                        {p.status === "proposed" && <span className="pending text-sm">Proposed</span>}
                      </div>
                      <p className="mt-3 text-4xl font-bold tracking-tight">{p.price}<span className="text-lg font-medium tracking-normal text-soft"> / month</span></p>
                      <p className="mt-2 min-h-12 leading-snug text-soft">{p.for}</p>
                      <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                        {p.features.map((f) => <li key={f} className="flex gap-2.5 leading-snug"><CheckIcon width={20} height={20} className="mt-px shrink-0 text-lime" />{f}</li>)}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xl text-soft">Plans marked Proposed are drafts. Their names, limits and prices may change before launch.</p>
            <Link href="/get-the-app" className="btn btn-primary">Get the app to join</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-black py-20 lg:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="title">Questions from pros</h2>
          <FaqList items={faqs.filter((f) => f.group === "For professionals")} />
        </div>
      </section>

      <section className="on-lime bg-lime py-16 text-black lg:py-24">
        <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="title max-w-2xl">Book, manage and grow your hair business</h2>
          <StoreButtons className="[&_span]:border-black [&_span]:bg-transparent [&_span]:text-black" />
        </div>
      </section>
    </>
  );
}
