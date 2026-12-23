import type { Metadata } from "next";
import Link from "next/link";
import { ClipStrip } from "@/components/ClipStrip";
import { FaqList } from "@/components/FaqList";
import { GetTheApp } from "@/components/GetTheApp";
import { CheckIcon, ScissorsIcon } from "@/components/Icons";
import { PageHead } from "@/components/PageHead";
import { Phone } from "@/components/Phone";
import { Photo } from "@/components/Photo";
import { faqs, media, setup } from "@/lib/content";

export const metadata: Metadata = {
  title: "For women barbers, stylists, braiders and salon owners",
  description: "How women who cut, braid, style and run salons can join Fadeplex, get found by people nearby and take bookings on their own terms.",
  alternates: { canonical: "/women" },
};

const roles = [
  { media: media.womanBarber, title: "Barbers", body: "List fades, line ups and beard work, and let your clips show the finish. Clients choose from your work and your reviews." },
  { media: media.parting, title: "Braiders", body: "Clients can filter for braids. Give each style its own price and length, so a long appointment is booked as one." },
  { media: media.curling, title: "Hairstylists", body: "Set out your full menu, from a trim to a style, and say what each one includes before anyone sits down." },
  { media: media.owner, title: "Salon owners", body: "Put your salon on the map with its name, address and directions. Accounts for a full team of stylists are planned." },
];

/** Copies of the approved screens with women in the sample data. The layout is unchanged. */
const path = [
  { screen: "women_Search_results", alt: "Search results showing professionals with shop name, rating, starting price and distance", title: "They find you nearby", body: "People search by service, date, time and budget. You show up with your shop, rating, starting price and distance." },
  { screen: "women_My_videos", alt: "Video portfolio with six short clips", title: "They see your work", body: "Post up to 10 clips of 60 seconds or less. Someone who likes a clip can book you straight from it." },
  { screen: "women_Booking_requests", alt: "Booking requests with Approve and Decline buttons", title: "You say yes", body: "Each request comes with the service, the time and a note. You approve it, and the client pays you at the shop." },
  { screen: "women_My_reviews", alt: "Reviews screen with an average rating and written reviews", title: "They tell others", body: "After the visit, clients can rate it. Reviews stay on your profile for the next person to read." },
];

const control = [
  "Choose to work with women, men or both",
  "Approve or decline every request",
  "Set your own services, prices and appointment lengths",
  "Set different hours for each day",
  "Block time for lunch, training or a day off",
  "Message a client before the visit",
];

const firstWeek = [
  { title: "Post the work you want more of", body: "If you want more knotless braids or more fades, make those your first clips." },
  { title: "Finish every part of your profile", body: "A clear photo, a short bio and a full price list answer most questions before they are asked." },
  { title: "Open the hours people can make", body: "If you can, add an evening or a Saturday. Clients search by the time they are free." },
  { title: "Ask for the review", body: "When a client loves the result, ask them to rate the visit in the app before they leave." },
];

export default function Women() {
  return (
    <>
      <PageHead cover="women" alt="Stylist in a work apron smiling at her client" title="Get booked for the work you love" actions={<><a href="#join" className="btn btn-primary"><ScissorsIcon />How to join</a><a href="#clients" className="btn btn-outline">How you get clients</a></>}>
        <p>For women who barber, braid, style and run salons. Fadeplex puts your work in front of people nearby, and you decide who you take on.</p>
      </PageHead>

      <section className="bg-black py-20 lg:py-32">
        <div className="wrap">
          <h2 className="title max-w-3xl">There is a place here for what you do</h2>
          <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
            {roles.map((r, i) => (
              <li key={r.title} className={i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
                <Photo media={r.media} sizes="(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw" className="aspect-[5/4] rounded-[1.75rem] lg:aspect-auto lg:h-[27rem]" />
                <h3 className="mt-6 text-2xl lg:text-3xl">{r.title}</h3>
                <p className="mt-2 max-w-md text-soft lg:text-lg">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClipStrip title="Every service gets its moment" lead="A short clip says more than a price list. Post the services you want to be known for." items={[
        { tag: "Trim", media: media.trim },
        { tag: "Wash", media: media.wash },
        { tag: "Color", media: media.color },
        { tag: "Blow-dry", media: media.roundBrush },
      ]} />

      <section id="clients" className="relative overflow-hidden bg-black py-20 lg:py-32">
        <div className="arc top-[34%] left-[10%] h-[140vh] w-[150vw] max-lg:hidden" aria-hidden="true" />
        <div className="wrap relative">
          <h2 className="title max-w-2xl">How clients get to your chair</h2>
          <ol tabIndex={0} aria-label="How clients get to your chair" className="no-bar -mx-5 mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-px-5 px-5 pt-2 pb-4 lg:mx-0 lg:mt-16 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
            {path.map((p, i) => (
              <li key={p.screen} className="w-[66vw] max-w-[17rem] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <Phone screen={p.screen} alt={p.alt} sizes="290px" className="lg:mx-auto lg:max-w-[17rem]" />
                <h3 className="mt-8 text-xl lg:text-2xl"><span className="text-lime">{i + 1}.</span> {p.title}</h3>
                <p className="mt-2 text-soft">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-card py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="title">You stay in charge</h2>
            <p className="lead mt-5 max-w-md">Nobody lands in your calendar without your approval, so you can build the client list you want.</p>
          </div>
          <ul className="grid content-start gap-x-10 gap-y-5 sm:grid-cols-2">
            {control.map((c) => (
              <li key={c} className="flex gap-3 text-lg leading-snug"><CheckIcon width={24} height={24} className="mt-px shrink-0 text-lime" />{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="join" className="bg-black py-20 lg:py-32">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="title">Join in four steps</h2>
            <p className="lead mt-5 max-w-lg">Choose I&rsquo;m a Barber / Stylist when you sign up. It is the same start for one chair or a whole salon.</p>
            <ol className="mt-10">
              {setup.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-5 pb-8 last:pb-0">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-lime text-lg font-bold text-black">{i + 1}</span>
                  <div><h3 className="pt-1.5 text-xl lg:text-2xl">{s.title}</h3><p className="mt-1.5 max-w-md text-soft">{s.body}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-3 xs:flex-row">
              <Link href="/get-the-app" className="btn btn-primary">Get the app</Link>
              <Link href="/for-pros#plan" className="btn btn-outline">See the plans</Link>
            </div>
          </div>
          <Phone screen="women_About_you" alt="Profile setup screen, step 1 of 4, with photo, name and bio" sizes="320px" className="mx-auto w-[72vw] max-w-[20rem]" />
        </div>
      </section>

      <section className="border-t border-line bg-black py-20 lg:py-32">
        <div className="wrap">
          <h2 className="title max-w-2xl">Win your first bookings</h2>
          <dl className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-cols-2">
            {firstWeek.map((f) => (
              <div key={f.title} className="border-t border-line py-7">
                <dt className="text-xl font-semibold lg:text-2xl">{f.title}</dt>
                <dd className="mt-2 max-w-lg text-soft lg:text-lg">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line bg-black py-20 lg:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="title">Good to know</h2>
          <FaqList items={faqs.filter((f) => f.group === "For professionals")} />
        </div>
      </section>
      <GetTheApp />
    </>
  );
}
