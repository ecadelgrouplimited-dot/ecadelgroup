import type { ClientProject, Picture } from "./types";

const site = (file: string, alt: string, height = 900): Picture => ({
  src: `/assets/work/sites/${file}.webp`, alt, width: 1440, height, kind: "screen",
});
const fleet = (file: string, alt: string, caption: string): Picture => ({
  src: `/assets/projects/fleetshq-${file}.webp`, alt, caption, width: 1905, height: 1080, kind: "screen",
});

const fleetDashboard = fleet("dashboard", "The FLEETS.HQ dashboard with compliance scores, a UK map of vehicles and upcoming expiry dates", "Compliance, vehicles and key dates on one screen");

export const fleetsHq: ClientProject = {
  slug: "fleets-hq",
  published: true,
  status: "live",
  // fleetshq.com showed "under maintenance" on 2026-12-25. Add liveUrl when it is back.
  client: { name: "256 Logistics Ltd", sector: "Transport", location: "United Kingdom" },
  accent: { dark: "126 168 240", light: "29 78 170" },
  card: {
    title: "FLEETS.HQ",
    text: "One place for a UK haulier to run drivers, vehicles, compliance, tachographs and maintenance.",
    tags: ["Transport management", "Compliance", "Role-based access"],
    image: fleetDashboard,
  },
  hero: {
    label: "Transport · United Kingdom",
    headline: "Every licence, vehicle and driver watched in one place",
    intro: "FLEETS.HQ began as a compliance hub for one licensed haulier. It is now the system that covers drivers, vehicles, compliance, tachographs and maintenance.",
    image: fleetDashboard,
  },
  facts: [
    { label: "Client", value: "256 Logistics Ltd, a licensed UK operator" },
    { label: "Sector", value: "Transport and haulage" },
    { label: "Location", value: "United Kingdom" },
    { label: "What we delivered", value: "Transport management system with compliance, dispatch, proof of delivery and invoicing" },
  ],
  highlights: [
    { value: "5 areas", label: "drivers, vehicles, compliance, tachographs and maintenance" },
    { value: "10 roles", label: "each with its own view" },
  ],
  challenge: {
    heading: "Two licences to protect, every day",
    paragraphs: [
      "A UK haulier depends on its Operator’s Licence. One that employs sponsored workers also depends on its Sponsor Licence. A missed renewal can put either at risk.",
      "The dates that matter are spread across people, vehicles and documents. The client needed to see a problem coming, instead of finding it during an audit.",
    ],
  },
  built: {
    heading: "From compliance to the whole operation",
    items: [
      { title: "Compliance that watches itself", text: "Licences, driver qualifications, MOTs, visas and right-to-work checks are tracked together, with a warning before anything expires.", image: fleet("training", "Training records with completion rates for each mandatory course", "Training and mandatory courses") },
      { title: "Who can do what", text: "A single table shows which driver holds which qualification, and what needs renewing.", image: fleet("competency", "A table of drivers against qualifications, marked compliant, due or overdue", "The competency matrix") },
      { title: "Planning ahead", text: "Training is planned on a timeline, so courses are booked before certificates run out.", image: fleet("schedule", "A quarterly training plan drawn as a timeline", "The training plan") },
      { title: "The daily work", text: "Dispatch, proof of delivery, invoicing and settlement sit on top of the same records." },
      { title: "Audit evidence", text: "The records an auditor asks for are gathered into one pack." },
    ],
  },
  callToAction: { heading: "Running vehicles or a regulated team?", text: "Tell us which dates and documents worry you most. We’ll show you how one system could watch them.", subject: "Fleet and compliance system" },
  services: ["transport-and-logistics", "business-management-systems", "technology-consultancy"],
  seo: { title: "FLEETS.HQ: transport compliance system for a UK haulier", description: "How Ecadel Group built FLEETS.HQ, a transport management system covering drivers, vehicles, compliance, tachographs and maintenance for a UK haulier." },
  updated: "2026-12-25",
};

const neptuneShot = site("neptune-guards", "The Neptune Guards homepage, showing the current shift in Kampala and a button to book a free site survey");
export const neptuneGuards: ClientProject = {
  slug: "neptune-guards",
  published: true,
  status: "live",
  liveUrl: "https://neptuneguards.com",
  client: { name: "Neptune Guards Ltd", sector: "Security", location: "Kampala, Uganda" },
  accent: { dark: "255 122 122", light: "176 24 40" },
  card: { title: "Neptune Guards", text: "A security company’s website that explains its services and prices, with an admin panel for the team behind it.", tags: ["Company website", "Admin panel", "Quotes"], image: neptuneShot },
  hero: { label: "Security · Kampala, Uganda", headline: "A security company clients can check before they call", intro: "Neptune Guards has worked in Uganda since 2019. We built a website that shows what it does and what it costs, and an admin panel its team works from.", image: neptuneShot },
  facts: [
    { label: "Client", value: "Neptune Guards Ltd" },
    { label: "Director", value: "Edwin Rwensiisira" },
    { label: "Sector", value: "Private security" },
    { label: "Location", value: "Kampala, Uganda" },
    { label: "What we delivered", value: "Company website, quote requests and operations admin panel" },
    { label: "Status", value: "Live" },
  ],
  challenge: { heading: "Trust has to come before the first call", paragraphs: ["Choosing a security company means trusting it with people and property. Buyers want to know who the guards are, what is covered and what it will cost.", "Neptune Guards needed to answer those questions in public, and handle the enquiries that followed in an organised way."] },
  built: { heading: "The website and the desk behind it", items: [
    { title: "Services made clear", text: "Guarding, alarm response, CCTV, escorts, dog units and investigations each have their place, in plain words." },
    { title: "Prices in the open", text: "Pricing is published, so an enquiry starts from a shared understanding." },
    { title: "Easy to start", text: "Visitors can book a free site survey or call from any page." },
    { title: "An admin panel for operations", text: "The team manages guard deployments, enquiries, inspection logs and services in one place." },
  ] },
  callToAction: { heading: "Does your business sell trust?", text: "Tell us what clients ask before they sign. We’ll build the page, and the system, that answers.", subject: "Company website and admin panel" },
  services: ["websites-and-booking", "business-management-systems"],
  seo: { title: "Neptune Guards: security company website in Kampala", description: "How Ecadel Group built the website and operations admin panel for Neptune Guards, a private security company in Kampala, Uganda." },
  updated: "2026-12-25",
};

const investmentsShot = site("reberon-investments", "The Reberon Investments homepage, with its registrations and a current construction project");
export const reberonInvestments: ClientProject = {
  slug: "reberon-investments",
  published: true,
  status: "live",
  liveUrl: "https://reberoninvestments.com",
  client: { name: "Reberon Investments", sector: "Construction", location: "Uganda" },
  accent: { dark: "245 178 62", light: "138 84 4" },
  card: { title: "Reberon Investments", text: "A construction company’s record, set out the way procurement officers read it.", tags: ["Company website", "Project portfolio", "Procurement"], image: investmentsShot },
  hero: { label: "Construction · Uganda", headline: "A track record procurement officers can check", intro: "Reberon Investments builds for government, NGOs and donors. We built a website that puts its projects, equipment and compliance documents in one place.", image: investmentsShot },
  facts: [
    { label: "Client", value: "Reberon Investments" },
    { label: "Managing Director", value: "Denis Mayamba" },
    { label: "Sector", value: "Construction and civil engineering" },
    { label: "Location", value: "Uganda" },
    { label: "What we delivered", value: "Company website with projects, equipment, compliance and a downloadable profile" },
    { label: "Status", value: "Live" },
  ],
  challenge: { heading: "In construction, evidence wins the work", paragraphs: ["Before a contractor reaches a shortlist, someone checks its registrations, past projects and equipment.", "Reberon Investments has traded since 2010. It needed that record to be easy to find and easy to verify."] },
  built: { heading: "Built for the person checking", items: [
    { title: "Projects", text: "Current and completed work, each with its own details." },
    { title: "Equipment", text: "Plant and machinery listed, so a buyer can judge capacity." },
    { title: "Compliance", text: "Registrations and documents gathered on one page." },
    { title: "Company profile", text: "A profile to download and attach to a file." },
  ] },
  callToAction: { heading: "Do you bid for work?", text: "We’ll help you put your record where buyers look for it.", subject: "Company website" },
  services: ["websites-and-booking"],
  seo: { title: "Reberon Investments: construction company website in Uganda", description: "How Ecadel Group built a website that sets out the projects, equipment and compliance of a Ugandan construction company." },
  updated: "2026-12-25",
};

export const logistics256: ClientProject = {
  slug: "256-logistics",
  published: true,
  status: "live",
  // 256logisticsltd.co.uk had a certificate error on 2026-12-25. Add liveUrl when it is fixed.
  client: { name: "256 Logistics Ltd", sector: "Transport", location: "Normanton, United Kingdom" },
  card: { title: "256 Logistics", text: "The public website of a licensed UK haulier, built to turn freight enquiries into quotes.", tags: ["Company website", "Quote requests", "Careers"] },
  hero: { label: "Transport · United Kingdom", headline: "A haulier’s website that starts with the quote", intro: "256 Logistics moves freight in the UK and Europe from Normanton, West Yorkshire. We built the website that presents its fleet and brings in enquiries." },
  facts: [
    { label: "Client", value: "256 Logistics Ltd" },
    { label: "Sector", value: "Freight and haulage" },
    { label: "Location", value: "Normanton, West Yorkshire" },
    { label: "What we delivered", value: "Company website with quote requests, fleet pages, careers and WhatsApp contact" },
  ],
  challenge: { heading: "Freight buyers compare quickly", paragraphs: ["Someone with a load to move wants to know three things: can you carry it, where do you go, and what will it cost.", "The website had to answer the first two and make the third easy to ask."] },
  built: { heading: "Three questions, answered", items: [
    { title: "The fleet", text: "Rigids, curtain-siders, box trailers, refrigerated units, flatbeds and vans, each explained by what it carries." },
    { title: "Quotes", text: "A short request form, with WhatsApp for anything urgent." },
    { title: "Careers", text: "A page for drivers who want to join." },
  ] },
  callToAction: { heading: "Need more enquiries from your website?", text: "Show us the site you have. We’ll tell you what we would change first.", subject: "Company website" },
  services: ["websites-and-booking"],
  seo: { title: "256 Logistics: haulage company website", description: "How Ecadel Group built the website of 256 Logistics, a licensed UK haulier, with quote requests, fleet pages and careers." },
  updated: "2026-12-25",
};

const einsteinShot = site("einstein-rising-canada", "The Einstein Rising Canada homepage, with a children’s mural and buttons to explore programmes or donate");
export const einsteinRising: ClientProject = {
  slug: "einstein-rising-canada",
  published: true,
  status: "live",
  liveUrl: "https://einsteinrisingcanada.org",
  client: { name: "Einstein Rising Canada", sector: "Non-profit", location: "Canada" },
  accent: { dark: "245 178 62", light: "128 28 44" },
  card: { title: "Einstein Rising Canada", text: "A public website and a management portal for a non-profit’s members, programmes and donors.", tags: ["Member portal", "Donor reporting", "Website"], image: einsteinShot },
  hero: { label: "Non-profit · Canada", headline: "Programmes, members and donors in one system", intro: "Einstein Rising Canada supports education and social enterprise. We built its public website and the portal its team manages everything from.", image: einsteinShot },
  facts: [
    { label: "Client", value: "Einstein Rising Canada" },
    { label: "President", value: "Derek J Lobo" },
    { label: "Sector", value: "Non-profit" },
    { label: "Location", value: "Canada" },
    { label: "What we delivered", value: "Management portal and public website" },
    { label: "Status", value: "Live" },
  ],
  challenge: { heading: "A small team with a lot to keep track of", paragraphs: ["A non-profit answers to its members, the people it helps and the donors who fund it. Each needs different information from the same work.", "Einstein Rising Canada needed one system for the team, and a public site that shows what the work achieves."] },
  built: { heading: "One portal, one public face", items: [
    { title: "Members", text: "Member records managed in one place." },
    { title: "Programmes", text: "Programmes tracked from start to finish." },
    { title: "Donor reporting", text: "Reports drawn from the same records the team already keeps." },
    { title: "Public website", text: "Programmes, news and events, with clear ways to donate or get involved." },
  ] },
  callToAction: { heading: "Running a non-profit or association?", text: "Tell us what you report on, and to whom. We’ll show you how one system could do the gathering.", subject: "Organisation management system" },
  services: ["business-management-systems", "websites-and-booking"],
  seo: { title: "Einstein Rising Canada: non-profit management system", description: "How Ecadel Group built the management portal and public website for Einstein Rising Canada, covering members, programmes and donor reporting." },
  updated: "2026-12-25",
};

const simonShot = site("simon-sharp-products", "The Simon Sharp Products homepage, introducing organic beauty care with a button to shop the collection", 690);
export const simonSharp: ClientProject = {
  slug: "simon-sharp-products",
  published: true,
  status: "live",
  liveUrl: "https://simonsharpproducts.com",
  client: { name: "Simon Sharp Products", sector: "Retail", location: "Online" },
  accent: { dark: "82 201 148", light: "8 108 70" },
  card: { title: "Simon Sharp Products", text: "An online shop for organic skin and hair care, from catalogue to checkout.", tags: ["Online shop", "Checkout"], image: simonShot },
  hero: { label: "Retail · Online", headline: "A small brand with a proper online shop", intro: "Simon Sharp Products sells organic skin and hair care. We built the shop its customers browse and buy from.", image: simonShot },
  facts: [
    { label: "Client", value: "Simon Sharp Products" },
    { label: "Founder", value: "Simon Sharp" },
    { label: "Sector", value: "Retail" },
    { label: "What we delivered", value: "Online shop with catalogue, cart and checkout" },
    { label: "Status", value: "Live" },
  ],
  challenge: { heading: "Selling online without a big team", paragraphs: ["A founder-led brand needs a shop that looks as good as its larger competitors and does not take all day to run."] },
  built: { heading: "Browse, choose, buy", items: [
    { title: "Catalogue", text: "Products presented clearly, on a phone first." },
    { title: "Cart and checkout", text: "A short path from choosing to paying." },
    { title: "Order management", text: "Stock and orders handled from one screen." },
  ] },
  callToAction: { heading: "Ready to sell online?", text: "Tell us what you sell and how customers pay you today. We’ll plan the shop around that.", subject: "Online shop" },
  services: ["websites-and-booking"],
  seo: { title: "Simon Sharp Products: online shop for organic beauty", description: "How Ecadel Group built the online shop for Simon Sharp Products, from product catalogue to checkout." },
  updated: "2026-12-25",
};

export const ambrosoli: ClientProject = {
  slug: "ambrosoli-creations",
  published: true,
  status: "in-development",
  client: { name: "Ambrosoli Creations", sector: "Retail", location: "Uganda" },
  card: { title: "Ambrosoli Creations", text: "An online shop for a maker of handcrafted bags, now being built.", tags: ["Online shop", "Handmade"] },
  hero: { label: "Retail · Uganda", headline: "A shop that shows the hand behind the bag", intro: "Ambrosoli Creations makes premium bags by hand. We are building an online shop that shows how each one is made." },
  facts: [
    { label: "Client", value: "Ambrosoli Creations" },
    { label: "Founder", value: "Ambrose" },
    { label: "Sector", value: "Retail" },
    { label: "Location", value: "Uganda" },
    { label: "What we are building", value: "Online shop with product stories and checkout" },
    { label: "Status", value: "In development" },
  ],
  challenge: { heading: "Handmade is hard to show on a screen", paragraphs: ["The value of a handmade bag is in the material and the work. A standard product page leaves that out."] },
  built: { heading: "What we are building", items: [
    { title: "Product stories", text: "Each bag shown with the craft behind it." },
    { title: "Checkout", text: "Planned for Mobile Money and card payments." },
  ] },
  callToAction: { heading: "Do you make something worth showing?", text: "Tell us about it. We’ll plan a shop that does it justice.", subject: "Online shop" },
  services: ["websites-and-booking"],
  seo: { title: "Ambrosoli Creations: online shop for handcrafted bags", description: "Ecadel Group is building an online shop for Ambrosoli Creations, a Ugandan maker of handcrafted bags." },
  updated: "2026-12-25",
};
