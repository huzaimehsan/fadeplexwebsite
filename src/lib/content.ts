/** Copy that appears on more than one page. Each fact traces back to an approved app screen. */

/** `focus` is the CSS object-position that keeps the subject in frame when the photo is cropped. */
export type Media = { src: string; alt: string; focus?: string; /** Silent loop that plays over the still. */ video?: string };

export type Service = {
  id: string;
  name: string;
  short: string;
  detail: string;
  ask: string;
  media: Media;
};

/** Licensed stock photography of real people. Sources are listed in public/media/CREDITS.md. */
const photo = (name: string, alt: string, focus?: string): Media => ({ src: `/media/${name}.webp`, alt, focus });

/** Fadeplex's own clips. Each has a still with the same name, which is the clip's first frame. */
const clip = (name: string, alt: string, focus?: string): Media => ({ src: `/media/video/${name}.webp`, video: `/media/video/${name}.mp4`, alt, focus });

export const media = {
  haircut: clip("scissors", "Hands cutting a woman's long blonde hair with scissors", "50% 60%"),
  fade: clip("fade-cut", "Smiling man having the side of his hair faded with clippers", "45% 40%"),
  beard: clip("razor", "Barber shaping a man's beard with a straight razor"),
  bob: clip("haircut", "Woman seeing her new curled bob as the stylist takes off the cape", "40% 60%"),
  scissorCut: clip("scissor-cut", "Barber in a hat and waistcoat finishing a man's haircut", "60% 40%"),
  bigBeard: clip("big-beard", "Man with a full ginger beard having his sideburns trimmed", "60% 50%"),
  coils: clip("coils", "Stylist with pink hair working on a man's natural curls", "45% 30%"),
  smoothBob: clip("smooth-bob", "Stylist brushing a woman's smooth blonde bob", "50% 30%"),
  curling: clip("curling", "Stylist with a curling iron working on a client's hair in a blue room", "60% 40%"),
  owner: clip("owner", "Woman in a work shirt smiling in her salon", "55% 45%"),
  basin: clip("basin", "Stylist caring for a client at the wash basin of a bright salon"),
  shop: clip("shop", "Barber shaving a client in a busy, colorful barbershop"),
  trimmer: clip("trimmer", "Barber in glasses trimming a client's beard"),
  brush: clip("brush", "Barber brushing down an older man after his cut"),
  cape: clip("cape", "Barber folding a black cape over the chair"),
  trim: clip("trim", "Stylist trimming the ends of a woman's long hair"),
  wash: clip("wash", "Stylist washing a woman's hair at the basin"),
  color: clip("color", "Laughing woman having color brushed into her hair"),
  roundBrush: clip("round-brush", "Hands drying hair over a round brush in a dark salon"),
  dryer: clip("dryer", "Woman reading while she waits under a treatment cap in the salon"),
  longHair: clip("long-hair", "Side view of a woman with very long straight hair being combed in front of a glowing ring", "60% 40%"),
  blowout: clip("blowout", "Stylist lifting a client's dark hair while blow-drying it"),
  naturalCurls: clip("natural-curls", "Woman fluffing her natural curls in the salon mirror", "30% 35%"),
  flatIron: clip("flat-iron", "Man in a work apron straightening a woman's long black hair with a flat iron", "60% 30%"),
  lineUp: photo("line-up", "Barber edging the hairline of a man with a high top", "50% 25%"),
  kids: photo("kids", "Barber combing and trimming a young boy's hair", "60% 60%"),
  braiding: photo("braiding", "Two women braiding cornrows into another woman's hair", "58% 50%"),
  design: photo("clipper-part", "Clippers shaping a clean, curved part into a man's short dark hair", "50% 50%"),
  womanBarber: photo("woman-barber", "Woman barber cutting a man's hair with clippers and a comb", "35% 50%"),
  parting: photo("parting", "Hands parting dark hair into squares for box braids", "50% 60%"),
} satisfies Record<string, Media>;

export const services: Service[] = [
  {
    id: "haircut",
    name: "Haircut",
    short: "Search by cut, then compare who does it near you, what they charge and how long it takes.",
    detail:
      "Start here if you know you need a cut but not who should do it. Filter by haircut, add your date and budget, and compare the professionals who fit.",
    ask: "Bring a photo or a clip you liked, and say how long you want to go between visits.",
    media: media.haircut,
  },
  {
    id: "fade",
    name: "Fade",
    short: "Skin fades, low tapers, mid fades and burst fades, blended up to any length on top.",
    detail:
      "Hair that gets shorter as it moves down the head, blended so there is no visible line. A skin fade finishes at bare skin. A taper keeps more length and only tightens the edges.",
    ask: "Name the height you want, low or mid, and how much length to keep on top.",
    media: media.fade,
  },
  {
    id: "beard",
    name: "Beard",
    short: "Beard shape-ups and sculpts with a razor line, often booked together with a taper.",
    detail:
      "Shape, length and edges. Many professionals pair a low or mid taper with a full beard shape-up, so one appointment covers both.",
    ask: "Say where you want the cheek line, and whether you are growing it out or keeping it tight.",
    media: media.beard,
  },
  {
    id: "line-up",
    name: "Line up",
    short: "A quick edge-up of the hairline, temples and neck to keep a cut looking new.",
    detail:
      "A short appointment that sharpens the hairline, temples and neck without changing the cut itself.",
    ask: "Ask for your natural hairline to be followed if you do not want it pushed back.",
    media: media.lineUp,
  },
  {
    id: "kids",
    name: "Kids",
    short: "Cuts for children 12 and under, from professionals who list them.",
    detail:
      "Not everyone cuts children's hair. Filter for kids and you only see the professionals who have chosen to offer it.",
    ask: "Add a note with your request if your child is nervous or it is their first cut.",
    media: media.kids,
  },
  {
    id: "braids",
    name: "Braids",
    short: "Filter for braids and watch a stylist's work before you ask for a time.",
    detail:
      "Braiding is detailed work, so look at the video portfolio first. Check the parting and the finish, then choose the person whose style matches yours.",
    ask: "Mention your current length and texture in the note, so your stylist can plan the time.",
    media: media.braiding,
  },
  {
    id: "design",
    name: "Design or part",
    short: "A hard part or a freestyle design, added on to any cut.",
    detail:
      "A clean shaved part or a freestyle pattern. Professionals who offer it list it as an add-on, so you can include it with your cut.",
    ask: "Show a reference. Designs are easiest to agree on when you can both see one.",
    media: media.design,
  },
];

export const setup = [
  { title: "About you", body: "Your photo, name, a short bio, and whether you work with men, women or both." },
  { title: "Shop details", body: "Shop name, address and Google Maps link, so clients can find the door." },
  { title: "Services and prices", body: "Your own menu, with a price and length for each service." },
  { title: "Working hours", body: "The days and times you take bookings, set separately for each day." },
];

export type Step = { title: string; body: string; screen: string; alt: string };

export const customerSteps: Step[] = [
  {
    title: "Search your way",
    body: "Look up a barber or shop by name, or set your location, service, date, time of day and budget.",
    screen: "10_Search_filters",
    alt: "Fadeplex search screen with filters for location, service type, date, time of day and price range",
  },
  {
    title: "See who is nearby",
    body: "Compare professionals side by side. Each result shows the shop, rating, starting price and distance.",
    screen: "11_Search_results",
    alt: "Fadeplex results list showing professionals with shop name, rating, starting price and distance",
  },
  {
    title: "Check the details",
    body: "Open a profile for reviews and a video portfolio, then read the full menu: what is included, how long it takes and what it costs.",
    screen: "13_Services",
    alt: "Fadeplex services list with a description, length and price for each service",
  },
  {
    title: "Pick your time",
    body: "Choose a service, then a day and an open slot that suits you.",
    screen: "16_Pick_a_date",
    alt: "Fadeplex booking screen with a calendar and available times",
  },
  {
    title: "Send the request",
    body: "Your professional approves it, and the app lets you know. Until then it shows as pending. You pay at the shop.",
    screen: "18_Request_sent",
    alt: "Fadeplex confirmation screen reading Request sent, with the status Pending approval",
  },
];

export const faqs: { q: string; a: string; group: "Booking" | "The app" | "For professionals" }[] = [
  {
    group: "The app",
    q: "What is Fadeplex?",
    a: "Fadeplex is an app for finding and booking barbers, hairstylists and grooming professionals. You search nearby, look through profiles and video portfolios, and send a booking request.",
  },
  {
    group: "The app",
    q: "When can I download Fadeplex?",
    a: "The app is still being built. The download links will appear on the Get the app page as soon as it is live.",
  },
  {
    group: "The app",
    q: "Is Fadeplex for men or women?",
    a: "Both. Professionals say who they work with when they set up their profile, and you can search for anything from fades and beards to braids.",
  },
  {
    group: "Booking",
    q: "Is my appointment confirmed as soon as I book?",
    a: "Not immediately. You send a request, and it stays pending until the professional approves it. You can follow the status under My Bookings.",
  },
  {
    group: "Booking",
    q: "What happens if my request is declined?",
    a: "The booking is marked as declined, and you can pick another time from the same place in the app.",
  },
  {
    group: "Booking",
    q: "How do I pay?",
    a: "You pay at the shop. The price of the service is shown before you send your request.",
  },
  {
    group: "Booking",
    q: "Who sets the prices?",
    a: "Each professional sets their own services, prices and appointment lengths. You see them on the profile, and you can filter your search by price range.",
  },
  {
    group: "Booking",
    q: "Can I tell my barber or stylist what I want in advance?",
    a: "Yes. You can add a note to your request and send messages in the app.",
  },
  {
    group: "The app",
    q: "Can I see someone's work before I book?",
    a: "Yes. Professionals can post short clips to a video portfolio, and you can book straight from a clip you like. Profiles also show reviews.",
  },
  {
    group: "The app",
    q: "Can I book for a child?",
    a: "Yes. Use the Kids filter to find professionals who offer cuts for children 12 and under.",
  },
  {
    group: "For professionals",
    q: "How do I get listed?",
    a: "Choose I'm a Barber / Stylist when you join, set up your profile, shop details, services and working hours, then subscribe to go live in customer search.",
  },
  {
    group: "For professionals",
    q: "Can I join as a salon owner?",
    a: "Yes. Barbershops and salons are equally welcome. You set up your profile with your salon's name, address and Google Maps link, along with your services, prices and hours.",
  },
  {
    group: "For professionals",
    q: "Can one salon account list several stylists?",
    a: "That is how we plan it. One salon profile would hold the whole team, and each stylist would have their own profile, services, prices, hours, portfolio and calendar. The owner or manager would oversee every booking from one account. We will confirm the details before launch.",
  },
  {
    group: "For professionals",
    q: "What does it cost to be listed?",
    a: "Barber Pro is $35 a month. It renews monthly and you can cancel anytime in Settings. We are also proposing a smaller Starter plan and two salon plans, and their prices may change before launch.",
  },
  {
    group: "For professionals",
    q: "Do I have to accept every request?",
    a: "No. You approve or decline each one, and you are asked to respond within 24 hours. You can also block time so nobody can book it.",
  },
];

export type Plan = {
  name: string;
  price: string;
  for: string;
  features: string[];
  /** "approved" comes from app screen B05. "proposed" is a draft for Fadeplex to confirm. */
  status: "approved" | "proposed";
};

/** Shown on /for-pros. Change `status` to "approved" to remove the Proposed tag. */
export const planGroups: { title: string; intro: string; plans: Plan[] }[] = [
  {
    title: "For one professional",
    intro: "Barbers, braiders and stylists who run their own chair.",
    plans: [
      {
        name: "Starter",
        price: "$19",
        for: "New to the chair, or booking part time",
        status: "proposed",
        features: ["Listed in customer search and maps", "Up to 15 booking requests a month", "Video portfolio, up to 3 clips", "Messaging with clients", "Reviews on your profile"],
      },
      {
        name: "Barber Pro",
        price: "$35",
        for: "A full book and a growing name",
        status: "approved",
        features: ["Listed in customer search and maps", "Unlimited booking requests", "Video portfolio, up to 10 clips", "Messaging with clients", "Reviews and profile stats"],
      },
    ],
  },
  {
    title: "For a salon or barbershop",
    intro: "Owners and managers with a team, under one salon profile.",
    plans: [
      {
        name: "Salon",
        price: "$99",
        for: "A small team, up to 5 stylists",
        status: "proposed",
        features: ["One salon profile for the whole team", "Everything in Barber Pro for each stylist", "Own services, prices and hours per stylist", "One view of every booking"],
      },
      {
        name: "Salon Plus",
        price: "$199",
        for: "A larger floor, up to 15 stylists",
        status: "proposed",
        features: ["Everything in Salon", "Up to 15 stylists", "Access for a salon manager", "Stats for the salon and each stylist"],
      },
    ],
  },
];
