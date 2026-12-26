"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { track } from "@/lib/events";
import { THEME_KEY } from "@/lib/theme";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"), []);

  const other = theme === "light" ? "dark" : "light";
  const change = () => {
    document.documentElement.dataset.theme = other;
    try { localStorage.setItem(THEME_KEY, other); } catch { /* lasts for this page */ }
    setTheme(other);
    track("theme", other);
  };

  const Icon = other === "dark" ? Moon : Sun;
  return (
    <button type="button" onClick={change} title={`Change to the ${other} theme`} aria-label={`Change to the ${other} theme`}
      className="flex h-11 w-11 items-center justify-center text-platinum transition-colors hover:text-emerald-glow">
      <Icon size={19} aria-hidden="true" />
    </button>
  );
}
