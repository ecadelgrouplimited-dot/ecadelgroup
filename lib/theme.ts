// Not a "use client" file, on purpose: the layout puts this text in <head>. Read from
// a client file it would arrive late, and React would re-render the page (error #418).
export const THEME_KEY = "ecadel-theme";

/** Runs before the first paint, so a returning visitor never sees the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}")==="light"?"light":"dark";document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m&&t==="light")m.content="#FAF8F3"}catch(e){}})()`;
