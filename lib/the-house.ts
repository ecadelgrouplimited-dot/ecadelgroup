import type { Picture } from "./projects/types";

/**
 * Everything the page about The House says.
 * Source: the manuals in the-house-hms/apps/admin/public/manuals (version 1.0.36) and docs/FEATURES.md there.
 * Claim only what those say exists. All pictures show Demo Lodge, a made-up business.
 */
const pic = (file: string, alt: string, height: number, phone = false, width = 1800): Picture => ({
  src: `/assets/house/${file}.webp`, alt, width, height, kind: phone ? "phone" : "screen",
});

export const HOUSE = {
  path: "/platforms/the-house-hms",
  name: "The House HMS",
  overview: "https://thehouse.ecadelgroup.com/the-house-overview.pdf",
  updated: "2026-12-28",
} as const;

export const ownerBrief = pic("owner-brief", "The Owner Brief: rooms sold tonight, money collected today, money owed, and what needs the owner’s attention", 1125);

export const beforeAfter = [
  { before: "Reception, bar and store each keep their own records.", after: "Everybody works in one system, each with their own screen." },
  { before: "A drink is forgotten, and the guest has already left.", after: "The drink is on the room bill the moment it is ordered." },
  { before: "You learn what you earned when somebody adds it up.", after: "You see today’s money today." },
  { before: "The internet goes, and so does the work.", after: "You go on selling. It catches up later." },
];

export type ScreenStep = { title: string; text: string; picture: Picture };

export const story: ScreenStep[] = [
  { title: "Aisha books on your website", text: "She sees real prices and rooms that are really free. Hers comes off sale at once. You set the prices on one calendar, and the website follows.", picture: pic("rates", "The rates calendar: each row is a room type, each square a night with the rooms free and the price", 1023) },
  { title: "Reception checks her in", text: "Her booking is waiting. The screen shows which rooms are clean, takes the payment and keeps her ID number encrypted.", picture: pic("check-in", "Checking a guest in: choose a clean room, take the money, write down the ID", 1440, false, 870) },
  { title: "She orders at the bar", text: "The waiter puts it on her room with one press. The order appears on the bar’s screen, and the stock goes down.", picture: pic("till", "The till: drinks with prices on the left, the open bill on the right with a button to charge it to a room", 961) },
  { title: "She checks out", text: "The bill is already complete. She pays by mobile money, cash or card, and gets a numbered receipt that anybody can check is genuine.", picture: pic("check-out", "A room bill at check-out, with nights, coffee and dinner listed, what was paid and what is left", 1310, false, 870) },
  { title: "Her room is cleaned", text: "It is already on the cleaner’s phone. When they press Mark Clean, reception knows.", picture: pic("housekeeping", "Housekeeping on a phone, with the rooms given to one cleaner", 1248, true, 624) },
  { title: "You see it all", text: "Room, drink, payment and cost are in your figures, wherever you are. Nobody wrote anything down twice.", picture: ownerBrief },
];

/** From the staff and payroll guide. Pictures are of Demo Lodge. */
export const team: ScreenStep[] = [
  { title: "Who is at work", text: "The roster shows who should be in, who has arrived, who is late and who has the day off.", picture: pic("team", "The roster: a list of staff with their shift, when they came in and whether they are late", 1200, false, 1920) },
  { title: "Payday", text: "Pay is worked out from each person’s record, with the rules for Uganda, Kenya or Tanzania built in. You check it before anybody is paid.", picture: pic("payroll", "The payroll list, with each person’s pay, deductions and what they take home", 1200, false, 1920) },
  { title: "Your first screen", text: "The clock, a search box, and a short list of what needs you now.", picture: pic("home", "The home screen of The House, with the time, a search box and a list of what needs attention", 1200, false, 1920) },
  { title: "At night", text: "The same screen, dark, for the night shift.", picture: pic("home-night", "The home screen of The House in its dark theme", 1200, false, 1920) },
];

export const roles: ScreenStep[] = [
  { title: "Front desk", text: "Who arrives, who stays, who leaves, and which rooms are ready. Walk-ins, room moves and late arrivals are on the same screen.", picture: pic("front-desk", "The front desk screen, with today’s arrivals and a live board of rooms marked clean, dirty or occupied", 1125) },
  { title: "Kitchen", text: "Orders ring and appear in turn, with the time each has waited. Notes such as “no chilli” stand out.", picture: pic("kitchen", "The kitchen screen, with new orders on the left and columns for cooking and ready to serve", 1125) },
  { title: "Bar", text: "Who ordered first? The bar’s screen says who is next, and an order stays there until it is served, even when it is already paid.", picture: pic("bar", "The bar’s order line, with the next order to serve marked and how many are waiting behind it", 1125) },
  { title: "Stores", text: "Scan deliveries and counts with a phone. A department asks, a manager approves, and both names are on what is handed over.", picture: pic("stores", "The stock list, with what is on hand, the lowest level allowed and the cost of each item", 1125) },
  { title: "Guards and supervisors", text: "Staff scan a sticker at the gate, the generator or the kitchen, and answer a few questions. You know somebody was there.", picture: pic("rounds", "Duty rounds on a phone, with a button to scan a sticker and a list of places to check", 1248, true, 624) },
  { title: "Owner, at night", text: "Close the Day finds what was forgotten while people still remember it: open bills, late guests, cash that does not match.", picture: pic("close-day", "Close the Day, listing guests and bills to settle beside the day’s figures", 1125) },
  { title: "Owner, checking the sales", text: "The Sales Ledger lists every item sold, by department, person or day, and follows it to the money. Bills left open, cancelled or given free are named.", picture: pic("sales-ledger", "The Sales Ledger: from everything sold down to the money collected, beside a list of checks that all agree", 1125) },
];

/** What happens when the line is cut. From "When the internet is gone" in the owner's manual and docs/product/onsite-server.md. */
export type CutState = "on" | "part" | "wait";
export type SetupId = "server" | "computer";
export const setups: { id: SetupId; name: string; text: string }[] = [
  { id: "server", name: "With a small server in the building", text: "One small PC runs everything inside your walls. Tills, kitchen, reception and phones go on working together with no internet at all." },
  { id: "computer", name: "With only the desktop app", text: "Each computer keeps what is done on it and sends it once, by itself, under the name of the person who did it. Until the line is back, two computers cannot see each other’s work." },
];
export const places: { name: string; inside: boolean; icon: string; normal: string; cut: Record<SetupId, { state: CutState; text: string }> }[] = [
  { name: "Reception", inside: true, icon: "bell", normal: "Checks guests in and out", cut: { server: { state: "on", text: "Goes on checking guests in and out" }, computer: { state: "on", text: "Goes on working on its own computer" } } },
  { name: "Tills", inside: true, icon: "receipt", normal: "Sell and print receipts", cut: { server: { state: "on", text: "Go on selling, and share open bills" }, computer: { state: "on", text: "Go on selling, each on its own" } } },
  { name: "Kitchen", inside: true, icon: "utensils", normal: "Gets each order as it is taken", cut: { server: { state: "on", text: "Goes on getting every order" }, computer: { state: "wait", text: "Its screen waits for orders from other computers" } } },
  { name: "Staff phones", inside: true, icon: "phone", normal: "Cleaning lists and duty rounds", cut: { server: { state: "on", text: "Cleaning and rounds go on" }, computer: { state: "part", text: "Screens already opened still show. Work is sent later" } } },
  { name: "Your website", inside: false, icon: "globe", normal: "Takes bookings day and night", cut: { server: { state: "part", text: "Stays up and keeps questions for you. Instant booking pauses, so no room is sold twice" }, computer: { state: "on", text: "Stays online and goes on taking bookings" } } },
  { name: "You, far away", inside: false, icon: "compass", normal: "See the business from anywhere", cut: { server: { state: "part", text: "You see everything up to the moment the line went" }, computer: { state: "part", text: "You see everything up to the moment the line went" } } },
];

export type BusinessId = "hotel" | "lodge" | "resort" | "restaurant" | "gym" | "venue";
const roomSizes = ["Up to 10 rooms", "11 to 30 rooms", "31 to 80 rooms", "More than 80 rooms"];
const tillSizes = ["1 till", "2 to 5 tills", "More than 5 tills"];
/** `off` is what each kind starts without. From BUSINESS_TYPES in the product. */
export const businesses: { id: BusinessId; name: string; a: string; off: string[]; sizes: string[] }[] = [
  { id: "hotel", name: "Hotel", a: "a hotel", off: [], sizes: roomSizes },
  { id: "lodge", name: "Lodge or guest house", a: "a lodge or guest house", off: ["healthclub", "rounds"], sizes: roomSizes },
  { id: "resort", name: "Resort", a: "a resort", off: [], sizes: roomSizes },
  { id: "restaurant", name: "Restaurant, bar or café", a: "a restaurant, bar or café", off: ["rooms", "housekeeping", "reviews", "healthclub", "rounds"], sizes: tillSizes },
  { id: "gym", name: "Gym or health club", a: "a gym or health club", off: ["rooms", "housekeeping", "reviews", "menu", "events", "rounds"], sizes: tillSizes },
  { id: "venue", name: "Event venue", a: "an event venue", off: ["rooms", "housekeeping", "reviews", "healthclub", "rounds"], sizes: tillSizes },
];

export const parts: { group: string; items: { id: string; name: string; text: string }[] }[] = [
  { group: "Your guests", items: [
    { id: "rooms", name: "Rooms and bookings", text: "Arrivals, prices, room plan and online booking." },
    { id: "website", name: "Website", text: "Yours, and you edit it yourself." },
    { id: "concierge", name: "AI concierge", text: "Answers visitors from your own facts." },
    { id: "reviews", name: "Reviews", text: "You hear about a bad stay first." },
  ] },
  { group: "Your sales", items: [
    { id: "pos", name: "Tills and kitchen", text: "Tables, open bills, kitchen tickets and shifts." },
    { id: "menu", name: "Menu by QR code", text: "On the guest’s own phone, always up to date." },
    { id: "events", name: "Events and quotations", text: "Halls, quotations and guest lists." },
    { id: "healthclub", name: "Health club", text: "Members, day passes, lockers and towels." },
  ] },
  { group: "Your operation", items: [
    { id: "housekeeping", name: "Housekeeping", text: "Who cleans what, and whether it was checked." },
    { id: "stock", name: "Stock", text: "Deliveries, counts, requests and what to buy." },
    { id: "hr", name: "Staff and payroll", text: "Records, rosters, leave and monthly pay." },
    { id: "rounds", name: "Duty rounds", text: "A sticker to scan at each place to check." },
  ] },
];

export const promises = [
  { title: "Every change has a name", text: "Who gave the discount? Who cancelled the bill? It is written down, with the time." },
  { title: "Money stays honest", text: "Mistakes are corrected with a new line, never rubbed out. Shillings and dollars are never added together." },
  { title: "People see only their work", text: "A cleaner sees rooms, not salaries. You decide what each role may do." },
  { title: "Your data is yours", text: "Your business has its own installation and its own database. Backups are made every night and locked with a key that is given to you on paper." },
];

export const start = [
  { title: "Choose", text: "Your kind of business, country and currency. The right parts, roles and words are ready." },
  { title: "Bring", text: "Rooms, menu, stock and staff come in from Excel. You see what will be added before it is saved." },
  { title: "Practise", text: "Check people in and sell drinks on sample data. Then remove it all with one button." },
  { title: "Open", text: "Start with one till on the first day. There is a printed guide for every job." },
];

export const wishes = [
  { id: "offline", label: "Working with no internet", say: "how it works with no internet" },
  { id: "bill", label: "Bar and room on one bill", say: "bar and room on one bill" },
  { id: "stock", label: "Stock that goes missing", say: "controlling stock" },
  { id: "money", label: "Today’s money, on my phone", say: "seeing today’s money on my phone" },
  { id: "booking", label: "Online booking", say: "online booking" },
  { id: "staff", label: "Staff and payroll", say: "staff and payroll" },
] as const;
export const today = ["Books and Excel", "Another system", "We are just opening"] as const;
export const whens = ["This week", "Next week", "Later. I am comparing"] as const;

export type Demo = { business?: BusinessId; size?: string; wishes: string[]; today?: string; when?: string; name: string; town: string };

/** The message a visitor sends. It uses only what they chose, and reads well when they chose nothing. */
export function demoMessage(d: Partial<Demo>, showMe?: string) {
  const b = businesses.find((x) => x.id === d.business);
  const say = wishes.filter((w) => d.wishes?.includes(w.id)).map((w) => w.say);
  const name = d.name?.trim(), town = d.town?.trim();
  return [
    `Hello Ecadel Group,${name ? ` my name is ${name}.` : ""} I would like a demo of The House HMS${b ? ` for ${b.a}` : ""}${town ? ` in ${town}` : ""}.`,
    ...(d.size ? [`Size: ${d.size}`] : []),
    ...(showMe || say.length ? [`Please show me: ${[...(showMe ? [showMe] : []), ...say].join(", ")}`] : []),
    ...(d.today ? [`What we use today: ${d.today}`] : []),
    ...(d.when ? [`Good time for me: ${d.when}`] : []),
  ].join("\n");
}

export const houseFaqs = [
  { question: "What does The House cost?", answer: "It depends on how many rooms, tills and computers you have, and which parts you switch on. Tell us those when you ask for a demo, and we will give you a price in writing before you decide anything." },
  { question: "Who uses it already?", answer: "Reberon Hotel in Kapchorwa, Uganda, was the first. It has twenty rooms, a restaurant, a bar, a health club and a conference hall, and runs them on The House." },
  { question: "Does it really work without internet?", answer: "Yes. The desktop app goes on selling and checking in, and sends the work once when the line is back. If you add a small server in the building, tills, kitchen, reception and phones also go on working together. The server option is new: it has passed our own tests, and when we install one we pull the cable with you before we leave." },
  { question: "We already have a website. Must we change it?", answer: "No. Keep it. Two lines in your page add a box with your free rooms and today’s prices, and guests finish the booking on a page of The House. It can also tell your other systems when a booking arrives. This part is new: it has passed our own tests." },
  { question: "What about a power cut?", answer: "The computers need power, so we recommend a UPS or battery for the server, the router and one till. When power returns, the server starts The House again by itself." },
  { question: "Do I need special machines?", answer: "No. It runs on Windows 10 or 11, Mac and Linux, and on the phones your staff already have. Receipt printers, cash drawers, customer displays and barcode scanners connect too." },
  { question: "How do guests pay online?", answer: "With mobile money or card, through Pesapal, or at the desk when they arrive." },
  { question: "Does payroll know my country?", answer: "The rules for Uganda, Kenya and Tanzania are built in. Elsewhere you enter your own. Ask your accountant to check the first month before you pay." },
  { question: "What happens if my licence ends?", answer: "Work never stops. You only cannot add more rooms, tills or computers until you renew." },
  { question: "Which languages does it speak?", answer: "The screens and guides are in English today." },
];
