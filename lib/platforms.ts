export type Platform = {
  slug: string;
  /** true takes the product off the site without deleting it. */
  paused?: boolean;
  name: string;
  tagline: string;
  /** Short state shown on the card. */
  stage: "Available now" | "Open for demos" | "In development";
  /** Has a page of its own in app/(site)/platforms, and a large card in the list. */
  ownPage?: true;
  image?: { src: string; alt: string };
  summary: string;
  description: string[];
  features: string[];
  /** Which illustration in FlagshipProjects.tsx to draw. */
  visual?: "sbb" | "pame" | "saferoad" | "hapa" | "proseq" | "akili" | "kazi";
  url?: string;
  docs?: string;
  category: string;
  free?: boolean;
  os?: string;
  seo: { title: string; description: string };
};

const all: Platform[] = [
  {
    slug: "the-house-hms",
    ownPage: true,
    name: "The House HMS",
    tagline: "Your whole business under one roof",
    stage: "Open for demos",
    summary: "A hotel management system for rooms, restaurant, bar, stock, staff and money. When the internet goes, you go on selling. First used at Reberon Hotel.",
    description: [],
    features: [],
    image: { src: "/assets/house/owner-brief.webp", alt: "The Owner Brief in The House, with tonight’s rooms, money collected and what needs attention" },
    category: "BusinessApplication",
    os: "Windows, macOS, Linux, Android, iOS",
    seo: { title: "The House HMS: hotel management system that works offline", description: "Run rooms, restaurant, bar, stock, staff and money on one hotel management system that goes on working without internet. Request a 20-minute demo." },
  },
  {
    slug: "akili-os",
    name: "Akili OS",
    tagline: "Bring any model. Akili makes it finish the job.",
    stage: "Available now",
    summary: "A free agent harness for your computer. It turns the AI model you choose into agents that plan, build and check their own work.",
    description: [],
    features: [],
    visual: "akili",
    url: "https://akilios.dev",
    docs: "https://akilios.dev/docs/",
    category: "DeveloperApplication",
    free: true,
    os: "Windows, Linux",
    seo: { title: "Akili OS: a free agent harness for any AI model", description: "Akili OS runs on Windows and Linux and works with the AI model you choose. Its harness, Fundi, plans the work, checks it and switches models when one fails." },
  },
  {
    slug: "smart-business-book",
    name: "Smart Business Book",
    tagline: "The business operating system for Africa",
    stage: "Available now",
    summary: "Bookkeeping, invoices, payroll and mobile money for small businesses and NGOs. Works offline.",
    description: [
      "Smart Business Book helps African businesses, NGOs and institutions control their money and daily work, with no accounting knowledge needed.",
      "MTN and Airtel mobile money are built in, and Kiongozi, its AI assistant, answers questions about your books. It works offline and is free to start.",
    ],
    features: ["Mobile money messages read automatically", "Invoices and collections", "Payroll and staff", "NGO mode", "Kiongozi AI assistant", "Several businesses in one account", "Tax records", "Financial reports"],
    visual: "sbb",
    url: "https://smartbusinessbook.io",
    category: "BusinessApplication",
    free: true,
    os: "Web, Android, iOS",
    seo: { title: "Smart Business Book: bookkeeping for African businesses", description: "Bookkeeping, invoicing, payroll and mobile money for small businesses and NGOs in Africa. Works offline and free to start." },
  },
  {
    slug: "kazi-os",
    name: "Kazi OS",
    tagline: "The free office suite that works offline",
    stage: "Available now",
    summary: "Docs, Sheets, Slides, PDF, Notes, Forms, Draw and Mail in one workspace that opens in your browser.",
    description: [
      "Kazi OS puts eight apps in one workspace: Docs, Sheets, Slides, PDF, Notes, Forms, Draw and Mail. Write documents, build slides with AI, sign PDFs and send email.",
      "After the first visit it lives on your device and keeps working without the internet. Your files stay there by default. It is free, with no sign-up.",
    ],
    features: ["Works fully offline", "AI inside every app", "Opens Word, Excel and PowerPoint files", "Sign, stamp and redact PDFs", "Email with a kazios.app address", "Installs on computers, phones and tablets"],
    visual: "kazi",
    url: "https://kazios.app",
    docs: "https://docs.kazios.app/start/introduction/",
    category: "BusinessApplication",
    free: true,
    os: "Windows, macOS, Linux, ChromeOS, Android, iOS",
    seo: { title: "Kazi OS: free office suite that works offline", description: "Eight free office apps in one workspace: Docs, Sheets, Slides, PDF, Notes, Forms, Draw and Mail. Works offline, with no sign-up." },
  },
  {
    slug: "pame-ai",
    paused: true, // since 2026-12-25; may be discontinued
    name: "PAME AI",
    tagline: "Your agentic extended brain",
    stage: "In development",
    summary: "An AI that remembers what matters to you and connects it.",
    description: [
      "PAME AI is an extended-brain platform. It keeps a lasting memory of your work, projects and ideas, and maps how they connect.",
      "You can share a copy of what it knows as a small assistant that other people can ask.",
    ],
    features: ["Memory that lasts", "A map of connected ideas", "Shareable assistant", "Agents that carry out tasks", "Answers that know your context"],
    visual: "pame",
    category: "BusinessApplication",
    seo: { title: "PAME AI: an AI that remembers", description: "PAME AI is an extended-brain platform with lasting memory, a map of connected ideas and assistants you can share. In development at Ecadel Group." },
  },
  {
    slug: "saferoad-ug",
    name: "SafeRoad UG",
    tagline: "National road safety intelligence",
    stage: "In development",
    summary: "A road safety platform for passengers, drivers, fleets and government in Uganda.",
    description: [
      "Road accidents take thousands of lives in Uganda every year. SafeRoad UG is being designed as shared digital infrastructure to help change that.",
      "It brings together passenger safety, driver accountability and fleet information, with dashboards for the authorities responsible.",
    ],
    features: ["Passenger safety", "Driver accountability", "Fleet information", "SOS alerts", "Safety scoring", "Road hazard reports", "Government dashboards"],
    visual: "saferoad",
    category: "TravelApplication",
    seo: { title: "SafeRoad UG: road safety platform for Uganda", description: "SafeRoad UG is a road safety platform for passengers, drivers, fleets and government in Uganda. In development at Ecadel Group." },
  },
  {
    slug: "hapa",
    name: "Hapa",
    tagline: "Where you are, and everything that means",
    stage: "In development",
    summary: "City discovery built for African streets, starting in Kampala.",
    description: [
      "Hapa helps people discover the city around them: places, events, culture and the people who make them.",
      "It is built around location, local creators and mobile money, and will launch in Kampala first.",
    ],
    features: ["People and places connected by location", "Local culture", "Income for local creators", "Mobile money", "Kampala first"],
    visual: "hapa",
    category: "SocialNetworkingApplication",
    seo: { title: "Hapa: discover Kampala", description: "Hapa is a city discovery platform for African streets, with local creators and mobile money. In development, launching in Kampala first." },
  },
  {
    slug: "proseq",
    name: "PROSEQ",
    tagline: "See what your next decision creates",
    stage: "In development",
    summary: "Shows where a decision leads, in what order, and when it becomes hard to reverse.",
    description: [
      "PROSEQ helps leaders look ahead. It maps the consequences of a decision: which systems it affects, in what order, and when it becomes too late to change course.",
      "It is a tool for thinking a choice through before making it.",
    ],
    features: ["Consequence maps", "Simulations", "Specialist agents for different fields", "Point-of-no-return warnings", "Network modelling"],
    visual: "proseq",
    category: "BusinessApplication",
    seo: { title: "PROSEQ: consequence intelligence", description: "PROSEQ maps where a decision leads, in what order, and when it becomes hard to reverse. In development at Ecadel Group." },
  },
];

export const platforms = all.filter((p) => !p.paused);

export const getPlatform = (slug: string) => platforms.find((p) => p.slug === slug);
