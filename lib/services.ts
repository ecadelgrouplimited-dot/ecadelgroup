import type { ScenePlace } from "@/components/story/Skyline";

/** Services say what we can build. Client projects are proof, not the limit. */
export const serviceGroups = [
  { id: "run", name: "Run an organisation" },
  { id: "serve", name: "Serve the public" },
  { id: "think", name: "Put intelligence to work" },
  { id: "stand", name: "Keep it standing" },
] as const;

export type Service = {
  slug: string;
  icon: string;
  group: (typeof serviceGroups)[number]["id"];
  /** The place in the night scene this page looks at. */
  place: ScenePlace;
  /** What happens to this kind of system when the power or the network goes. */
  blackout: string;
  /** Our own products in the same field, by slug. */
  platforms?: string[];
  name: string;
  summary: string;
  headline: string;
  intro: string;
  goodFor: string[];
  included: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  callToAction: { heading: string; text: string; subject: string; primaryLabel?: string };
  seo: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "business-management-systems",
    group: "run",
    place: "depot",
    blackout: "Each branch carries on with its own copy of the records, then the branches agree with each other again.",
    icon: "layers",
    name: "Systems that run organisations",
    summary: "One system for the people, money, stock and work of a business, a group of companies or an institution.",
    headline: "One system for the whole organisation",
    intro: "From a family business to a group with branches in several countries. We build the system around the way you really work, with the right view for each person.",
    goodFor: ["Companies and groups with branches", "Factories, farms and wholesalers", "Non-profits, churches and associations", "Property and security companies", "Any organisation run on notebooks and spreadsheets"],
    included: [
      { title: "One set of records", text: "People, jobs, assets and money, entered once and used everywhere." },
      { title: "A view for each role", text: "Everyone sees their own work. You decide who can change what." },
      { title: "Warnings before problems", text: "Expiry dates, low stock and missed tasks raised in time to act." },
      { title: "Reports", text: "Answers for owners, auditors and funders, without days of preparation." },
      { title: "Moving in", text: "We bring your existing records across and train your team." },
    ],
    faqs: [
      { question: "We already use spreadsheets. Can you bring the data across?", answer: "Yes. Moving your existing records is part of the project." },
      { question: "Can we start small?", answer: "Yes. Most systems are better that way. We build the part that hurts most first, then add to it." },
      { question: "Do you work with clients outside Uganda?", answer: "Yes. Our clients include organisations in the United Kingdom and Canada." },
    ],
    callToAction: { heading: "What does your team still do by hand?", text: "Describe one ordinary day. We’ll show you what a system could take over.", subject: "Business management system" },
    seo: { title: "Custom management systems and ERP software in Uganda", description: "Custom management systems for companies, groups, factories, farms, non-profits and institutions. Built in Kampala to keep working offline." },
  },
  {
    slug: "transport-and-logistics",
    icon: "truck",
    group: "run",
    place: "depot",
    blackout: "The driver’s phone holds the job, the route and the proof of delivery. It reports in when it next finds a signal.",
    platforms: ["saferoad-ug"],
    name: "Transport and logistics",
    summary: "Fleets, drivers, deliveries, compliance and tracking, from one truck to a national operator.",
    headline: "Know where everything is, and what is due",
    intro: "Vehicles, drivers, loads and licences change every day. We build the system that keeps up with them, on the road as well as in the office.",
    goodFor: ["Hauliers and courier companies", "Bus and taxi operators", "Boda boda groups", "Distributors with their own vehicles", "Road safety bodies"],
    included: [
      { title: "Dispatch and jobs", text: "Give work to drivers and see what is finished." },
      { title: "Proof of delivery", text: "Signatures and photos taken on the driver’s phone." },
      { title: "Compliance", text: "Permits, inspections and licences, with a warning before they expire." },
      { title: "Tracking", text: "Vehicles on a map, using the trackers or phones you have." },
      { title: "Costs and settlement", text: "Fuel, repairs, invoices and driver pay in one record." },
    ],
    faqs: [
      { question: "Do we need new trackers?", answer: "Not always. We check what you have first, and a driver’s phone is often enough." },
      { question: "Do you know transport rules?", answer: "We built a compliance system for a licensed UK haulier. For any other country, we start by learning its rules with you." },
    ],
    callToAction: { heading: "What is moving that you can’t see?", text: "Tell us how many vehicles you run and what goes wrong most often.", subject: "Transport and logistics system" },
    seo: { title: "Fleet and logistics software in Uganda", description: "Fleet, dispatch, delivery and compliance systems for transport operators. Works on the driver’s phone without a signal. Built by Ecadel Group in Kampala." },
  },
  {
    slug: "health-and-education",
    icon: "heart",
    group: "run",
    place: "clinic",
    blackout: "The patient list and the class register are already on the device. Staff carry on, and the record is complete when the power returns.",
    name: "Health, education and community",
    summary: "Records, appointments, fees and follow-up for clinics, schools and the groups that serve people.",
    headline: "Records that are there when a person needs them",
    intro: "A nurse, a teacher or a field worker can’t wait for a page to load. We build systems that open at once and keep private information private.",
    goodFor: ["Clinics and hospitals", "Schools, colleges and universities", "Savings groups and cooperatives", "NGOs with field teams"],
    included: [
      { title: "Records", text: "One history for each patient, student or member." },
      { title: "Appointments and attendance", text: "Who is expected, who came and who needs a follow-up." },
      { title: "Fees and payments", text: "Balances, receipts and Mobile Money." },
      { title: "Field work", text: "Forms filled in without a network, with photos and location." },
      { title: "Privacy", text: "People see only what their role allows, and every view is recorded." },
    ],
    faqs: [
      { question: "Can staff use it with little training?", answer: "That is the aim. We test it with the people who will use it, and train them on their own work." },
      { question: "Who can see private records?", answer: "Only the roles you choose. The system keeps a record of who opened what." },
    ],
    callToAction: { heading: "Who is still writing it down twice?", text: "Tell us about the book, the form or the register that causes the most trouble.", subject: "Health, education or community system" },
    seo: { title: "Clinic, school and NGO management systems in Uganda", description: "Record, fee, attendance and field-work systems for clinics, schools, cooperatives and NGOs in Africa. Built to work without internet or steady power." },
  },
  {
    slug: "hotel-management-system",
    platforms: ["the-house-hms"],
    group: "run",
    place: "hotel",
    blackout: "Reception checks guests in and the till keeps selling. Everything catches up when the connection returns.",
    icon: "bell",
    name: "Hotels and hospitality",
    summary: "Rooms, restaurant, bar, stores and staff on one system that keeps working when the internet drops.",
    headline: "Run your whole hotel on one system",
    intro: "Bookings, front desk, housekeeping, restaurant, stores, staff and reports in one place, shaped around how hotels in Uganda really work.",
    goodFor: ["Hotels and lodges", "Guest houses and serviced apartments", "Restaurants and bars", "Conference and event venues"],
    included: [
      { title: "Bookings and front desk", text: "Live availability, check-in, check-out and a guard against double bookings." },
      { title: "Restaurant and bar", text: "A till, table orders, kitchen orders and charges straight to a guest’s room." },
      { title: "Housekeeping and maintenance", text: "Staff see which rooms come first, and problems are recorded where they are found." },
      { title: "Stores and stock", text: "Purchases compared with what sales should have used." },
      { title: "Staff", text: "Rosters, leave and payroll, with access set for each person." },
      { title: "Owner’s report", text: "The day’s income and occupancy, sent by email every evening." },
      { title: "Your website", text: "A site your team edits, with direct booking and an AI concierge if you want one." },
    ],
    faqs: [
      { question: "Will it work when the internet drops?", answer: "Yes. Reception and the tills keep going, then update by themselves when the connection returns." },
      { question: "Can guests pay in shillings and dollars?", answer: "Yes. The two currencies are kept apart on every bill and report." },
      { question: "Do I have to take every part?", answer: "No. We start with the parts your hotel needs most and add the others when you are ready." },
      { question: "Can I see it working first?", answer: "Yes. Book a 20-minute demo and we’ll show you, using your own rooms and menu as the example." },
    ],
    callToAction: { heading: "See it with your own rooms and menu", text: "Twenty minutes is enough to know whether it fits your hotel.", subject: "Hotel system demo", primaryLabel: "Book a 20-minute demo" },
    seo: { title: "Hotel management system in Uganda", description: "Hotel management system for Ugandan hotels and lodges: bookings, front desk, restaurant, stock, staff and reports. Works offline, in shillings and dollars." },
  },
  {
    slug: "government-and-civic",
    icon: "landmark",
    group: "serve",
    place: "school",
    blackout: "The local office keeps registering people and issuing receipts. The central record updates when the line comes back.",
    platforms: ["saferoad-ug", "proseq"],
    name: "Government and civic systems",
    summary: "Registries, permits, public services and safety, for a town council or a whole country.",
    headline: "Public services that reach the last village",
    intro: "A public service has to work in the capital and in a sub-county office with one phone. We build for both, and keep the nation’s data under its own control.",
    goodFor: ["Ministries and agencies", "Districts and city councils", "Regulators", "Development partners"],
    included: [
      { title: "Registries", text: "People, land, vehicles, businesses or licences, in one trusted record." },
      { title: "Permits and applications", text: "Apply, pay, follow and receive, by phone or at the counter." },
      { title: "Public safety", text: "Incidents reported, sent to the right team and learned from." },
      { title: "Data under your control", text: "Kept where your law requires, with every change recorded." },
      { title: "Open to every citizen", text: "Local languages, simple phones and people who need help at a counter." },
    ],
    faqs: [
      { question: "Have you delivered a national system?", answer: "Not yet. SafeRoad UG, our own road safety platform, is in development. We would rather show you a working pilot than ask you to take our word." },
      { question: "Can you work with systems we already have?", answer: "Yes. We connect to what works and replace only what doesn’t." },
    ],
    callToAction: { heading: "Which service has the longest queue?", text: "Start there. A pilot in one office shows more than a long proposal.", subject: "Government or civic system" },
    seo: { title: "Government and civic technology in Uganda", description: "Registries, permits, public safety and citizen services built in Uganda, for African administrations. Works offline, with data kept under national control." },
  },
  {
    slug: "finance-and-payments",
    icon: "wallet",
    group: "serve",
    place: "shop",
    blackout: "Sales are recorded on the device and never counted twice. Payments that were waiting are checked again before anything is marked as paid.",
    platforms: ["smart-business-book"],
    name: "Finance and payments",
    summary: "Mobile Money, wallets, lending, savings, payroll and accounts, in the currencies people use.",
    headline: "Money that is counted once, and correctly",
    intro: "Cash, Mobile Money, shillings, dollars, credit until Friday. We build financial systems for the way money really moves here.",
    goodFor: ["Savings groups and lenders", "Shops and wholesalers", "Payment and fintech companies", "Finance teams in larger organisations"],
    included: [
      { title: "Mobile Money and cards", text: "Collections, payouts and matching to the right account." },
      { title: "Savings and lending", text: "Members, loans, repayments and statements." },
      { title: "Accounts and payroll", text: "Books, tax and pay that follow local rules." },
      { title: "Several currencies", text: "Kept apart, and never quietly mixed." },
      { title: "Controls", text: "Limits, approvals and a full history of every change." },
    ],
    faqs: [
      { question: "Do you hold customers’ money?", answer: "No. We build the software. Licensed providers hold and move the money." },
      { question: "Can you connect to MTN and Airtel?", answer: "Yes. Smart Business Book, our own product, already works with both." },
    ],
    callToAction: { heading: "Where does the money stop matching?", text: "Tell us which two numbers never agree. That is usually where to start.", subject: "Finance or payment system" },
    seo: { title: "Payment, lending and accounting software in Uganda", description: "Mobile Money, savings, lending, payroll and accounting systems for African businesses and fintechs, built by Ecadel Group in Kampala." },
  },
  {
    slug: "websites-and-booking",
    group: "serve",
    place: "shop",
    blackout: "Your website lives away from your building, so customers can still order while your office is dark.",
    icon: "globe",
    name: "Websites, shops and booking",
    summary: "Websites that explain what you do, bring in enquiries and take bookings or orders.",
    headline: "A website that brings in work",
    intro: "Your website should answer a customer’s questions and make the next step easy, whether that is a booking, an order, a quote or a WhatsApp message.",
    goodFor: ["Hotels and tourism", "Construction and professional firms", "Security and transport companies", "Shops and makers"],
    included: [
      { title: "Clear words", text: "We help you say what you do in language customers use." },
      { title: "Booking, orders and quotes", text: "The step that matters to your business, built in." },
      { title: "Pages you can edit", text: "Change text, prices and photos yourself." },
      { title: "Made for phones", text: "Quick to open and easy to use on a small screen." },
      { title: "Found in search", text: "Pages built so that search engines can read and understand them." },
    ],
    faqs: [
      { question: "Can we update the website ourselves?", answer: "Yes. We build in the editing your team needs, and show them how to use it." },
      { question: "Can customers pay online?", answer: "Yes. We plan for the ways your customers pay, including Mobile Money and cards." },
      { question: "Can you improve a website we already have?", answer: "Yes. Send us the address and we’ll tell you what we would change first." },
    ],
    callToAction: { heading: "What should your website do for you?", text: "More bookings, better enquiries, fewer phone calls. Tell us the one that matters most.", subject: "New website" },
    seo: { title: "Website design, booking and online shops in Uganda", description: "Websites, booking engines and online shops by Ecadel Group. Easy to edit, quick on phones and built to bring in enquiries." },
  },
  {
    slug: "ai-systems",
    group: "think",
    place: "clinic",
    blackout: "Where the work can’t wait for a network, the model can run on your own machine.",
    platforms: ["akili-os", "proseq"],
    icon: "sparkles",
    name: "AI systems and agents",
    summary: "Assistants, agents and models that work with your information, on your terms.",
    headline: "Intelligence that works for you",
    intro: "We build AI that reads your documents, answers your customers, does routine work and helps you decide. You choose the model and where your information is kept.",
    goodFor: ["Businesses with many enquiries", "Institutions with years of documents", "Teams buried in routine work", "Organisations that can’t send data abroad"],
    included: [
      { title: "Customer assistants", text: "They answer from your services, prices and policies, and hand over to a person." },
      { title: "Agents that do the work", text: "They read, file, check and prepare, and ask before anything that matters." },
      { title: "Knowledge from your documents", text: "Ask a question across years of files and see where the answer came from." },
      { title: "Private AI", text: "Models that run on your own computers when information must stay inside." },
      { title: "Connected to your systems", text: "It can check availability or start a booking, where you allow it." },
      { title: "Training for your team", text: "Practical sessions on using AI safely in daily work." },
    ],
    faqs: [
      { question: "What happens when the assistant doesn’t know?", answer: "It passes the conversation to your team. We design that handover first." },
      { question: "Does it replace our staff?", answer: "It takes the repeated questions, so your staff have time for the ones that need a person." },
      { question: "Can we try one?", answer: "Yes. Sipi, the assistant we built for Reberon Hotel, is on the hotel’s public website." },
    ],
    callToAction: { heading: "What would you hand over first?", text: "Name one job that repeats every day. We’ll tell you whether AI should do it.", subject: "AI system" },
    seo: { title: "AI systems, agents and assistants in Uganda", description: "AI assistants, agents and private models that work with your own information. Built by Ecadel Group in Kampala for African organisations." },
  },
  {
    slug: "data-and-integration",
    icon: "network",
    group: "think",
    place: "mast",
    blackout: "Data waits in line at each site and arrives in order, so a dark hour never becomes a hole in the figures.",
    platforms: ["proseq"],
    name: "Data and connected systems",
    summary: "Bring scattered records together, connect the systems you have, and see what is coming.",
    headline: "Make everything you know answer one question",
    intro: "Most organisations already have the answer, split across six systems and a cabinet. We join them up and turn the result into something you can act on.",
    goodFor: ["Groups with several systems", "Banks, insurers and telecoms", "Agencies and researchers", "Leaders who wait days for a report"],
    included: [
      { title: "Connections", text: "Systems that share records instead of being retyped." },
      { title: "One source of truth", text: "Clean, matched data with its history." },
      { title: "Live views", text: "What is happening now, for the person who has to act." },
      { title: "Forecasts", text: "What is likely next, and how sure we are." },
      { title: "Paper to data", text: "Old files read, checked and made searchable." },
    ],
    faqs: [
      { question: "Do we have to replace our systems?", answer: "No. We usually connect them first. Some turn out not to be needed." },
      { question: "Where will our data be kept?", answer: "Where you decide: your own servers, a local data centre or the cloud." },
    ],
    callToAction: { heading: "What do you find out too late?", text: "Tell us the question. We’ll tell you which records could answer it.", subject: "Data and integration" },
    seo: { title: "Data integration and analytics in Uganda", description: "Connect systems, clean data, build live dashboards and forecasts. Data engineering for African organisations, by Ecadel Group in Kampala." },
  },
  {
    slug: "apps-and-devices",
    icon: "phone",
    group: "stand",
    place: "shop",
    blackout: "The app keeps working from the battery. Every step is saved as it is made, so nobody starts again.",
    platforms: ["kazi-os", "akili-os"],
    name: "Apps for any device",
    summary: "Phone, computer, counter and field apps that open instantly and work without a connection.",
    headline: "An app that doesn’t ask for a signal",
    intro: "People here work on shared phones, old laptops and tablets at a counter. We build apps that are small, fast and complete on the device itself.",
    goodFor: ["Founders with a product idea", "Teams that work in the field", "Shops, counters and kiosks", "Organisations with older devices"],
    included: [
      { title: "Phone apps", text: "Android and iPhone, or an app that installs from a web page." },
      { title: "Computer apps", text: "Windows, Linux and Mac." },
      { title: "Offline first", text: "Complete on the device, with careful updating later." },
      { title: "Printers, scanners and tills", text: "Connected to the equipment you use." },
      { title: "SMS and simple phones", text: "For people without a smartphone." },
    ],
    faqs: [
      { question: "Will it work on older phones?", answer: "We agree the oldest device at the start and test on it all the way through." },
      { question: "Can you build a product we will sell?", answer: "Yes. We run products of our own, so we know the work after launch too." },
    ],
    callToAction: { heading: "Have an idea for an app?", text: "Tell us who would open it, and where they would be standing.", subject: "New app" },
    seo: { title: "Mobile, desktop and offline app development in Uganda", description: "Android, iPhone, web and desktop apps that work offline and on older devices. App development by Ecadel Group in Kampala, Uganda." },
  },
  {
    slug: "technology-consultancy",
    group: "stand",
    place: "school",
    blackout: "We ask what must still work when nothing else does, and plan from there.",
    icon: "compass",
    name: "Technology strategy",
    summary: "Clear advice before you spend: what to build, what to buy and what to leave alone.",
    headline: "Know what to build before you pay for it",
    intro: "We look at how your organisation works, what rules it has to meet and what you already have. You get a plan you can act on.",
    goodFor: ["Organisations planning a new system", "Businesses under regulation", "Teams with a project that has stalled", "Funders and boards needing a second opinion"],
    included: [
      { title: "A look at the real work", text: "We follow the work as it happens, including the parts that never reach a report." },
      { title: "Rules and risk", text: "What your regulator, funder or auditor will ask for, planned from the start." },
      { title: "A plan in plain words", text: "What to do first, what it depends on and what can wait." },
      { title: "Help to deliver it", text: "We can build it, or guide the team that does." },
    ],
    faqs: [
      { question: "Do we have to hire you to build it?", answer: "No. The plan is yours to use with any team." },
      { question: "Can you review a project that is already running?", answer: "Yes. We’ll tell you what is working, what isn’t and what we would do next." },
    ],
    callToAction: { heading: "Have a decision to make?", text: "Tell us what you are weighing up. We’ll tell you honestly whether we can help.", subject: "Technology consultancy" },
    seo: { title: "Technology consultancy in Uganda", description: "Independent technology advice from Ecadel Group in Kampala: what to build, what to buy, and how to meet the rules that apply to you." },
  },
  {
    slug: "hosting-and-support",
    group: "stand",
    place: "mast",
    blackout: "Copies are kept in more than one place, and we practise bringing them back.",
    icon: "server",
    name: "Hosting, security and support",
    summary: "We keep your website and systems online, backed up and up to date.",
    headline: "Someone to look after it once it is live",
    intro: "A system is only useful while it is running. We handle hosting, domains, security certificates, backups and updates, so your team doesn’t have to.",
    goodFor: ["Clients we have built for", "Businesses without an IT team", "Websites that have been neglected"],
    included: [
      { title: "Hosting and domains", text: "Set up in your organisation’s name." },
      { title: "Security", text: "Certificates renewed and software kept up to date." },
      { title: "Backups", text: "Copies kept so that your records can be restored." },
      { title: "Changes and help", text: "A person to message when something needs changing." },
    ],
    faqs: [
      { question: "Can you take over a website someone else built?", answer: "Usually, yes. We check it first and tell you what we find." },
      { question: "Who owns the domain?", answer: "You do. We register it in your organisation’s name." },
    ],
    callToAction: { heading: "Is your website being looked after?", text: "Send us the address. We’ll check it and tell you what needs attention.", subject: "Hosting and support" },
    seo: { title: "Website hosting, domains and support in Uganda", description: "Hosting, domain registration, security certificates, backups and ongoing support for websites and business systems, from Ecadel Group in Kampala." },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const process = [
  { title: "We learn how you work", text: "We map your day, your rules and the points where work gets stuck. Nothing is built before this." },
  { title: "We build, then cut the power", text: "You see working screens early. We test them with the network off, on the phones your team really uses." },
  { title: "We move you in", text: "We bring your existing records across and train your team." },
  { title: "We launch and stay", text: "We put it live, look after it, and add to it as your business grows." },
];

export const generalFaqs = [
  { question: "What does Ecadel Group build?", answer: "Any kind of software, at any size: apps, management systems, payments, public services, data platforms and AI. We also run our own products." },
  { question: "My project isn’t on your list. Can you still build it?", answer: "Very likely. The list shows where people usually start. Tell us what has to work, and we’ll tell you honestly how we would approach it." },
  { question: "What happens to your systems in a blackout?", answer: "That is where we start the design. Work continues on any device with a battery, each step is saved as it is made, and everything updates when the connection returns." },
  { question: "Do you work outside Uganda?", answer: "Yes. We are based in Kampala, and our clients include organisations in the United Kingdom and Canada." },
  { question: "How much will my project cost?", answer: "It depends on what you need, so we don’t publish one price. Send a short brief or a WhatsApp message and we’ll talk through the scope before quoting." },
  { question: "What do you need from me to start?", answer: "A description of an ordinary day in your business and the one problem you most want solved. A few sentences is enough." },
  { question: "What happens after launch?", answer: "We can host the system, keep it secure and backed up, and add to it as you grow." },
];
