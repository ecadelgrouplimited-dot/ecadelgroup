/** Everything we count. Nothing here can identify a visitor. */
export const EVENTS = ["page", "whatsapp", "brief", "client-site", "call", "email", "theme", "language", "scene"] as const;
export type EventName = (typeof EVENTS)[number];

export function track(name: EventName, detail = "") {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.doNotTrack === "1" || nav.globalPrivacyControl) return;
  const from = name === "page" && document.referrer && !document.referrer.startsWith(location.origin) ? new URL(document.referrer).host : "";
  const body = JSON.stringify({ name, page: location.pathname, detail, from });
  navigator.sendBeacon?.("/api/event", new Blob([body], { type: "application/json" }));
}
