export const SITE = {
  name: "Ecadel Group",
  legalName: "ECADEL GROUP LIMITED",
  url: "https://ecadelgroup.com",
  email: "ecadel@ecadelgroup.com",
  phone: { display: "+256 760 512 691", href: "tel:+256760512691" },
  whatsapp: { display: "+256 700 601 950", number: "256700601950" },
} as const;

/** Opens WhatsApp with the message already written. */
export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Opens the brief form with the subject filled in, and the whole message if there is one. */
export function briefLink(subject: string, message?: string) {
  return `/contact?about=${encodeURIComponent(subject)}${message ? `&message=${encodeURIComponent(message)}` : ""}#brief`;
}

export const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Platforms", href: "/platforms" },
  { label: "Labs", href: "/labs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
