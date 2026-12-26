import type { ClientProject, Picture } from "./types";

const DIR = "/assets/work/reberon-hotel";
const photo = (file: string, alt: string, caption: string, height = 1333): Picture => ({
  src: `${DIR}/${file}.webp`, alt, caption, width: 2000, height, kind: "photo",
});

export const reberonHotel: ClientProject = {
  slug: "reberon-hotel",
  published: true,
  status: "live",
  liveUrl: "https://reberonhotel.com",
  client: { name: "Reberon Hotel", sector: "Hospitality", location: "Kapchorwa, Uganda" },
  accent: { dark: "236 142 66", light: "158 74 14" },
  card: {
    title: "Reberon Hotel and The House",
    text: "A twenty-room mountain hotel in Kapchorwa, run on one system: website, bookings, front desk, restaurant, stores and staff.",
    tags: ["Hotel management system", "Booking engine", "Point of sale", "AI concierge", "Works offline"],
    image: photo("hotel-mount-elgon", "Reberon Hotel with the forested slopes of Mount Elgon behind it", "Reberon Hotel, Kapchorwa", 1125),
  },
  hero: {
    label: "Hospitality · Kapchorwa, Uganda",
    headline: "One system runs the whole hotel",
    intro:
      "Reberon Hotel sits at 1,900 metres on the slopes of Mount Elgon. We built its website, its booking engine and The House, the system its team uses to run rooms, restaurant, bar, stores and staff.",
    image: photo("hotel-mount-elgon", "Reberon Hotel with the forested slopes of Mount Elgon behind it", "Reberon Hotel, Kapchorwa", 1125),
  },
  facts: [
    { label: "Client", value: "Reberon Hotel" },
    { label: "Owner", value: "Denis Mayamba, Proprietor and Managing Director" },
    { label: "Sector", value: "Hospitality" },
    { label: "Location", value: "Kapchorwa, Eastern Uganda" },
    { label: "Size", value: "Twenty rooms, restaurant, bar, health club and conference hall" },
    { label: "What we delivered", value: "Website, booking engine, AI concierge, hotel management system, desktop app, staff phone app, QR guest menu" },
    { label: "Status", value: "Live since December 2026" },
  ],
  highlights: [
    { value: "20 rooms", label: "managed on one screen" },
    { value: "1 system", label: "for every department" },
    { value: "200+", label: "dishes and drinks on a menu guests open by scanning a code" },
    { value: "19:00", label: "every evening, the owner’s report arrives by email" },
  ],
  challenge: {
    heading: "A mountain hotel with many moving parts",
    paragraphs: [
      "A hotel is several businesses under one roof. Rooms, restaurant, bar, health club, stores and staff each keep their own records, and the owner needs one clear answer at the end of the day.",
      "Reberon had three more things to plan for. The owner is not always on site, the internet can drop in the highlands, and guests pay in both shillings and dollars.",
      "Most hotel software is designed for somewhere else. Reberon needed a system shaped around the way a Ugandan hotel really works.",
    ],
  },
  built: {
    heading: "From the first click to the final bill",
    items: [
      {
        title: "A website the hotel controls",
        text: "Staff change rooms, prices, photos and pages themselves, without calling a developer.",
        image: { src: `${DIR}/website-phone.webp`, alt: "The Reberon Hotel website on a phone, with buttons to reserve a stay or send a WhatsApp message", caption: "The hotel edits every page itself", width: 780, height: 1688, kind: "phone" },
      },
      {
        title: "Direct booking",
        text: "The booking engine shows live availability and holds the room while the guest completes the booking. It is built for Mobile Money and card payments.",
        image: { src: `${DIR}/booking-engine.webp`, alt: "The booking page, where a guest picks dates on a calendar and chooses prices in shillings or dollars", caption: "Guests pick their dates and see prices in shillings or dollars", width: 1440, height: 900, kind: "screen" },
      },
      {
        title: "Sipi, the AI concierge",
        text: "Sipi answers questions about rooms, travel and local activities at any hour, then hands over to the hotel’s team on WhatsApp.",
        image: { src: `${DIR}/sipi-concierge.webp`, alt: "Sipi answering a question about the events hall and preparing a two-day quotation", caption: "Sipi answers a question about the hall and starts a quotation", width: 1856, height: 996, kind: "screen" },
      },
      {
        title: "The House",
        text: "Front desk, housekeeping, restaurant, bar, health club, stores, maintenance, staff and reports work as one. A drink charged to a room appears on the guest’s bill straight away.",
        image: { src: `${DIR}/till.webp`, alt: "The till in The House, listing dishes with prices and preparation times across the kitchen, bar, health club and events", caption: "Restaurant and bar orders in one place", width: 1479, height: 930, kind: "screen" },
      },
      {
        title: "Stock Intelligence",
        text: "The House compares what was bought with what sales should have used, so the hotel can plan purchases and control costs.",
      },
      {
        title: "Duty Rounds",
        text: "Staff scan a code at each place they check, and managers confirm the work in person. High standards become a daily routine that everyone can see.",
      },
      {
        title: "A menu in every pocket",
        text: "Guests scan a code to open the menu. The hotel updates dishes and prices whenever it likes.",
      },
    ],
  },
  modules: {
    heading: "Look inside The House",
    intro: "Every tool the hotel uses sits in one of seven groups. Choose a group to see what is in it.",
    more: { label: "See The House HMS, and ask for a demo", href: "/platforms/the-house-hms" },
    groups: [
      { name: "Front Desk & Stays", icon: "bell", summary: "Everything about a guest’s stay, from booking to departure.", tools: ["Front Desk", "Bookings", "Room Rack", "Housekeeping", "Guests", "Reviews", "Lost & Found"] },
      { name: "Operations & POS", icon: "utensils", summary: "Restaurant, bar, health club and stores, with the stock behind them.", tools: ["POS", "Tables", "Guest Menu", "Health Club", "Inventory", "Categories", "Units", "Store locations", "Requisitions", "Stock IQ", "Maintenance", "Rounds"] },
      { name: "Revenue & Billing", icon: "receipt", summary: "What was sold, what was spent and what the owner needs to know.", tools: ["Owner Brief", "Receipts", "Quotations", "Rates", "Extras", "Reports", "Expenses", "Suppliers", "Cost Categories", "Close Day"] },
      { name: "Human Resources", icon: "users", summary: "The team, their shifts and their pay.", tools: ["Staff", "Departments", "Rosters", "Leave", "Payroll", "Careers"] },
      { name: "Command & Comms", icon: "radio", summary: "Today’s picture, and every message from guests.", tools: ["Today", "My Performance", "Inbox", "Waitlist", "Sent"] },
      { name: "Website & Concierge", icon: "globe", summary: "The public website, edited by the hotel’s own team.", tools: ["Publishing", "Pages", "Accommodation", "Facilities", "Gallery", "Tours", "Guide", "Events", "Rising", "FAQ", "Menus", "Redirects", "Media"] },
      { name: "System & Security", icon: "shield", summary: "Settings, alerts and the computers allowed to connect.", tools: ["Settings", "Alerts", "Templates", "Computers"] },
    ],
  },
  different: {
    heading: "Built for here",
    items: [
      { title: "It works offline", text: "Reception and the tills keep going when the internet drops, then update by themselves when it returns." },
      { title: "Shillings and dollars stay separate", text: "Every bill and report keeps the two currencies apart, so totals are always clear." },
      { title: "Rooms can’t be double-booked", text: "The system refuses to place two guests in one room on the same night." },
      { title: "Receipts can be checked", text: "Anyone holding a receipt can confirm online that it is genuine." },
      { title: "Each person sees only their work", text: "The owner decides what every member of staff can open and change." },
    ],
  },
  day: {
    heading: "A day at Reberon",
    image: photo("hotel-dusk", "Reberon Hotel lit up at dusk below the ridge", "The hotel at dusk", 1125),
    steps: [
      { time: "Morning", text: "Reception sees who is arriving and leaving, and housekeeping sees which rooms to prepare first." },
      { time: "Afternoon", text: "Guests check in, and the kitchen receives orders the moment they are taken." },
      { time: "Evening", text: "The owner’s report arrives with the day’s income, occupancy and anything needing attention." },
      { time: "Night", text: "The team closes the day with seven checks, so nothing is left for tomorrow by mistake." },
    ],
  },
  // Add `results` when the owner has approved them in writing.
  // Drafted by us at the owner's request. These exact words were approved on 25 December 2026.
  quote: {
    text: "A hotel does not stop when the internet stops. Now ours keeps running, and wherever I am, I know how the day went.",
    name: "Denis Mayamba", role: "Proprietor and Managing Director, Reberon Hotel", permission: true,
  },
  gallery: [
    photo("hotel-aerial", "The hotel from the air, with green hills behind it and a red earth road in front", "From the air", 1125),
    photo("restaurant-terrace", "Tables along a glass wall that looks onto the garden", "Garden dining"),
    photo("room", "A bright bedroom with a large bed, desk and full-height curtains", "A guest room"),
    photo("bar", "Bar stools at a lit bar with shelves of bottles behind", "The bar"),
    photo("suite-lounge", "A suite living room with sofas, a marble table and a kitchenette", "A suite living room"),
    photo("gym", "The gym, with weight machines, racks and bikes", "The health club"),
    photo("breakfast", "A cooked breakfast with fresh fruit and juice, seen from above", "Breakfast"),
    photo("conference-hall", "A conference room set with white tables and chairs in a U shape", "Ready for a conference"),
  ],
  faqs: [
    { question: "Can the hotel keep working when the internet is down?", answer: "Yes. Reception and the tills keep going, and records update by themselves when the connection returns." },
    { question: "Does it handle both shillings and dollars?", answer: "Yes. Every bill and report keeps the two currencies apart, so totals are always clear." },
    { question: "Can hotel staff update the website themselves?", answer: "Yes. Staff change rooms, prices, photos and pages without calling a developer." },
    { question: "Can you build this for a lodge or a restaurant?", answer: "Yes. We start from how your business works, using your own rooms, menu and team, and include only the parts you need." },
  ],
  callToAction: {
    heading: "Running a hotel, lodge or restaurant?",
    text: "We’ll show you how this would work in your business, using your own rooms, menu and team.",
    subject: "Hotel system demo",
    primaryLabel: "Book a 20-minute demo",
  },
  services: ["hotel-management-system", "websites-and-booking", "ai-systems"],
  seo: {
    title: "Reberon Hotel: hotel management system in Uganda",
    description: "How Ecadel Group built the website, booking engine and hotel management system for Reberon Hotel in Kapchorwa, Uganda.",
    image: `${DIR}/og.jpg`,
  },
  updated: "2026-12-26",
};
