"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, SunMoon } from "lucide-react";
import { track } from "@/lib/events";
import { PAGE_COLOUR, THEME_KEY, kampalaTheme } from "@/lib/theme";

type Choice = "auto" | "light" | "dark";
const next: Record<Choice, Choice> = { auto: "light", light: "dark", dark: "auto" };
const names: Record<Choice, string> = { auto: "follows the sun in Kampala", light: "light", dark: "dark" };
const icons = { auto: SunMoon, light: Sun, dark: Moon };

function paint(choice: Choice) {
  const theme = choice === "auto" ? kampalaTheme() : choice;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PAGE_COLOUR[theme]);
}

export default function ThemeToggle() {
  const [choice, setChoice] = useState<Choice>("auto");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") setChoice(saved);
    } catch { /* storage blocked: the site follows Kampala */ }
  }, []);

  // A page left open changes with the sunset.
  useEffect(() => {
    if (choice !== "auto") return;
    const t = setInterval(() => paint("auto"), 60_000);
    return () => clearInterval(t);
  }, [choice]);

  const change = () => {
    const to = next[choice];
    paint(to);
    try { if (to === "auto") localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, to); } catch { /* lasts for this page */ }
    setChoice(to);
    track("theme", to);
  };

  const Icon = icons[choice];
  return (
    <>
      <button type="button" onClick={change} title={`Theme: ${names[choice]}`} aria-label={`Theme: ${names[choice]}. Change to: ${names[next[choice]]}`}
        className="flex h-11 w-11 items-center justify-center text-platinum transition-colors hover:text-emerald-glow">
        <Icon size={19} aria-hidden="true" />
      </button>
    </>
  );
}
