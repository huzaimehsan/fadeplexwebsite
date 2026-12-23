import { Phone } from "./Phone";

const items = [
  { screen: "23_My_Bookings_Upcoming", alt: "My Bookings screen with pending, confirmed and declined requests", title: "Follow every request", body: "Pending, confirmed or declined. If a time falls through, pick another from the same screen." },
  { screen: "28_Messages", alt: "Messages screen listing conversations with professionals", title: "Talk it through", body: "Message your barber or stylist about the cut, the time or a photo you want to match." },
  { screen: "25_Rate_your_cut", alt: "Rate your cut screen with a star rating and written review", title: "Leave an honest review", body: "Rate the visit when it is done. Your review helps the next person choose." },
];

export function AfterBooking() {
  return (
    <section className="relative overflow-hidden bg-black py-20 lg:py-32">
      <div className="arc -left-[70%] top-[30%] h-[160vh] w-[260%] lg:-left-[20%] lg:top-[34%] lg:w-[140%] opacity-80" aria-hidden="true" />
      <div className="wrap relative">
        <h2 className="title max-w-3xl">Keep it all in one place</h2>
        <ul className="mt-12 grid gap-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          {items.map((it, i) => (
            <li key={it.screen} className={`grid grid-cols-[9.5rem_1fr] items-center gap-6 sm:block ${i === 1 ? "lg:mt-20" : ""} ${i === 2 ? "sm:max-lg:col-span-2 sm:max-lg:mx-auto sm:max-lg:w-1/2" : ""}`}>
              <Phone screen={it.screen} alt={it.alt} sizes="(min-width: 640px) 320px, 160px" className="mx-auto w-full max-w-[19rem]" />
              <div className="sm:mx-auto sm:mt-8 sm:max-w-[19rem]">
                <h3 className="text-xl lg:text-2xl">{it.title}</h3>
                <p className="mt-2 text-soft">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
