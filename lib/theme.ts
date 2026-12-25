// Not a "use client" file, on purpose: the layout puts this text in <head>. Read from
// a client file it would arrive late, and React would re-render the page (error #418).
export const THEME_KEY = "ecadel-theme";
export const PAGE_COLOUR = { light: "#FAF8F3", dark: "#060608" } as const;

/**
 * With no choice stored, the site keeps Kampala's hours: light from 07:00 to 19:00 there, dark
 * at night. The city sits on the equator, so sunrise and sunset barely move all year.
 * Uganda is always UTC+3.
 */
export const kampalaTheme = (now = new Date()) => {
  const hour = (now.getUTCHours() + 3) % 24;
  return hour >= 7 && hour < 19 ? "light" as const : "dark" as const;
};

/** Runs before the first paint, so nobody sees the wrong theme first. Same rule as kampalaTheme. */
export const themeScript = `(function(){var t="";try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){var h=(new Date().getUTCHours()+3)%24;t=h>=7&&h<19?"light":"dark"}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m&&t==="light")m.content="${PAGE_COLOUR.light}"})()`;
