import { SITE } from "./site";

/** `page` is our own translated page. The others are translated by Google when asked for. */
export const languages: { code: string; name: string; page?: string }[] = [
  { code: "en", name: "English" },
  { code: "sw", name: "Kiswahili", page: "/sw" },
  { code: "fr", name: "Français", page: "/fr" },
  { code: "lg", name: "Luganda" },
  { code: "rw", name: "Kinyarwanda" },
  { code: "am", name: "አማርኛ" },
  { code: "ar", name: "العربية" },
  { code: "ha", name: "Hausa" },
  { code: "pt", name: "Português" },
];

/** This page, translated by Google. It opens on Google's own address. */
export const googleTranslated = (path: string, code: string) =>
  `https://${new URL(SITE.url).host.replaceAll(".", "-")}.translate.goog${path}?_x_tr_sl=en&_x_tr_tl=${code}&_x_tr_hl=${code}`;
