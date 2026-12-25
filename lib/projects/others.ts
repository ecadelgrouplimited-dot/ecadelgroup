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
  liveUrl: "https://fleetshq.com",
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
      { title: "What runs out next", text: "Everything due to expire is listed by date and by person, with the next step beside it.", image: fleet("expiring", "A list of qualifications and licences due to expire, sorted by days left", "What is due, and who has to act") },
      { title: "People and contracts", text: "Contracts, right-to-work status and probation are kept with each employee’s record.", image: fleet("hr", "The employment screen with staff records, contract status and right-to-work checks", "Employment records in one place") },
      { title: "The daily work", text: "Dispatch, proof of delivery, invoicing and settlement sit on top of the same records." },
      { title: "Audit evidence", text: "The records an auditor asks for are gathered into one pack." },
    ],
  },
  modules: {
    heading: "Five areas, one set of records",
    intro: "Every area reads from the same drivers, vehicles and documents. Choose one to see what is in it.",
    groups: [
      { name: "People", icon: "users", summary: "Who works here, and whether they are allowed to do the job today.", tools: ["Drivers", "Employees", "Contracts", "Right-to-work checks", "Sponsored workers", "Leave and absence", "Medical and fitness"] },
      { name: "Training", icon: "shield", summary: "What each person is qualified to do, and when that runs out.", tools: ["Training records", "Competency matrix", "Training plan", "Certificates", "Policy sign-off", "Toolbox talks"] },
      { name: "Vehicles", icon: "truck", summary: "The condition of every vehicle and trailer.", tools: ["Vehicle register", "Trailer register", "Safety inspections", "MOT and daily checks", "Defects", "Vehicles off the road", "Tachograph"] },
      { name: "Driver risk", icon: "bell", summary: "Small problems, seen before they become large ones.", tools: ["Infringements", "Debriefs", "Licence checks", "Risk score"] },
      { name: "Audit evidence", icon: "receipt", summary: "The folder an inspector asks for, kept ready.", tools: ["DVSA audit pack", "Home Office audit pack", "Operator’s Licence", "Compliance breaches", "Audit trail"] },
    ],
  },
  different: {
    heading: "What makes it work",
    items: [
      { title: "It warns people in time", text: "Dates are checked every day. Alerts are graded by how soon someone has to act." },
      { title: "Each role has its own view", text: "A driver sees jobs and vehicle checks. A director sees the whole operation. A client sees their own shipments." },
      { title: "It remembers who did what", text: "Decisions such as clearing a defect are recorded with a name and a time." },
      { title: "It was built inside the work", text: "It started as one haulier’s own compliance hub, so it follows how a real depot runs." },
    ],
  },
  faqs: [
    { question: "Are the records in these pictures real?", answer: "No. They come from a demonstration account with sample people and vehicles." },
    { question: "Can a system like this follow Ugandan rules?", answer: "Yes. The structure is the same: people, vehicles, documents and dates. We would set up the permits and inspections your country requires." },
    { question: "Can we begin with compliance only?", answer: "Yes. That is how this one began. Dispatch and invoicing came later." },
  ],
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
    { title: "Prices in the open", text: "Armed and unarmed guard rates are published, with everything included in the price listed underneath.", image: site("neptune-pricing", "The Neptune Guards pricing page, with monthly rates for armed and unarmed guards") },
    { title: "Easy to start", text: "A two-step form books a free site survey. A visitor can also call or send a WhatsApp message from any page.", image: site("neptune-survey", "The form for booking a free site survey, asking about the premises and the hours of cover needed") },
    { title: "An inbox with names on it", text: "Surveys, job applications and messages arrive in one place. Each one is given to a member of staff and followed to the end." },
    { title: "Everything can be edited", text: "The team changes words, photos, prices and services without a developer." },
  ] },
  highlights: [
    { value: "24 hours", label: "a live clock on the home page shows what the guards are doing right now" },
    { value: "7 services", label: "each explained in plain words" },
    { value: "3 roles", label: "in the admin panel: administrator, editor and staff" },
  ],
  modules: {
    heading: "The desk behind the website",
    intro: "The admin panel gives a small office the tools of a larger one. Choose a group to see what is in it.",
    groups: [
      { name: "Enquiries", icon: "bell", summary: "Every person who gets in touch, followed to an answer.", tools: ["Site surveys", "Job applications", "Messages", "Notes and history", "Staff assignment", "Export", "Spam check"] },
      { name: "Website", icon: "globe", summary: "Everything a visitor reads, changed by the team itself.", tools: ["Page text", "Services", "Prices", "Shift timetable", "Photos", "Announcement banner"] },
      { name: "Documents", icon: "receipt", summary: "Files opened safely, without downloading them.", tools: ["CV reader", "PDF viewer", "Word and Excel preview", "Private storage"] },
      { name: "Control", icon: "shield", summary: "Who can do what, and a record of what they did.", tools: ["Staff accounts", "Roles", "Activity log", "Health checks", "Backup"] },
    ],
  },
  different: {
    heading: "What makes it different",
    items: [
      { title: "It tells the story of a shift", text: "The home page follows the company’s real timetable, from the parade and briefing to the hourly patrol." },
      { title: "It turns dark at dusk", text: "The site moves to its night colours at 18:30, Kampala time, when the night guards take over." },
      { title: "It stays up", text: "If the database can’t be reached, visitors still see the full website." },
      { title: "It keeps private things private", text: "Applicants’ papers can be opened only by signed-in staff, and every opening is recorded." },
    ],
  },
  faqs: [
    { question: "Does the client need us to change a price?", answer: "No. Prices, services, photos and page text are all changed from the admin panel." },
    { question: "Could it also manage rosters and patrols?", answer: "Yes. That would be a further stage, built on the same accounts and records." },
  ],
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
    { title: "Compliance", text: "Registrations, tax clearances and policies are gathered on one page, each with its reference number and dates.", image: site("reberon-investments-compliance", "The compliance page of Reberon Investments, with sections for certificates, safety, environment and ethics") },
    { title: "Equipment", text: "Trucks and machinery are listed with their registration, so a buyer can judge what the company can carry out itself.", image: site("reberon-investments-equipment", "The equipment page, listing registered vehicles with logbook proof") },
    { title: "Projects", text: "Current and completed work, filtered by type, status and year. Each project names its employer and place." },
    { title: "Company profile", text: "A full profile to print or save, ready to attach to a bid." },
    { title: "Search", text: "One search box finds a project, a service or a certificate." },
  ] },
  highlights: [
    { value: "2010", label: "the year the company was registered, and where its record begins" },
    { value: "3 checks", label: "a buyer can make at once: registrations, equipment and past work" },
  ],
  different: {
    heading: "What a tender committee needs",
    items: [
      { title: "Proof beside each claim", text: "Certificates open from the page that mentions them." },
      { title: "Old and new kept apart", text: "Current registrations are marked valid. Earlier ones stay visible, marked as superseded." },
      { title: "Clear about what is unfinished", text: "Work still in progress is labelled as ongoing." },
      { title: "Something for the file", text: "Procurement still runs on paper, so the profile prints cleanly." },
    ],
  },
  faqs: [
    { question: "Can you do this for a company with no photographs of its work?", answer: "Yes. We start with contracts, references and registrations. Photographs can be added as new work is finished." },
    { question: "Who keeps the certificates up to date?", answer: "That is agreed at the start. We can update them for you each year, or give your team the means to do it." },
  ],
  callToAction: { heading: "Do you bid for work?", text: "We’ll help you put your record where buyers look for it.", subject: "Company website" },
  services: ["websites-and-booking"],
  seo: { title: "Reberon Investments: construction company website in Uganda", description: "How Ecadel Group built a website that sets out the projects, equipment and compliance of a Ugandan construction company." },
  updated: "2026-12-25",
};

const logisticsShot = site("256-logistics", "The 256 Logistics homepage, with a loaded lorry and a button to request a quote");
export const logistics256: ClientProject = {
  slug: "256-logistics",
  published: true,
  status: "live",
  liveUrl: "https://256logisticsltd.co.uk",
  accent: { dark: "255 150 96", light: "168 52 20" },
  client: { name: "256 Logistics Ltd", sector: "Transport", location: "Yorkshire, United Kingdom" },
  card: { title: "256 Logistics", text: "The public website of a licensed UK haulier, built to turn freight enquiries into quotes.", tags: ["Company website", "Quote requests", "Careers"], image: logisticsShot },
  hero: { label: "Transport · United Kingdom", headline: "A haulier’s website that starts with the quote", intro: "256 Logistics moves freight across the UK and into Europe from Yorkshire. We built the website that presents its fleet and brings in enquiries.", image: logisticsShot },
  facts: [
    { label: "Client", value: "256 Logistics Ltd" },
    { label: "Sector", value: "Freight and haulage" },
    { label: "Location", value: "Doncaster and Normanton, Yorkshire" },
    { label: "What we delivered", value: "Company website with quote requests, fleet pages, careers and WhatsApp contact" },
  ],
  challenge: { heading: "Freight buyers compare quickly", paragraphs: ["Someone with a load to move wants to know three things: can you carry it, where do you go, and what will it cost.", "The website had to answer the first two and make the third easy to ask."] },
  built: { heading: "Three questions, answered", items: [
    { title: "The fleet", text: "Rigids, curtain-siders, box trailers, refrigerated units, flatbeds and vans, each explained by what it carries." },
    { title: "Quotes", text: "A short request form, with WhatsApp for anything urgent." },
    { title: "Open or closed", text: "The page shows whether dispatch is open, using UK time, and points to WhatsApp when it isn’t." },
    { title: "Careers", text: "Drivers can complete an application on the page and save it as a finished PDF." },
  ] },
  different: {
    heading: "Small choices that matter",
    items: [
      { title: "Almost nothing to break", text: "The site is made of plain pages, with no database. It opens quickly and is easy to look after." },
      { title: "Easy on the eyes at night", text: "Visitors can choose a light or dark theme, and the site remembers it." },
      { title: "Every page leads to a quote", text: "The quote button stays at the top wherever the visitor is reading." },
    ],
  },
  faqs: [
    { question: "Is this the same as FLEETS.HQ?", answer: "No. This is the public website. FLEETS.HQ is the system the company built its operation on, and it has its own page." },
    { question: "Do small companies need more than a website like this?", answer: "Often not. We will say so if a simple site is enough." },
  ],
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
    { title: "Programmes people can explore", text: "Each programme has its own page, with its purpose, status and results. The team adds and updates them from the portal.", image: site("einstein-rising-programmes", "The programmes directory of Einstein Rising Canada, with three featured programmes") },
    { title: "People", text: "Volunteers, donors and partners are kept in one place, with notes and history." },
    { title: "Requests", text: "Grant applications, volunteer offers and messages arrive from the website and are followed to an answer." },
    { title: "Results", text: "Impact figures are recorded by date and programme, then shown on the website." },
  ] },
  highlights: [
    { value: "17 areas", label: "managed by the team, from programmes to newsletters" },
    { value: "4 roles", label: "so each person changes only what they should" },
    { value: "4 forms", label: "on the website feed straight into the portal" },
  ],
  modules: {
    heading: "What the team can manage",
    intro: "The portal is the control room. The website shows what the team publishes from it.",
    groups: [
      { name: "Website", icon: "globe", summary: "Everything visitors read.", tools: ["Pages", "Homepage", "News", "Photo gallery", "Menus", "Settings"] },
      { name: "Organisation", icon: "layers", summary: "What the organisation does, and who is behind it.", tools: ["Programmes", "Impact stories", "Leadership", "Partners"] },
      { name: "Operations", icon: "users", summary: "The people and money that make programmes possible.", tools: ["Volunteers", "Events", "Grant applications", "Impact figures", "Donors"] },
      { name: "Communication", icon: "bell", summary: "Staying in touch.", tools: ["Messages", "Newsletter subscribers"] },
      { name: "Control", icon: "shield", summary: "Who can do what, and a record of it.", tools: ["Staff accounts", "Roles", "Permissions", "Audit log", "Branding"] },
    ],
  },
  different: {
    heading: "What makes it work",
    items: [
      { title: "Written once, shown everywhere", text: "A programme entered in the portal appears in the directory, on its own page and on the homepage." },
      { title: "Safe to share", text: "Editors can publish news without seeing donor records." },
      { title: "A record for the board", text: "Every change is kept with a name and a time." },
    ],
  },
  faqs: [
    { question: "Can volunteers with no technical skills use it?", answer: "Yes. It works like filling in a form, and roles keep people away from settings they don’t need." },
    { question: "Can it handle our grant reporting?", answer: "We can add reports in the format each funder asks for, drawn from the records you already keep." },
  ],
  callToAction: { heading: "Running a charity or association?", text: "Tell us what you report on, and to whom. We’ll show you how one system could do the gathering.", subject: "Organisation management system" },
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
    { title: "Shop by need", text: "Customers can start with hair, face or body, and see the products that suit it. Each product has photos, stock and price in shillings.", image: site("simon-sharp-product", "A product page for raw African black soap, with photos and the areas it is good for") },
    { title: "Cart and checkout", text: "A short path from choosing to paying." },
    { title: "Order tracking", text: "Each order has a code. The customer enters it with an email address to see where the order is." },
    { title: "Reviews", text: "Customers can review what they bought, and the team checks each review before it appears." },
  ] },
  different: {
    heading: "What helps a small brand sell",
    items: [
      { title: "Answers before the question", text: "Pages on delivery, returns and safety remove the doubts that stop a first order." },
      { title: "Honest stock", text: "Each product shows when only a few are left." },
      { title: "Found on the phone", text: "Links to the brand’s Facebook, Instagram, TikTok and X pages, where many of its customers first meet it." },
    ],
  },
  faqs: [
    { question: "Can an online shop take Mobile Money?", answer: "Yes. We plan payment around how your customers pay today, including Mobile Money and cash on delivery." },
    { question: "What do you need from us to begin?", answer: "Your product list, prices, a few good photographs and your delivery areas. We can help with the photographs." },
  ],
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
  challenge: { heading: "Handmade is hard to show on a screen", paragraphs: ["The value of a handmade bag is in the material and the work. A standard product page leaves that out.", "The shop also has to be light work. A maker’s time belongs at the bench, not at a screen."] },
  built: { heading: "What we are building", items: [
    { title: "Product stories", text: "Each bag shown with the craft behind it." },
    { title: "A small, clear collection", text: "Totes, travel bags and rucksacks, each with its own photos and price in shillings." },
    { title: "Checkout", text: "Planned for Mobile Money, card payments and cash on delivery." },
    { title: "Order tracking and receipts", text: "The buyer gets a receipt and can follow the order. The workshop sees what to make next." },
    { title: "Run by the maker", text: "Products, photos, orders and customer messages are managed from one place." },
  ] },
  faqs: [
    { question: "When will the shop open?", answer: "When the products, payments and delivery have been tested from end to end. This page will link to it on the day." },
  ],
  callToAction: { heading: "Do you make something worth showing?", text: "Tell us about it. We’ll plan a shop that does it justice.", subject: "Online shop" },
  services: ["websites-and-booking"],
  seo: { title: "Ambrosoli Creations: online shop for handcrafted bags", description: "Ecadel Group is building an online shop for Ambrosoli Creations, a Ugandan maker of handcrafted bags." },
  updated: "2026-12-25",
};
