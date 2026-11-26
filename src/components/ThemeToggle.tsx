"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_EVENT = "theme-change";

export function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const handler = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    window.addEventListener(THEME_EVENT, handler);
    return () => window.removeEventListener(THEME_EVENT, handler);
  }, []);

  return { isDark, toggle: toggleTheme };
}

export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Changer de thème"
      className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-bg-subtle text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-md"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}