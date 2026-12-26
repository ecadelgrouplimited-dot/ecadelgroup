// Not a "use client" file, on purpose: the layout puts this text in <head>. Read from
// a client file it would arrive late, and React would re-render the page (error #418).
export const THEME_KEY = "ecadel-theme";
/** The header is ink in both themes, so the browser's own bar is too. */
export const PAGE_COLOUR = "#10302B";

/** Runs before the first paint, so nobody sees the wrong theme first. Light, unless the visitor chose dark. */
export const themeScript = `(function(){try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}})()`;
