import type { ScenePlace } from "@/components/story/Skyline";

/**
 * What is true here, and what our systems do about it.
 * The home page moves through these. Each one also recolours the page it is on:
 * see "Realities" in app/globals.css. To add one, add it here, give it colours there,
 * and draw its effect in components/story/Weather.tsx.
 */
export const realityIds = ["power", "network", "rain", "money", "language"] as const;
export type RealityId = (typeof realityIds)[number];

export type Reality = {
  id: RealityId;
  /** Name on the scene's tab. */
  tab: string;
  headline: string;
  text: string;
  /** What each place does while this is happening. */
  places: { name: string; text: string }[];
};

export const realities: Reality[] = [
  {
    id: "power",
    tab: "Blackout",
    headline: "If it can’t survive a blackout, it isn’t made for Africa",
    text: "The power goes, often without warning. Work saved on the device carries on from a battery.",
    places: [
      { name: "The clinic", text: "Still seeing patients. Their records open without internet." },
      { name: "The shop", text: "Still selling. Each sale is saved on the phone." },
      { name: "The hotel", text: "Still checking in. The till and front desk carry on." },
      { name: "The depot", text: "Still loading. Delivery notes wait on the driver’s phone." },
    ],
  },
  {
    id: "network",
    tab: "No signal",
    headline: "If it needs a signal to work, it wasn’t made for here",
    text: "The network drops, and data costs money. Our systems work without it, then send only what changed.",
    places: [
      { name: "The clinic", text: "Today’s visits are written down, and sent when the signal returns." },
      { name: "The shop", text: "The stock count stays right, with nothing to load." },
      { name: "The hotel", text: "Reception and the kitchen still talk to each other inside the building." },
      { name: "The depot", text: "The route is already on the driver’s phone." },
    ],
  },
  {
    id: "rain",
    tab: "Rain and bad roads",
    headline: "If it can’t cope with a flooded road, it won’t last the season",
    text: "One storm changes every plan. Our systems expect that, and tell the people who need to know.",
    places: [
      { name: "The clinic", text: "Missed appointments are moved, and patients get a text message." },
      { name: "The shop", text: "The late delivery is marked, and the reorder adjusts." },
      { name: "The hotel", text: "The guest arrives at midnight. The room is still held." },
      { name: "The depot", text: "The driver reports the road, and the next lorry takes another." },
    ],
  },
  {
    id: "money",
    tab: "Mobile Money and cash",
    headline: "If it only takes cards, it turns most people away",
    text: "People pay by phone and with cash, often a little at a time. We build for that from the first day.",
    places: [
      { name: "The clinic", text: "A family pays in three parts. The balance is always clear." },
      { name: "The shop", text: "Mobile Money and cash end up in one set of books." },
      { name: "The hotel", text: "Shillings and dollars go on the same bill." },
      { name: "The depot", text: "The driver’s fuel cash is counted against the trip." },
    ],
  },
  {
    id: "language",
    tab: "Many languages",
    headline: "If it speaks one language, it leaves people out",
    text: "A single street can speak five. We use plain words and pictures, and add the languages your people use.",
    places: [
      { name: "The clinic", text: "The nurse reads English. The reminder arrives in Luganda." },
      { name: "The shop", text: "Pictures and colours, for staff who don’t read much." },
      { name: "The hotel", text: "The guest reads the menu in French. The kitchen sees English." },
      { name: "The depot", text: "Drivers from three countries follow the same steps." },
    ],
  },
];

/** The reality each part of the street stands for, used by inner pages. */
export const placeReality: Record<ScenePlace, RealityId> = {
  school: "language", clinic: "power", shop: "money", hotel: "power", depot: "rain", mast: "network",
};
