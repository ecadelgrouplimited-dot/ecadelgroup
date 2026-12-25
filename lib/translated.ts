import { googleTranslated } from "./languages";
import { SITE } from "./site";

/** Where our pages appear when Google translates them. */
export const GOOGLE_COPY = new URL(googleTranslated("/", "en")).origin;

/** True when this page is being read through Google Translate. */
export const isTranslated = () => typeof window !== "undefined" && window.location.hostname.endsWith(".translate.goog");

/** Google's copy can only fetch pages, so anything we send has to go to the real site. */
export const api = (path: string) => (isTranslated() ? `${SITE.url}${path}` : path);

/**
 * Google keeps the chosen language in the address, and shows an error page without it.
 * Our menu changes page by itself and would drop it, so links on Google's copy carry it along.
 */
export function translatedHref(link: HTMLAnchorElement) {
  const to = new URL(link.href), here = new URL(window.location.href);
  if (link.hreflang === "en") return `${SITE.url}${to.pathname}${to.hash}`;
  if (to.host !== here.host || to.searchParams.has("_x_tr_tl")) return link.href;
  here.searchParams.forEach((value, key) => { if (key.startsWith("_x_tr_")) to.searchParams.set(key, value); });
  return to.toString();
}
