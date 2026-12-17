import type { StaticImageData } from "next/image";
import arunika from "@/assets/landing/arunika-pinisi.webp";
import kala from "@/assets/landing/kala-roastery.webp";
import nala from "@/assets/landing/nala-psikolog.webp";
import pramana from "@/assets/landing/pramana-advokat.webp";
import rumahEkor from "@/assets/landing/rumah-ekor.webp";
import rumpun from "@/assets/landing/rumpun-teduh.webp";
import solene from "@/assets/landing/solene-roastery.webp";

/* The landing-page collection (/landing). Each site is a finished static build in public/landing/<slug>/, opened at
 * /landing/<slug>/index.html. Brands, people, prices and contacts are made up; the sites themselves are in Indonesian. */

export type TierId = "basic" | "advance" | "ultimate";

export type Tier = {
  id: TierId;
  name: string;
  tagline: string;
  line: string;
  stack: string[];
  bestFor: string;
  includes: string[];
};

export const tiers: Tier[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Clear, quick and cheap to run.",
    line: "Plain HTML, CSS and JavaScript over a few pages. No framework and no build step: it loads at once, hosts free on any static host, and anyone can edit it later.",
    stack: ["HTML", "CSS", "JavaScript"],
    bestFor: "A shop, café or practice that needs to be found, look trustworthy and take bookings.",
    includes: ["5–6 pages, each with its own title and description", "Phone-first layout", "Menu or services with prices", "Bookings and orders by form or WhatsApp"],
  },
  {
    id: "advance",
    name: "Advance",
    tagline: "Tools the visitor actually uses.",
    line: "A React app with the pieces that turn a visit into a lead: a mortgage calculator, a plot picker, a cart, a reservation form, and smooth motion throughout.",
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Framer Motion", "Lenis"],
    bestFor: "A business whose customers want to calculate, choose or order before they get in touch.",
    includes: ["Interactive tools built around the business", "Several views or pages in one app", "Motion that calms down for reduced-motion users", "Leads and orders sent straight to WhatsApp"],
  },
  {
    id: "ultimate",
    name: "Ultimate",
    tagline: "A story you scroll through.",
    line: "Cinematic, scroll-driven pages built with GSAP: a preloader, a custom cursor, pinned scenes and interactive set pieces that make a brand hard to forget.",
    stack: ["React", "TypeScript", "GSAP", "Lenis", "Tailwind", "Vite"],
    bestFor: "A brand that sells an experience or a cause: travel, premium services, campaigns.",
    includes: ["Scroll-driven storytelling with pinned scenes", "Preloader, custom cursor and art-directed type", "Interactive set pieces: maps, quizzes, guided forms", "Still readable on phones and with reduced motion"],
  },
];

export type LandingSite = {
  slug: string;
  tier: TierId;
  name: string;
  kind: string;
  place: string;
  line: string;
  features: string[];
  pages: string;
  shot: StaticImageData;
  alt: string;
};

export const landingSites: LandingSite[] = [
  {
    slug: "kala-roastery",
    tier: "basic",
    name: "Kala Roastery",
    kind: "Roastery & slow bar",
    place: "Senopati, Jakarta",
    line: "A small roastery that sells by the 200 g bag: the beans, how they're roasted, the bar and its menu.",
    features: ["Home, menu, craft, flavour guide and the space", "A cart that follows you from page to page", "Table booking form", "A guide to reading a coffee's taste"],
    pages: "5 pages",
    shot: kala,
    alt: "Kala Roastery home page: a dark hero with a pour-over being brewed and the line “Kopi yang kami sangrai sendiri”",
  },
  {
    slug: "nala-psikolog",
    tier: "basic",
    name: "Nala Praktik Psikologi",
    kind: "Psychology practice",
    place: "Kemang, Jakarta · online",
    line: "Two clinical psychologists, in person or by video call, with fees stated up front.",
    features: ["Services and fees, the psychologists, how they work", "Fixed prices and session lengths, said plainly", "Booking page that opens WhatsApp", "Calm, readable type for a sensitive subject"],
    pages: "6 pages",
    shot: nala,
    alt: "Nala Praktik Psikologi home page: a calm counselling room beside the headline about counselling in Kemang and by video call",
  },
  {
    slug: "rumpun-teduh",
    tier: "advance",
    name: "Rumpun Teduh Residence",
    kind: "Housing estate",
    place: "Sawangan, Depok",
    line: "Landed houses under old trees: pick a type, check the monthly instalment, choose a plot and book a visit.",
    features: ["Three house types with floor plans", "Mortgage calculator: price, down payment, term and rate, with a yearly chart", "Site plan: click a plot to see it and price its mortgage", "Visit booking sent to WhatsApp"],
    pages: "6 views",
    shot: rumpun,
    alt: "Rumpun Teduh Residence home page: a modern tropical house behind greenery, with a live monthly-instalment card",
  },
  {
    slug: "solene-roastery",
    tier: "advance",
    name: "Solène",
    kind: "Roastery, slow bar & bakery",
    place: "Kemang, Jakarta",
    line: "A café site that takes orders: a menu you flip through like a book, a pickup cart and table reservations.",
    features: ["Menu as a flip-through book: 16 pages, 66 items", "Order ahead for pickup, sent to WhatsApp", "Table reservation form", "Open or closed right now, from the opening hours"],
    pages: "7 pages",
    shot: solene,
    alt: "Solène home page: a barista pouring latte art, under the headline about Kemang Taman smelling of butter and fresh roast",
  },
  {
    slug: "arunika-pinisi",
    tier: "ultimate",
    name: "Arunika",
    kind: "Pinisi boat trip",
    place: "Labuan Bajo · Komodo",
    line: "Three days on a pinisi in Komodo National Park, told as a voyage from dawn at Padar to a night at sea.",
    features: ["Giant letters cut out of the sunrise; scroll flies through them", "Night map: the route draws itself as you scroll", "The boat and its cabins, deck by deck", "Booking with dates, sent to WhatsApp"],
    pages: "One long page",
    shot: arunika,
    alt: "Arunika home page: the words LABUAN BAJO in huge letters cut out of a sunrise photo on black",
  },
  {
    slug: "pramana-advokat",
    tier: "ultimate",
    name: "Pramana & Rekan",
    kind: "Law firm",
    place: "Jakarta · Surabaya",
    line: "A firm that promises one fixed team per case, told in black and white behind frosted glass.",
    features: ["Frosted-glass hero over the statue of Justice", "Case map: pick a situation, see the stages, deadlines and documents", "The form opens with that case type filled in", "Services, principles, process and articles"],
    pages: "One long page",
    shot: pramana,
    alt: "Pramana & Rekan home page: “Satu perkara, satu tim” in large type over a blurred statue of Justice",
  },
  {
    slug: "rumah-ekor",
    tier: "ultimate",
    name: "Rumah Ekor",
    kind: "Cat adoption shelter",
    place: "Yogyakarta",
    line: "Street cats waiting for a home, from a dark street at night to a lap at home.",
    features: ["Cat eyes in the dark that follow your cursor and blink", "Ink that spreads to reveal the street; a clock turned by scrolling", "Meet the cats waiting, with their stories", "Five-question readiness quiz with an honest answer"],
    pages: "One long page",
    shot: rumahEkor,
    alt: "Rumah Ekor home page: “Jangan beli. Jemput pulang.” beside a pair of glowing green cat eyes on black",
  },
];

export const siteUrl = (slug: string) => `/landing/${slug}/index.html`;
