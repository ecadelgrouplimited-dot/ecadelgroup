import type { ScenePlace } from "@/components/story/Skyline";
import type { RealityId } from "./realities";

/** A buyer's guide for one sector. Add one only where client work proves we know the field. */
export type SectorGuide = {
  slug: string; name: string; place: ScenePlace; reality: RealityId;
  headline: string; intro: string;
  losses: { heading: string; items: { title: string; text: string }[] };
  ask: { question: string; why: string }[];
  projects: string[]; service: string;
  faqs: { question: string; answer: string }[];
  callToAction: { heading: string; text: string; subject: string };
  seo: { title: string; description: string };
};

export const sectors: SectorGuide[] = [
  {
    slug: "hotels", name: "Hotels and lodges", place: "hotel", reality: "power",
    headline: "Choosing a system for your hotel",
    intro: "A short guide for owners and managers, written from the work of building one hotel’s whole system in Kapchorwa. Use it with any supplier, not only with us.",
    losses: { heading: "Where hotels lose money quietly", items: [
      { title: "Between the bar and the bill", text: "A drink served and never charged to the room." },
      { title: "Between the store and the kitchen", text: "Stock that leaves without a record of who took it." },
      { title: "Between booking and arrival", text: "The same room promised twice, or held for a guest who never paid." },
      { title: "Between the hotel and the owner", text: "A daily report that depends on someone remembering to send it." },
    ] },
    ask: [
      { question: "What still works when the internet goes?", why: "Ask them to switch it off while you watch. Reception, the till and the kitchen should carry on." },
      { question: "Does every sale reach the guest’s bill by itself?", why: "If staff copy charges from one book to another, some will be lost." },
      { question: "Can one bill take shillings, dollars, cash and Mobile Money?", why: "Your guests will use all four, sometimes on the same stay." },
      { question: "Who can change a price or cancel a sale?", why: "It should be a named person, with a record the owner can read." },
      { question: "What will I see each evening without asking?", why: "Income, occupancy and anything unusual, sent to your phone or email." },
      { question: "Who owns the guest list and the records?", why: "The answer should be you, with a way to take them out." },
    ],
    projects: ["reberon-hotel"], service: "hotel-management-system",
    faqs: [
      { question: "Is this only for large hotels?", answer: "No. Reberon has twenty rooms. A guest house can start with bookings and billing, then add the restaurant and stores." },
      { question: "Can we keep our present website?", answer: "Usually, yes. We can connect bookings to it, or build a new one if it holds you back." },
    ],
    callToAction: { heading: "See it with your own rooms", text: "Tell us how many rooms you have and what you use today. We’ll show you how a day would run.", subject: "Hotel system" },
    seo: { title: "How to choose a hotel system in Uganda: a guide for owners", description: "Where hotels lose money, and six questions to ask any hotel software supplier in Uganda, including what works when the internet goes." },
  },
  {
    slug: "transport", name: "Transport and haulage", place: "depot", reality: "rain",
    headline: "Choosing a system for your fleet",
    intro: "A short guide for people who run vehicles and drivers, written from the work of building FLEETS.HQ for a licensed UK haulier.",
    losses: { heading: "Where fleets get caught out", items: [
      { title: "The date nobody was watching", text: "A licence, inspection or permit that ran out on a working day." },
      { title: "The defect that was only spoken about", text: "A driver mentioned it. Nobody wrote it down, and the vehicle went out again." },
      { title: "The delivery nobody can prove", text: "The customer says it never came, and the paper is in a cab somewhere." },
      { title: "The audit", text: "Days spent collecting documents that should have been in one place." },
    ] },
    ask: [
      { question: "What warns me before a document expires, and how early?", why: "A list of dates is not enough. Someone has to be told in time to act." },
      { question: "Can a driver use it with no signal?", why: "Checks and deliveries happen in yards and on roads where the network is weak." },
      { question: "What happens after a defect is reported?", why: "You should see who reviewed it, what was done, and when the vehicle was cleared." },
      { question: "Can it stop an unqualified driver being given a job?", why: "Planning and compliance should read from the same records." },
      { question: "How long does it take to answer an inspector?", why: "Ask them to produce the evidence for one vehicle while you wait." },
      { question: "Will it follow the rules of my country?", why: "UK rules and Ugandan rules are different. The system should be set up for yours." },
    ],
    projects: ["fleets-hq", "256-logistics"], service: "transport-and-logistics",
    faqs: [
      { question: "Do you work with small operators?", answer: "Yes. A few vehicles and one person’s memory is where most problems start." },
      { question: "Can it use the trackers we already have?", answer: "Often. It depends on whether the tracker’s supplier lets other systems read its data. We check that before quoting." },
    ],
    callToAction: { heading: "Which date worries you most?", text: "Tell us how many vehicles and drivers you have, and what you track today.", subject: "Fleet system" },
    seo: { title: "How to choose a fleet management system: a guide for operators", description: "Where fleets get caught out, and six questions to ask any transport software supplier about compliance, defects, proof of delivery and working offline." },
  },
  {
    slug: "security", name: "Security companies", place: "mast", reality: "network",
    headline: "Winning clients for a security company",
    intro: "A short guide for people who sell protection, written from the work of building the Neptune Guards website and admin panel in Kampala.",
    losses: { heading: "Why good companies lose the contract", items: [
      { title: "The buyer can’t check you", text: "Licence, training and vetting are explained on the phone, if at all." },
      { title: "The price is a mystery", text: "Buyers call three companies. The one that answers clearly is remembered." },
      { title: "The enquiry goes cold", text: "It arrives in one person’s WhatsApp while they are asleep after a night shift." },
      { title: "The client can’t see the work", text: "Guards are on post all night, and nobody can show it." },
    ] },
    ask: [
      { question: "Can a buyer check our standards without calling?", why: "Selection, training and supervision should be written where a procurement team can read them." },
      { question: "Can we publish prices, and change them ourselves?", why: "You shouldn’t need a developer to change a rate." },
      { question: "Where does each enquiry go, and who is answering it?", why: "One inbox, a named person, and a record of what was said." },
      { question: "Who can see applicants’ documents?", why: "CVs and identity papers should open only for signed-in staff." },
      { question: "What does the site do at night?", why: "That is when many people need you. A call button should always be in reach." },
      { question: "Can it grow into operations?", why: "Rosters, patrol records and client reports can follow once enquiries are in order." },
    ],
    projects: ["neptune-guards"], service: "business-management-systems",
    faqs: [
      { question: "Can you build guard rosters and patrol records too?", answer: "Yes. We can design a system for rosters, patrols, incidents and client reports around the way your company works." },
      { question: "Can we start with only the website?", answer: "Yes. It’s a good first step, because it brings in the enquiries that pay for the rest." },
    ],
    callToAction: { heading: "What do buyers ask you first?", text: "Send us the three questions you hear most. We’ll show you a page that answers them.", subject: "Security company website and system" },
    seo: { title: "Websites and systems for security companies in Uganda", description: "Why good security companies lose contracts, and six questions to ask before you pay for a website or guard management system in Uganda." },
  },
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug);
export const sectorForProject = (slug: string) => sectors.find((s) => s.projects.includes(slug));
export const sectorForService = (slug: string) => sectors.find((s) => s.service === slug && s.slug !== "security");
