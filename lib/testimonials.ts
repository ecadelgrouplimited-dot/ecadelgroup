import { reberonHotel } from "./projects/reberon-hotel";

/** Client words. Add one only with written permission; see docs/testimonial-drafts.md. */
const reberon = reberonHotel.quote;

export const testimonials = [
  ...(reberon?.permission ? [{ quote: reberon.text, name: reberon.name, role: "Proprietor and Managing Director", organisation: "Reberon Hotel", project: "reberon-hotel" }] : []),
  {
    quote: "UK haulage compliance is not forgiving — one missed renewal or unmonitored expiry and you are facing a DVSA audit that can strip your Operator's Licence, or a Home Office review that threatens your Sponsor Licence. Before this system, compliance lived in folders, spreadsheets, and the memory of whoever was on shift. ECADEL built us something that watches every driver, every vehicle, and every certificate, every single day. What started as our compliance hub has grown into FLEETS.HQ — the platform we now run the whole operation on, from dispatch through to settlement. Audit evidence that used to take days to assemble now takes minutes. It is the most operationally critical system we run, and it was delivered with the precision the industry demands.",
    name: "Director", role: "Director", organisation: "256 Logistics Ltd", project: "fleets-hq",
  },
  {
    quote: "Building a complete organisational management system is no small task — it requires someone who understands not just technology, but the operational reality of running a purpose-driven organisation. ECADEL delivered exactly that: a portal and website that now manages our entire operation with a precision we couldn't achieve before. This wasn't just development — it was transformation.",
    name: "Derek J Lobo", role: "President", organisation: "Einstein Rising Canada", project: "einstein-rising-canada",
  },
  {
    quote: "I needed a clean, functional online store that actually worked — and what the ECADEL team delivered was beyond what I expected. The platform handles everything from product listings to checkout with a polish that puts us right alongside much bigger brands. Our customers noticed the difference immediately. The whole experience of working with them was professional from day one.",
    name: "Simon Sharp", role: "Founder", organisation: "Simon Sharp Products", project: "simon-sharp-products",
  },
  {
    quote: "I make premium, handcrafted bags — every piece is made with intention and care. The platform ECADEL is building for Ambrosoli Creations carries that same spirit. It is not just an e-commerce site; it is a digital home for the craft. The attention to detail they bring to the work mirrors what we put into every bag we make. I could not have chosen better partners for this.",
    name: "Ambrose", role: "Founder", organisation: "Ambrosoli Creations", project: "ambrosoli-creations",
  },
];
